---
layout: "layouts/object.njk"
title: "admingroup : Admin Group object."
objectName: "admingroup"
objectTitle: "Admin Group object"
description: "An Admin Group object creates and manages a local admin group on the Infoblox appliance. The privileges and properties that are set for the group apply to all the admin accounts that are assigned to the group."
sourcePath: "current/10.113.21.71/wapidoc/objects/admingroup.html"
permalink: "/reference/objects/admingroup/index.html"
---

## Purpose

An Admin Group object creates and manages a local admin group on the Infoblox appliance. The privileges and properties that are set for the group apply to all the admin accounts that are assigned to the group.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/admingroup` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/admingroup` | Create an object when required fields are supplied. |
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
<button id="tabs-8-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-8-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-8-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-8-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-8-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-8-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-8-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-8-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-8-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-8-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/admingroup?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-8-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-8-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/admingroup"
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
<div id="tabs-8-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-8-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/admingroup?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-8-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-8-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/admingroup?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-9-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-9-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-9-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-9-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-9-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-9-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-9-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-9-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-9-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-9-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/admingroup"
```

</div>
<div id="tabs-9-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-9-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/admingroup",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-9-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-9-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/admingroup"
```

</div>
<div id="tabs-9-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-9-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/admingroup"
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
    "_ref": "admingroup/<object-reference>",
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

<section id="admingroup-admin-group-object">

<p>An Admin Group object creates and manages a local admin group
on the Infoblox appliance. The privileges and properties
that are set for the group apply to all the admin accounts
that are assigned to the group.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to admingroup are <a href="/getting-started/overview/">object references</a>.</p>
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
<section id="access-method">
<h3>access_method</h3>
<dl class="wapi attribute">
<dt id="admingroup.access_method">
access_method</dt>
<dd></dd></dl>

<p>Access methods specify whether an admin group can use the GUI and
the API to access the appliance or to send Taxii messages to the
appliance. Note that API includes both the
Perl API and RESTful API.</p>
<p><strong>Type</strong></p>
<p>Enum values array.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>API</p></li>
<li><p>CLI</p></li>
<li><p>CLOUD_API</p></li>
<li><p>GUI</p></li>
<li><p>TAXII</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>[‘GUI’, ‘API’, ‘TAXII’, ‘CLI’]</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="admin-set-commands">
<h3>admin_set_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.admin_set_commands">
admin_set_commands</dt>
<dd></dd></dl>

<p>Admin set commands for the admin command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Set commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_admin_group_acl&#39;: False,
&#39;set_analytics_database_dump&#39;: False,
&#39;set_analytics_parameter&#39;: False,
&#39;set_bfd&#39;: False,
&#39;set_bgp&#39;: False,
&#39;set_clean_mscache&#39;: False,
&#39;set_collect_old_logs&#39;: False,
&#39;set_core_files_quota&#39;: False,
&#39;set_debug&#39;: False,
&#39;set_delete_tasks_interval&#39;: False,
&#39;set_disable_gui_one_click_support&#39;: False,
&#39;set_enable_doh_key_logging&#39;: False,
&#39;set_enable_dot_key_logging&#39;: False,
&#39;set_expertmode&#39;: False,
&#39;set_hardware_type&#39;: False,
&#39;set_hotfix&#39;: False,
&#39;set_hsm_group&#39;: False,
&#39;set_hw_ident&#39;: False,
&#39;set_ibtrap&#39;: False,
&#39;set_lines&#39;: False,
&#39;set_maintenancemode&#39;: False,
&#39;set_mgm&#39;: False,
&#39;set_ms_max_connection&#39;: False,
&#39;set_nosafemode&#39;: False,
&#39;set_ntp_stratum&#39;: False,
&#39;set_ocsp&#39;: False,
&#39;set_pc_domain&#39;: False,
&#39;set_query_logging_warnings&#39;: False,
&#39;set_report_frequency&#39;: False,
&#39;set_safemode&#39;: False,
&#39;set_scheduled&#39;: False,
&#39;set_snmptrap&#39;: False,
&#39;set_sysname&#39;: False,
&#39;set_term&#39;: False,
&#39;set_thresholdtrap&#39;: False,
&#39;set_transfer_reporting_data&#39;: False,
&#39;set_transfer_supportbundle&#39;: False,
&#39;set_wred&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="admin-show-commands">
<h3>admin_show_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.admin_show_commands">
admin_show_commands</dt>
<dd></dd></dl>

<p>Admin show commands for the admin command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Show commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_admin_group_acl&#39;: False,
&#39;show_analytics_database_dumps&#39;: False,
&#39;show_arp&#39;: False,
&#39;show_bfd&#39;: False,
&#39;show_bgp&#39;: False,
&#39;show_capacity&#39;: False,
&#39;show_clusterd_info&#39;: False,
&#39;show_config&#39;: False,
&#39;show_cores&#39;: False,
&#39;show_coresummary&#39;: False,
&#39;show_cpu&#39;: False,
&#39;show_csp_threat_db&#39;: False,
&#39;show_date&#39;: False,
&#39;show_debug&#39;: False,
&#39;show_delete_tasks_interval&#39;: False,
&#39;show_disk&#39;: False,
&#39;show_hardware_type&#39;: False,
&#39;show_hsm_group&#39;: False,
&#39;show_hsm_info&#39;: False,
&#39;show_hw_ident&#39;: False,
&#39;show_hwid&#39;: False,
&#39;show_ibtrap&#39;: False,
&#39;show_log&#39;: False,
&#39;show_logfiles&#39;: False,
&#39;show_memory&#39;: False,
&#39;show_ntp&#39;: False,
&#39;show_ntp_stratum&#39;: False,
&#39;show_pc_domain&#39;: False,
&#39;show_pmap&#39;: False,
&#39;show_process&#39;: False,
&#39;show_pstack&#39;: False,
&#39;show_query_logging_warnings&#39;: False,
&#39;show_report_frequency&#39;: False,
&#39;show_safenet_support_info&#39;: False,
&#39;show_scheduled&#39;: False,
&#39;show_snmp&#39;: False,
&#39;show_status&#39;: False,
&#39;show_tech_support&#39;: False,
&#39;show_temperature&#39;: False,
&#39;show_thresholdtrap&#39;: False,
&#39;show_upgrade_history&#39;: False,
&#39;show_uptime&#39;: False,
&#39;show_version&#39;: False,
&#39;show_wred_stats&#39;: False,
&#39;show_wred_status&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="admin-toplevel-commands">
<h3>admin_toplevel_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.admin_toplevel_commands">
admin_toplevel_commands</dt>
<dd></dd></dl>

<p>Admin_toplevel commands for the admin command group</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Toplevel commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;iostat&#39;: False,
&#39;netstat&#39;: False,
&#39;ps&#39;: False,
&#39;rndc&#39;: False,
&#39;sar&#39;: False,
&#39;synctime&#39;: False,
&#39;tcpdump&#39;: False,
&#39;vmstat&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="cloud-set-commands">
<h3>cloud_set_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.cloud_set_commands">
cloud_set_commands</dt>
<dd></dd></dl>

<p>Cloud set commands for the cloud command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Set commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_cloud_services_portal&#39;: False,
&#39;set_cloud_services_portal_force_refresh&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="cloud-show-commands">
<h3>cloud_show_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.cloud_show_commands">
cloud_show_commands</dt>
<dd></dd></dl>

<p>Cloud show commands for admin group</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Show commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;show_cloud_services_portal&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="admingroup.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the Admin Group; maximum 256 characters.</p>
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
<section id="database-set-commands">
<h3>database_set_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.database_set_commands">
database_set_commands</dt>
<dd></dd></dl>

<p>Database show commands for admin group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Set commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_circ_txn_trace&#39;: False,
&#39;set_database_transfer&#39;: False,
&#39;set_db_rollover&#39;: False,
&#39;set_db_snapshot&#39;: False,
&#39;set_dbsize&#39;: False,
&#39;set_debug_tools&#39;: False,
&#39;set_named_max_journal_size&#39;: False,
&#39;set_txn_trace&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="database-show-commands">
<h3>database_show_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.database_show_commands">
database_show_commands</dt>
<dd></dd></dl>

<p>Database show commands for the database command</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Show commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_backup&#39;: False,
&#39;show_database_transfer_status&#39;: False,
&#39;show_db_ph&#39;: False,
&#39;show_dbsize&#39;: False,
&#39;show_ibdbstat&#39;: False,
&#39;show_named_max_journal_size&#39;: False,
&#39;show_txn_trace&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dhcp-set-commands">
<h3>dhcp_set_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.dhcp_set_commands">
dhcp_set_commands</dt>
<dd></dd></dl>

<p>Dhcp set commands for the dhcp command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Set commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_dhcpd_recv_sock_buf_size&#39;: False,
&#39;set_log_txn_id&#39;: False,
&#39;set_overload_bootp&#39;: False,
&#39;set_regenerate_dhcp_updater_keys&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dhcp-show-commands">
<h3>dhcp_show_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.dhcp_show_commands">
dhcp_show_commands</dt>
<dd></dd></dl>

<p>Dhcp show commands for the dhcp command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">show commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_dhcpd_recv_sock_buf_size&#39;: False,
&#39;show_log_txn_id&#39;: False,
&#39;show_overload_bootp&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="admingroup.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether the Admin Group is disabled or not. When this is set
to False, the Admin Group is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="disable-concurrent-login">
<h3>disable_concurrent_login</h3>
<dl class="wapi attribute">
<dt id="admingroup.disable_concurrent_login">
disable_concurrent_login</dt>
<dd></dd></dl>

<p>Disable concurrent login feature</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-set-commands">
<h3>dns_set_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.dns_set_commands">
dns_set_commands</dt>
<dd></dd></dl>

<p>Dns set commands for the dns command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Set commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_allow_query_domain&#39;: False,
&#39;set_dns&#39;: False,
&#39;set_dns_accel&#39;: False,
&#39;set_dns_accel_debug&#39;: False,
&#39;set_dns_auto_gen&#39;: False,
&#39;set_dns_rrl&#39;: False,
&#39;set_enable_match_recursive_only&#39;: False,
&#39;set_log_guest_lookups&#39;: False,
&#39;set_max_recursion_depth&#39;: False,
&#39;set_max_recursion_queries&#39;: False,
&#39;set_monitor&#39;: False,
&#39;set_ms_dns_reports_sync_interval&#39;: False,
&#39;set_ms_sticky_ip&#39;: False,
&#39;set_restart_anycast_with_dns_restart&#39;: False,
&#39;set_rpz_add_soa&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-show-commands">
<h3>dns_show_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.dns_show_commands">
dns_show_commands</dt>
<dd></dd></dl>

<p>Dns show commands for the dns command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Show commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_allow_query_domain&#39;: False,
&#39;show_allow_query_domain_views&#39;: False,
&#39;show_dns&#39;: False,
&#39;show_dns_accel&#39;: False,
&#39;show_dns_accel_debug&#39;: False,
&#39;show_dns_rrl&#39;: False,
&#39;show_dtc_ea&#39;: False,
&#39;show_dtc_geoip&#39;: False,
&#39;show_enable_match_recursive_only&#39;: False,
&#39;show_log_guest_lookups&#39;: False,
&#39;show_max_recursion_depth&#39;: False,
&#39;show_max_recursion_queries&#39;: False,
&#39;show_monitor&#39;: False,
&#39;show_ms_sticky_ip&#39;: False,
&#39;show_query_capture&#39;: False,
&#39;show_restart_anycast_with_dns_restart&#39;: False,
&#39;show_rpz_add_soa&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-toplevel-commands">
<h3>dns_toplevel_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.dns_toplevel_commands">
dns_toplevel_commands</dt>
<dd></dd></dl>

<p>Dns toplevel commands for the dns command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Toplevel commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;ddns_add&#39;: False,
&#39;ddns_delete&#39;: False,
&#39;delete&#39;: False,
&#39;dns_a_record_delete&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="docker-set-commands">
<h3>docker_set_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.docker_set_commands">
docker_set_commands</dt>
<dd></dd></dl>

<p>Docker set commands for the dcoker command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Set commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;set_docker_bridge&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="docker-show-commands">
<h3>docker_show_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.docker_show_commands">
docker_show_commands</dt>
<dd></dd></dl>

<p>Docker show commands for the dcoker command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Show commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;show_docker_bridge&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="email-addresses">
<h3>email_addresses</h3>
<dl class="wapi attribute">
<dt id="admingroup.email_addresses">
email_addresses</dt>
<dd></dd></dl>

<p>The e-mail addresses for the Admin Group.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-restricted-user-access">
<h3>enable_restricted_user_access</h3>
<dl class="wapi attribute">
<dt id="admingroup.enable_restricted_user_access">
enable_restricted_user_access</dt>
<dd></dd></dl>

<p>Determines whether the restrictions will be applied to the admin
connector level for users of this Admin Group.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="admingroup.extattrs">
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
<section id="grid-set-commands">
<h3>grid_set_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.grid_set_commands">
grid_set_commands</dt>
<dd></dd></dl>

<p>Grid set commands for the grid command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Set commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_default_revert_window&#39;: False,
&#39;set_dscp&#39;: False,
&#39;set_membership&#39;: False,
&#39;set_nogrid&#39;: False,
&#39;set_nomastergrid&#39;: False,
&#39;set_promote_master&#39;: False,
&#39;set_revert_grid&#39;: False,
&#39;set_token&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="grid-show-commands">
<h3>grid_show_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.grid_show_commands">
grid_show_commands</dt>
<dd></dd></dl>

<p>Show commands for the grid command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Show commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;show_token&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="inactivity-lockout-setting">
<h3>inactivity_lockout_setting</h3>
<dl class="wapi attribute">
<dt id="admingroup.inactivity_lockout_setting">
inactivity_lockout_setting</dt>
<dd></dd></dl>

<p>The Admin group inactivity lockout settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Inactivity Lockout settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;account_inactivity_lockout_enable&#39;: False,
&#39;inactive_days&#39;: 30,
&#39;reactivate_via_remote_console_enable&#39;: True,
&#39;reactivate_via_serial_console_enable&#39;: True,
&#39;reminder_days&#39;: 15}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>inactivity_lockout_setting is associated with the field <a href="#legacy-link-#admingroup-use-account-inactivity-lockout-enable">use_account_inactivity_lockout_enable</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="licensing-set-commands">
<h3>licensing_set_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.licensing_set_commands">
licensing_set_commands</dt>
<dd></dd></dl>

<p>Set commands for the licensing command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Set commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_license&#39;: False,
&#39;set_reporting_reset_license&#39;: False,
&#39;set_temp_license&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="licensing-show-commands">
<h3>licensing_show_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.licensing_show_commands">
licensing_show_commands</dt>
<dd></dd></dl>

<p>Show commands for the licensing command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Show commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_license&#39;: False,
&#39;show_license_pool_container&#39;: False,
&#39;show_license_uid&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lockout-setting">
<h3>lockout_setting</h3>
<dl class="wapi attribute">
<dt id="admingroup.lockout_setting">
lockout_setting</dt>
<dd></dd></dl>

<p>This struct specifies security policy settings
in admin group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">lockout_setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_sequential_failed_login_attempts_lockout&#39;: False,
&#39;failed_lockout_duration&#39;: 5,
&#39;never_unlock_user&#39;: False,
&#39;sequential_attempts&#39;: 5}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>lockout_setting is associated with the field <a href="#legacy-link-#admingroup-use-lockout-setting">use_lockout_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="machine-control-toplevel-commands">
<h3>machine_control_toplevel_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.machine_control_toplevel_commands">
machine_control_toplevel_commands</dt>
<dd></dd></dl>

<p>Machine control toplevel commands for the machine control command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Toplevel commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;reboot&#39;: False, &#39;reset&#39;: False, &#39;restart&#39;: False, &#39;shutdown&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="admingroup.name">
name</dt>
<dd></dd></dl>

<p>The name of the Admin Group.</p>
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
<section id="networking-set-commands">
<h3>networking_set_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.networking_set_commands">
networking_set_commands</dt>
<dd></dd></dl>

<p>Set commands for the networking command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Set commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_connection_limit&#39;: False,
&#39;set_interface&#39;: False,
&#39;set_ip_rate_limit&#39;: False,
&#39;set_ipv6_disable_on_dad&#39;: False,
&#39;set_ipv6_neighbor&#39;: False,
&#39;set_ipv6_ospf&#39;: False,
&#39;set_ipv6_status&#39;: False,
&#39;set_lom&#39;: False,
&#39;set_mld_version_1&#39;: False,
&#39;set_named_recv_sock_buf_size&#39;: False,
&#39;set_named_tcp_clients_limit&#39;: False,
&#39;set_network&#39;: False,
&#39;set_ospf&#39;: False,
&#39;set_prompt&#39;: False,
&#39;set_remote_console&#39;: False,
&#39;set_static_route&#39;: False,
&#39;set_tcp_timestamps&#39;: False,
&#39;set_traffic_capture&#39;: False,
&#39;set_wins_forwarding&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="networking-show-commands">
<h3>networking_show_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.networking_show_commands">
networking_show_commands</dt>
<dd></dd></dl>

<p>Show commands for the networking command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Show commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_connection_limit&#39;: False,
&#39;show_connections&#39;: False,
&#39;show_default_route&#39;: False,
&#39;show_interface&#39;: False,
&#39;show_interface_stats&#39;: False,
&#39;show_ip_rate_limit&#39;: False,
&#39;show_iproute&#39;: False,
&#39;show_iprule&#39;: False,
&#39;show_iptables&#39;: False,
&#39;show_ipv6_bgp&#39;: False,
&#39;show_ipv6_disable_on_dad&#39;: False,
&#39;show_ipv6_neighbor&#39;: False,
&#39;show_ipv6_ospf&#39;: False,
&#39;show_lom&#39;: False,
&#39;show_mld_version&#39;: False,
&#39;show_mtu_size&#39;: False,
&#39;show_named_recv_sock_buf_size&#39;: False,
&#39;show_named_tcp_clients_limit&#39;: False,
&#39;show_network&#39;: False,
&#39;show_network_connectivity&#39;: False,
&#39;show_ospf&#39;: False,
&#39;show_remote_console&#39;: False,
&#39;show_routes&#39;: False,
&#39;show_static_routes&#39;: False,
&#39;show_tcp_timestamps&#39;: False,
&#39;show_traffic_capture_status&#39;: False,
&#39;show_trafficfiles&#39;: False,
&#39;show_wins_forwarding&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="password-setting">
<h3>password_setting</h3>
<dl class="wapi attribute">
<dt id="admingroup.password_setting">
password_setting</dt>
<dd></dd></dl>

<p>The Admin Group password settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Password settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;expire_days&#39;: 30, &#39;expire_enable&#39;: False, &#39;reminder_days&#39;: 15}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>password_setting is associated with the field <a href="#legacy-link-#admingroup-use-password-setting">use_password_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="roles">
<h3>roles</h3>
<dl class="wapi attribute">
<dt id="admingroup.roles">
roles</dt>
<dd></dd></dl>

<p>The names of roles this Admin Group applies to.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="saml-setting">
<h3>saml_setting</h3>
<dl class="wapi attribute">
<dt id="admingroup.saml_setting">
saml_setting</dt>
<dd></dd></dl>

<p>The Admin Group SAML settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">SAML settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;auto_create_user&#39;: False, &#39;persist_auto_created_user&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="security-set-commands">
<h3>security_set_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.security_set_commands">
security_set_commands</dt>
<dd></dd></dl>

<p>Set commands for the security command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Set commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;set_adp&#39;: False,
&#39;set_apache_https_cert&#39;: False,
&#39;set_cc_mode&#39;: False,
&#39;set_certificate_auth_admins&#39;: False,
&#39;set_certificate_auth_services&#39;: False,
&#39;set_check_auth_ns&#39;: False,
&#39;set_disable_https_cert_regeneration&#39;: False,
&#39;set_fips_mode&#39;: False,
&#39;set_reporting_cert&#39;: False,
&#39;set_security&#39;: False,
&#39;set_session_timeout&#39;: False,
&#39;set_subscriber_secure_data&#39;: False,
&#39;set_support_access&#39;: False,
&#39;set_support_timeout&#39;: False,
&#39;set_update_rabbitmq_password&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="security-show-commands">
<h3>security_show_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.security_show_commands">
security_show_commands</dt>
<dd></dd></dl>

<p>Show commands for the security command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Show commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;show_cc_mode&#39;: False,
&#39;show_certificate_auth_admins&#39;: False,
&#39;show_certificate_auth_services&#39;: False,
&#39;show_check_auth_ns&#39;: False,
&#39;show_fips_mode&#39;: False,
&#39;show_security&#39;: False,
&#39;show_session_timeout&#39;: False,
&#39;show_subscriber_secure_data&#39;: False,
&#39;show_support_access&#39;: False,
&#39;show_support_timeout&#39;: False,
&#39;show_vpn_cert_dates&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="superuser">
<h3>superuser</h3>
<dl class="wapi attribute">
<dt id="admingroup.superuser">
superuser</dt>
<dd></dd></dl>

<p>Determines whether this Admin Group is a superuser group.
A superuser group can perform all operations on the appliance,
and can view and configure all types of data.</p>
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
<section id="trouble-shooting-toplevel-commands">
<h3>trouble_shooting_toplevel_commands</h3>
<dl class="wapi attribute">
<dt id="admingroup.trouble_shooting_toplevel_commands">
trouble_shooting_toplevel_commands</dt>
<dd></dd></dl>

<p>Toplevel commands for the troubleshooting command group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Toplevel commands</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;console&#39;: False,
&#39;dig&#39;: False,
&#39;ping&#39;: False,
&#39;ping6&#39;: False,
&#39;rotate&#39;: False,
&#39;snmpget&#39;: False,
&#39;snmpwalk&#39;: False,
&#39;strace&#39;: False,
&#39;traceroute&#39;: False,
&#39;traffic_capture&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-account-inactivity-lockout-enable">
<h3>use_account_inactivity_lockout_enable</h3>
<dl class="wapi attribute">
<dt id="admingroup.use_account_inactivity_lockout_enable">
use_account_inactivity_lockout_enable</dt>
<dd></dd></dl>

<p>This is the use flag for account inactivity lockout settings.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-disable-concurrent-login">
<h3>use_disable_concurrent_login</h3>
<dl class="wapi attribute">
<dt id="admingroup.use_disable_concurrent_login">
use_disable_concurrent_login</dt>
<dd></dd></dl>

<p>Whether to override grid concurrent login</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-lockout-setting">
<h3>use_lockout_setting</h3>
<dl class="wapi attribute">
<dt id="admingroup.use_lockout_setting">
use_lockout_setting</dt>
<dd></dd></dl>

<p>Whether to override grid sequential lockout setting</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-password-setting">
<h3>use_password_setting</h3>
<dl class="wapi attribute">
<dt id="admingroup.use_password_setting">
use_password_setting</dt>
<dd></dd></dl>

<p>Whether grid password expiry
setting should be override.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="user-access">
<h3>user_access</h3>
<dl class="wapi attribute">
<dt id="admingroup.user_access">
user_access</dt>
<dd></dd></dl>

<p>The access control items for this Admin Group.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Address ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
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
<tr class="row-even"><td><p>access_method</p></td>
<td><p>[Enum]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>admin_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>admin_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>admin_toplevel_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cloud_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-odd"><td><p>database_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>database_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dhcp_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dhcp_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disable_concurrent_login</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_toplevel_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>docker_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>docker_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>email_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_restricted_user_access</p></td>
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
<tr class="row-odd"><td><p>grid_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>grid_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>inactivity_lockout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>licensing_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>licensing_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lockout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>machine_control_toplevel_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>networking_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>networking_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>password_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>roles</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>saml_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>security_set_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>security_show_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>superuser</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>trouble_shooting_toplevel_commands</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_account_inactivity_lockout_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_disable_concurrent_login</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_lockout_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_password_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>user_access</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
