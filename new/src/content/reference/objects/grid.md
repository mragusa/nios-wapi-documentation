---
layout: "layouts/object.njk"
title: "grid : Grid object."
objectName: "grid"
objectTitle: "Grid object"
description: "This object represents the Infoblox Grid."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.html"
permalink: "/reference/objects/grid/index.html"
---

## Purpose

This object represents the Infoblox Grid.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid` | Not supported for this object. |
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
<button id="tabs-153-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-153-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-153-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-153-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-153-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-153-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-153-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-153-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-153-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-153-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-153-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-153-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid"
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
<div id="tabs-153-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-153-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-153-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-153-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid/<object-reference>",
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

<section id="grid-grid-object">

<p>This object represents the Infoblox Grid.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Grid object reference has the following
components:</p>
<blockquote><ul>
<li><p>The name of the Infoblox Grid.</p>
<p>Example: grid/ZG5zLm5ldHdvcmtfdmlldyQxMTk:Infoblox</p>
</li>
</ul>
</blockquote>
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
<p>In addition the object does not support the following operations when managed on Cloud Platform members:</p>
<ul>
<li><p>Modify (update)</p></li>
</ul>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<section id="allow-recursive-deletion">
<h3>allow_recursive_deletion</h3>
<dl class="wapi attribute">
<dt id="grid.allow_recursive_deletion">
allow_recursive_deletion</dt>
<dd></dd></dl>

<p>The property to allow recursive deletion. Determines the users
who can choose to perform recursive deletion on networks or zones
from the GUI only.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ALL</p></li>
<li><p>NOBODY</p></li>
<li><p>SUPERUSERS</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>ALL</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="audit-log-format">
<h3>audit_log_format</h3>
<dl class="wapi attribute">
<dt id="grid.audit_log_format">
audit_log_format</dt>
<dd></dd></dl>

<p>Determines the audit log format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>BRIEF</p></li>
<li><p>DETAILED</p></li>
<li><p>WAPI_DETAILED</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>DETAILED</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="audit-to-syslog-enable">
<h3>audit_to_syslog_enable</h3>
<dl class="wapi attribute">
<dt id="grid.audit_to_syslog_enable">
audit_to_syslog_enable</dt>
<dd></dd></dl>

<p>If set to True, audit log messages are also copied to the syslog.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="automated-traffic-capture-setting">
<h3>automated_traffic_capture_setting</h3>
<dl class="wapi attribute">
<dt id="grid.automated_traffic_capture_setting">
automated_traffic_capture_setting</dt>
<dd></dd></dl>

<p>The grid level settings for automated traffic capture.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Automated Traffic Capture</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;destination&#39;: &#39;NONE&#39;,
&#39;include_support_bundle&#39;: False,
&#39;keep_local_copy&#39;: False,
&#39;traffic_capture_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="consent-banner-setting">
<h3>consent_banner_setting</h3>
<dl class="wapi attribute">
<dt id="grid.consent_banner_setting">
consent_banner_setting</dt>
<dd></dd></dl>

<p>The Grid consent banner settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Consent banner setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="csp-api-config">
<h3>csp_api_config</h3>
<dl class="wapi attribute">
<dt id="grid.csp_api_config">
csp_api_config</dt>
<dd></dd></dl>

<p>The Grid csp api config settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Csp Api config</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;url&#39;: &#39;https://csp.<WAPI_PASSWORD>.com&#39;}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="csp-grid-setting">
<h3>csp_grid_setting</h3>
<dl class="wapi attribute">
<dt id="grid.csp_grid_setting">
csp_grid_setting</dt>
<dd></dd></dl>

<p>CSP settings at grid level. Test Setting will be performed for any change under CSP_grid_setting.
The default resolver is now set to 52.119.41.100. If this resolver is not reachable,
we can use the previous resolver 52.119.40.100 as a fallback.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">CSP Grid setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;csp_dns_resolver&#39;: &#39;52.119.41.100&#39;}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="deny-mgm-snapshots">
<h3>deny_mgm_snapshots</h3>
<dl class="wapi attribute">
<dt id="grid.deny_mgm_snapshots">
deny_mgm_snapshots</dt>
<dd></dd></dl>

<p>If set to True, the managed Grid will not send snapshots to the
Multi-Grid Master.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="descendants-action">
<h3>descendants_action</h3>
<dl class="wapi attribute">
<dt id="grid.descendants_action">
descendants_action</dt>
<dd></dd></dl>

<p>The default actions for extensbile attributes that exist on
descendants.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Descendants</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;option_delete_ea&#39;: &#39;RETAIN&#39;,
&#39;option_with_ea&#39;: &#39;RETAIN&#39;,
&#39;option_without_ea&#39;: &#39;NOT_INHERIT&#39;}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-resolver-setting">
<h3>dns_resolver_setting</h3>
<dl class="wapi attribute">
<dt id="grid.dns_resolver_setting">
dns_resolver_setting</dt>
<dd></dd></dl>

<p>The DNS resolver setting.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNS resolver Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;resolvers&#39;: [], &#39;search_domains&#39;: []}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dscp">
<h3>dscp</h3>
<dl class="wapi attribute">
<dt id="grid.dscp">
dscp</dt>
<dd></dd></dl>

<p>The DSCP value.</p>
<p>Valid values are integers between 0 and 63 inclusive.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="email-setting">
<h3>email_setting</h3>
<dl class="wapi attribute">
<dt id="grid.email_setting">
email_setting</dt>
<dd></dd></dl>

<p>The e-mail settings for the Grid.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The email settings for the Grid member</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enabled&#39;: False,
&#39;port_number&#39;: 25,
&#39;relay_enabled&#39;: False,
&#39;smtps&#39;: False,
&#39;use_authentication&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-federation">
<h3>enable_federation</h3>
<dl class="wapi attribute">
<dt id="grid.enable_federation">
enable_federation</dt>
<dd></dd></dl>

<p>Determines if the federation feature is enabled or not. Test Setting will be performed for any change in enable_federation.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-force-sync-join-token-to-gmc">
<h3>enable_force_sync_join_token_to_gmc</h3>
<dl class="wapi attribute">
<dt id="grid.enable_force_sync_join_token_to_gmc">
enable_force_sync_join_token_to_gmc</dt>
<dd></dd></dl>

<p>Determines if the force sync join token from GM to GMC is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-gui-api-for-lan-vip">
<h3>enable_gui_api_for_lan_vip</h3>
<dl class="wapi attribute">
<dt id="grid.enable_gui_api_for_lan_vip">
enable_gui_api_for_lan_vip</dt>
<dd></dd></dl>

<p>If set to True, GUI and API access are enabled on the LAN/VIP port
and MGMT port (if configured).</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-lom">
<h3>enable_lom</h3>
<dl class="wapi attribute">
<dt id="grid.enable_lom">
enable_lom</dt>
<dd></dd></dl>

<p>Determines if the LOM functionality is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-member-redirect">
<h3>enable_member_redirect</h3>
<dl class="wapi attribute">
<dt id="grid.enable_member_redirect">
enable_member_redirect</dt>
<dd></dd></dl>

<p>Determines redirections is enabled or not for members.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-recycle-bin">
<h3>enable_recycle_bin</h3>
<dl class="wapi attribute">
<dt id="grid.enable_recycle_bin">
enable_recycle_bin</dt>
<dd></dd></dl>

<p>Determines if the Recycle Bin is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-rir-swip">
<h3>enable_rir_swip</h3>
<dl class="wapi attribute">
<dt id="grid.enable_rir_swip">
enable_rir_swip</dt>
<dd></dd></dl>

<p>Determines if the RIR/SWIP support is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="external-syslog-backup-servers">
<h3>external_syslog_backup_servers</h3>
<dl class="wapi attribute">
<dt id="grid.external_syslog_backup_servers">
external_syslog_backup_servers</dt>
<dd></dd></dl>

<p>The list of external backup syslog servers.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">External syslog backup server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="external-syslog-server-enable">
<h3>external_syslog_server_enable</h3>
<dl class="wapi attribute">
<dt id="grid.external_syslog_server_enable">
external_syslog_server_enable</dt>
<dd></dd></dl>

<p>If set to True, external syslog servers are enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="http-proxy-server-setting">
<h3>http_proxy_server_setting</h3>
<dl class="wapi attribute">
<dt id="grid.http_proxy_server_setting">
http_proxy_server_setting</dt>
<dd></dd></dl>

<p>The Grid HTTP proxy server settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">HTTP Proxy Server Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="informational-banner-setting">
<h3>informational_banner_setting</h3>
<dl class="wapi attribute">
<dt id="grid.informational_banner_setting">
informational_banner_setting</dt>
<dd></dd></dl>

<p>The Grid informational level banner settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Informational level banner setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;color&#39;: &#39;GREEN&#39;, &#39;enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="is-grid-visualization-visible">
<h3>is_grid_visualization_visible</h3>
<dl class="wapi attribute">
<dt id="grid.is_grid_visualization_visible">
is_grid_visualization_visible</dt>
<dd></dd></dl>

<p>If set to True, graphical visualization of the Grid is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lockout-setting">
<h3>lockout_setting</h3>
<dl class="wapi attribute">
<dt id="grid.lockout_setting">
lockout_setting</dt>
<dd></dd></dl>

<p>Security Setting for Account lockout.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Lockout Security Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_sequential_failed_login_attempts_lockout&#39;: False,
&#39;failed_lockout_duration&#39;: 5,
&#39;never_unlock_user&#39;: False,
&#39;sequential_attempts&#39;: 5}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lom-users">
<h3>lom_users</h3>
<dl class="wapi attribute">
<dt id="grid.lom_users">
lom_users</dt>
<dd></dd></dl>

<p>The list of LOM users.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The Lights Out Management (LOM) user</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="mgm-strict-delegate-mode">
<h3>mgm_strict_delegate_mode</h3>
<dl class="wapi attribute">
<dt id="grid.mgm_strict_delegate_mode">
mgm_strict_delegate_mode</dt>
<dd></dd></dl>

<p>Determines if strict delegate mode for the Grid managed by the Master
Grid is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-setting">
<h3>ms_setting</h3>
<dl class="wapi attribute">
<dt id="grid.ms_setting">
ms_setting</dt>
<dd></dd></dl>

<p>The settings for all Microsoft servers in the Grid.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Microsoft server settings structure</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;ad_user_default_timeout&#39;: 7200,
&#39;default_ip_site_link&#39;: &#39;DEFAULTIPSITELINK&#39;,
&#39;enable_ad_user_sync&#39;: False,
&#39;enable_dhcp_monitoring&#39;: True,
&#39;enable_dns_monitoring&#39;: True,
&#39;enable_dns_reports_sync&#39;: True,
&#39;enable_invalid_mac&#39;: True,
&#39;enable_network_users&#39;: False,
&#39;ldap_timeout&#39;: 10,
&#39;log_destination&#39;: &#39;MSLOG&#39;,
&#39;max_connection&#39;: 5,
&#39;rpc_timeout&#39;: 10}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="grid.name">
name</dt>
<dd></dd></dl>

<p>The grid name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>Infoblox</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
</ul>
</section>
<section id="nat-groups">
<h3>nat_groups</h3>
<dl class="wapi attribute">
<dt id="grid.nat_groups">
nat_groups</dt>
<dd></dd></dl>

<p>The list of all Network Address Translation (NAT) groups configured
on the Grid.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>All the NAT groups configured on the Grid</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ntp-setting">
<h3>ntp_setting</h3>
<dl class="wapi attribute">
<dt id="grid.ntp_setting">
ntp_setting</dt>
<dd></dd></dl>

<p>The Grid Network Time Protocol (NTP) settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The Grid Network Time Protocol (NTP) settings structure</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_ntp&#39;: False,
&#39;gm_local_ntp_stratum&#39;: 13,
&#39;local_ntp_stratum&#39;: 15,
&#39;ntp_acl&#39;: {&#39;ac_list&#39;: [], &#39;acl_type&#39;: &#39;NONE&#39;, &#39;service&#39;: &#39;TIME&#39;},
&#39;ntp_keys&#39;: [],
&#39;ntp_kod&#39;: False,
&#39;ntp_servers&#39;: [],
&#39;use_default_stratum&#39;: True}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="objects-changes-tracking-setting">
<h3>objects_changes_tracking_setting</h3>
<dl class="wapi attribute">
<dt id="grid.objects_changes_tracking_setting">
objects_changes_tracking_setting</dt>
<dd></dd></dl>

<p>Determines the object changes tracking settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Objects changes tracking setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="password-setting">
<h3>password_setting</h3>
<dl class="wapi attribute">
<dt id="grid.password_setting">
password_setting</dt>
<dd></dd></dl>

<p>The Grid password settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Password settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;chars_to_change&#39;: 0,
&#39;expire_days&#39;: 30,
&#39;expire_enable&#39;: False,
&#39;force_reset_enable&#39;: False,
&#39;history_enable&#39;: False,
&#39;min_password_age&#39;: 0,
&#39;num_lower_char&#39;: 0,
&#39;num_numeric_char&#39;: 0,
&#39;num_passwords_saved&#39;: 5,
&#39;num_symbol_char&#39;: 0,
&#39;num_upper_char&#39;: 0,
&#39;password_min_length&#39;: 4,
&#39;reminder_days&#39;: 15}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="restart-banner-setting">
<h3>restart_banner_setting</h3>
<dl class="wapi attribute">
<dt id="grid.restart_banner_setting">
restart_banner_setting</dt>
<dd></dd></dl>

<p>The setting for the Restart Banner.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Restart Banner Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_double_confirmation&#39;: False, &#39;enabled&#39;: True}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="restart-status">
<h3>restart_status</h3>
<dl class="wapi attribute">
<dt id="grid.restart_status">
restart_status</dt>
<dd></dd></dl>

<p>The restart status for the Grid.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The restart_status cannot be updated.</p>
<p>restart_status cannot be written.</p>
</section>
<section id="rpz-hit-rate-interval">
<h3>rpz_hit_rate_interval</h3>
<dl class="wapi attribute">
<dt id="grid.rpz_hit_rate_interval">
rpz_hit_rate_interval</dt>
<dd></dd></dl>

<p>The time interval (in seconds) that determines how often the appliance
calculates the RPZ hit rate.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="rpz-hit-rate-max-query">
<h3>rpz_hit_rate_max_query</h3>
<dl class="wapi attribute">
<dt id="grid.rpz_hit_rate_max_query">
rpz_hit_rate_max_query</dt>
<dd></dd></dl>

<p>The maximum number of incoming queries between the RPZ hit rate checks.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>100000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="rpz-hit-rate-min-query">
<h3>rpz_hit_rate_min_query</h3>
<dl class="wapi attribute">
<dt id="grid.rpz_hit_rate_min_query">
rpz_hit_rate_min_query</dt>
<dd></dd></dl>

<p>The minimum number of incoming queries between the RPZ hit rate checks.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="scheduled-backup">
<h3>scheduled_backup</h3>
<dl class="wapi attribute">
<dt id="grid.scheduled_backup">
scheduled_backup</dt>
<dd></dd></dl>

<p>The scheduled backup configuration.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Scheduled backup settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;backup_frequency&#39;: &#39;WEEKLY&#39;,
&#39;backup_type&#39;: &#39;LOCAL&#39;,
&#39;discovery_data&#39;: True,
&#39;download_keys&#39;: False,
&#39;enable&#39;: True,
&#39;hour_of_day&#39;: 3,
&#39;keep_local_copy&#39;: False,
&#39;key_type&#39;: &#39;id_rsa&#39;,
&#39;minutes_past_hour&#39;: 0,
&#39;nios_data&#39;: True,
&#39;operation&#39;: &#39;NONE&#39;,
&#39;restore_type&#39;: &#39;FTP&#39;,
&#39;splunk_app_data&#39;: True,
&#39;status&#39;: &#39;IDLE&#39;,
&#39;upload_keys&#39;: False,
&#39;use_keys&#39;: False,
&#39;weekday&#39;: &#39;SATURDAY&#39;}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="secret">
<h3>secret</h3>
<dl class="wapi attribute">
<dt id="grid.secret">
secret</dt>
<dd></dd></dl>

<p>The shared secret of the Grid. This is a write-only attribute.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>secret is not readable.</p>
</section>
<section id="security-banner-setting">
<h3>security_banner_setting</h3>
<dl class="wapi attribute">
<dt id="grid.security_banner_setting">
security_banner_setting</dt>
<dd></dd></dl>

<p>The Grid security banner settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Security banner settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;color&#39;: &#39;GREEN&#39;, &#39;enable&#39;: False, &#39;level&#39;: &#39;UNCLASSIFIED&#39;}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="security-setting">
<h3>security_setting</h3>
<dl class="wapi attribute">
<dt id="grid.security_setting">
security_setting</dt>
<dd></dd></dl>

<p>The Grid security settings.
To update or modify a value in security_setting through WAPI,it is
mandatory to specify all writable fields and parameters in the WAPI command.
Else the ACL field [admin_access_items] will be removed.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Security settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;admin_access_items&#39;: [],
&#39;audit_log_rolling_enable&#39;: True,
&#39;disable_concurrent_login&#39;: False,
&#39;http_redirect_enable&#39;: False,
&#39;login_banner_enable&#39;: True,
&#39;login_banner_text&#39;: &#39;Disconnect NOW if you have not been expressly &#39;
                     &#39;authorized to use this system.&#39;,
&#39;remote_console_access_enable&#39;: False,
&#39;security_access_enable&#39;: False,
&#39;security_access_remote_console_enable&#39;: True,
&#39;session_timeout&#39;: 600,
&#39;ssh_perm_enable&#39;: True,
&#39;support_access_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="service-status">
<h3>service_status</h3>
<dl class="wapi attribute">
<dt id="grid.service_status">
service_status</dt>
<dd></dd></dl>

<p>Determines overall service status of the Grid.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FAILED</p></li>
<li><p>INACTIVE</p></li>
<li><p>OFFLINE</p></li>
<li><p>UNKNOWN</p></li>
<li><p>WARNING</p></li>
<li><p>WORKING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The service_status cannot be updated.</p>
<p>service_status cannot be written.</p>
</section>
<section id="snmp-setting">
<h3>snmp_setting</h3>
<dl class="wapi attribute">
<dt id="grid.snmp_setting">
snmp_setting</dt>
<dd></dd></dl>

<p>The Grid SNMP settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">SNMP setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;queries_enable&#39;: False,
&#39;snmpv3_queries_enable&#39;: False,
&#39;snmpv3_traps_enable&#39;: False,
&#39;syscontact&#39;: [],
&#39;sysdescr&#39;: [],
&#39;syslocation&#39;: [],
&#39;sysname&#39;: [],
&#39;trap_receivers&#39;: [],
&#39;traps_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="support-bundle-download-timeout">
<h3>support_bundle_download_timeout</h3>
<dl class="wapi attribute">
<dt id="grid.support_bundle_download_timeout">
support_bundle_download_timeout</dt>
<dd></dd></dl>

<p>Support bundle download timeout in seconds.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1200</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="syslog-facility">
<h3>syslog_facility</h3>
<dl class="wapi attribute">
<dt id="grid.syslog_facility">
syslog_facility</dt>
<dd></dd></dl>

<p>If ‘audit_to_syslog_enable’ is set to True, the facility that
determines the processes and daemons from which the log messages
are generated.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DAEMON</p></li>
<li><p>LOCAL0</p></li>
<li><p>LOCAL1</p></li>
<li><p>LOCAL2</p></li>
<li><p>LOCAL3</p></li>
<li><p>LOCAL4</p></li>
<li><p>LOCAL5</p></li>
<li><p>LOCAL6</p></li>
<li><p>LOCAL7</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>DAEMON</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="syslog-servers">
<h3>syslog_servers</h3>
<dl class="wapi attribute">
<dt id="grid.syslog_servers">
syslog_servers</dt>
<dd></dd></dl>

<p>The list of external syslog servers.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Syslog server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="syslog-size">
<h3>syslog_size</h3>
<dl class="wapi attribute">
<dt id="grid.syslog_size">
syslog_size</dt>
<dd></dd></dl>

<p>The maximum size for the syslog file expressed in megabytes.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>300</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="threshold-traps">
<h3>threshold_traps</h3>
<dl class="wapi attribute">
<dt id="grid.threshold_traps">
threshold_traps</dt>
<dd></dd></dl>

<p>Determines the list of threshold traps.
The user can only change the values for each trap or remove traps.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The Grid SNMP threshold trap structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>All threshold traps</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="time-zone">
<h3>time_zone</h3>
<dl class="wapi attribute">
<dt id="grid.time_zone">
time_zone</dt>
<dd></dd></dl>

<p>The time zone of the Grid. The UTC string that represents the time zone,
such as “US/Eastern”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>UTC</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="token-usage-delay">
<h3>token_usage_delay</h3>
<dl class="wapi attribute">
<dt id="grid.token_usage_delay">
token_usage_delay</dt>
<dd></dd></dl>

<p>The delayed usage (in minutes) of a permission token.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="traffic-capture-auth-dns-setting">
<h3>traffic_capture_auth_dns_setting</h3>
<dl class="wapi attribute">
<dt id="grid.traffic_capture_auth_dns_setting">
traffic_capture_auth_dns_setting</dt>
<dd></dd></dl>

<p>Grid level settings for enabling authoritative DNS latency
thresholds for automated traffic capture.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid level settings for traffic capture based on authoritative DNS</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;auth_dns_latency_listen_on_source&#39;: &#39;VIP_V4&#39;,
&#39;auth_dns_latency_trigger_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="traffic-capture-chr-setting">
<h3>traffic_capture_chr_setting</h3>
<dl class="wapi attribute">
<dt id="grid.traffic_capture_chr_setting">
traffic_capture_chr_setting</dt>
<dd></dd></dl>

<p>Grid level settings for enabling DNS cache hit ratio threshold
for automated traffic capture.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid level Traffic capture chr setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;chr_trigger_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="traffic-capture-qps-setting">
<h3>traffic_capture_qps_setting</h3>
<dl class="wapi attribute">
<dt id="grid.traffic_capture_qps_setting">
traffic_capture_qps_setting</dt>
<dd></dd></dl>

<p>Grid level settings for enabling DNS query per second threshold
for automated traffic capture.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid level traffic capture QPS setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;qps_trigger_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="traffic-capture-rec-dns-setting">
<h3>traffic_capture_rec_dns_setting</h3>
<dl class="wapi attribute">
<dt id="grid.traffic_capture_rec_dns_setting">
traffic_capture_rec_dns_setting</dt>
<dd></dd></dl>

<p>Grid level settings for enabling recursive DNS latency thresholds
for automated traffic capture.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid level settings for traffic capture based on recursive</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;kpi_monitored_domains&#39;: [],
&#39;rec_dns_latency_listen_on_source&#39;: &#39;VIP_V4&#39;,
&#39;rec_dns_latency_trigger_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="traffic-capture-rec-queries-setting">
<h3>traffic_capture_rec_queries_setting</h3>
<dl class="wapi attribute">
<dt id="grid.traffic_capture_rec_queries_setting">
traffic_capture_rec_queries_setting</dt>
<dd></dd></dl>

<p>Grid level settings for enabling count for concurrent outgoing
recursive queries for automated traffic capture.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid level settings for traffic capture based on recursive</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;recursive_clients_count_trigger_enable&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="trap-notifications">
<h3>trap_notifications</h3>
<dl class="wapi attribute">
<dt id="grid.trap_notifications">
trap_notifications</dt>
<dd></dd></dl>

<p>Determines configuration of the trap notifications.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The Grid SNMP trap notification structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>All trap notifications</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="updates-download-member-config">
<h3>updates_download_member_config</h3>
<dl class="wapi attribute">
<dt id="grid.updates_download_member_config">
updates_download_member_config</dt>
<dd></dd></dl>

<p>The list of member configuration structures, which provides
information and settings for configuring the member that is
responsible for downloading updates.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Updates Download Member Configuration</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>[{&#39;interface&#39;: &#39;ANY&#39;, &#39;is_online&#39;: True, &#39;member&#39;: None}]
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="vpn-port">
<h3>vpn_port</h3>
<dl class="wapi attribute">
<dt id="grid.vpn_port">
vpn_port</dt>
<dd></dd></dl>

<p>The VPN port.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1194</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="control-ip-address">
<h3>control_ip_address</h3>
<p>Use this function to control selected IP addresses.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>addresses</strong> ( String array. ). This parameter is mandatory.
The IP addresses list.</p>
<p><strong>exclude</strong> ( Bool. )
This flag controls whether selected IP addresses should be excluded.</p>
<p><strong>network_view</strong> ( String. )
The name of the network view in which this IP addresses resides.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="download-join-file">
<h3>download_join_file</h3>
<p>This function retrieves join file for the grid.
See the file downloading sample code in the manual
<a href="/reference/legacy-curl-samples/">here</a> and <a href="#legacy-link-">the fileop object</a> for more information.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token is used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="empty-recycle-bin">
<h3>empty_recycle_bin</h3>
<p>Empty the recycle bin.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="generate-join-info">
<h3>generate_join_info</h3>
<p>This function retrieves join information for the grid.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>mgm_communication_mode</strong> ( String. Valid values are: “MODE1”, “MODE2” ). This parameter is mandatory.
Specifies the mod whether msster grid initiated or subgrid initiated</p>
<p><strong>Output fields</strong></p>
<p><strong>expiration</strong> ( Timestamp. )
The timestamp when the sub grid join token expires.</p>
<p><strong>join_token</strong> ( String. )
The join token.</p>
</section>
<section id="generate-tsig-key">
<h3>generate_tsig_key</h3>
<p>This function is used to generate TSIG key.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>tsig_key_algorithm</strong> ( String. Valid values are: “HMAC-MD5”, “HMAC-SHA256” )
The TSIG key algorithm.
The default value is “HMAC-MD5”.</p>
<p><strong>tsig_key_size</strong> ( String. Valid values are: “128”, “256”, “512” )
The TSIG key size.
The default value is “128”.</p>
<p><strong>Output fields</strong></p>
<p><strong>tsig_key</strong> ( String. )
The TSIG key generated.</p>
</section>
<section id="get-all-template-vendor-id">
<h3>get_all_template_vendor_id</h3>
<p>Use this function to get all unique vendor identifiers for the
outbound templates.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>outbound_type</strong> ( String. Valid values are: “REST”, “DXL”, “SYSLOG” )
The outbound type of the templates.
The default value is “REST”.</p>
<p><strong>Output fields</strong></p>
<p><strong>vendor_identifiers</strong> ( String array. )
The vendor identifiers.</p>
</section>
<section id="get-grid-revert-status">
<h3>get_grid_revert_status</h3>
<p>This function is used to retrieve the revert status of the Infoblox
Grid.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>revert_allowed</strong> ( Bool. )
Determines whether a revert is allowed.</p>
<p><strong>revert_version</strong> ( String. )
The revert version.</p>
</section>
<section id="get-rpz-threat-details">
<h3>get_rpz_threat_details</h3>
<p>Requests RPZ threat details through the ThreatStop RESTful API.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>rpz_rule_name</strong> ( String. ). This parameter is mandatory.
The RPZ rule name.</p>
<p><strong>Output fields</strong></p>
<p><strong>active</strong> ( Bool. )
The rule status whether it is active or not.</p>
<p><strong>danger_level</strong> ( Unsigned integer. )
The value of a danger level.</p>
<p><strong>description</strong> ( String. )
The description.</p>
<p><strong>first_identified</strong> ( Timestamp. )
The timestamp when the threat was first identified.</p>
<p><strong>known</strong> ( Bool. )
The rule status whether it is known or not.</p>
<p><strong>last_seen</strong> ( Timestamp. )
The timestamp when the threat was first identified.</p>
<p><strong>name</strong> ( String. )
The threat name.</p>
<p><strong>public_description</strong> ( String. )
The public description about the threat.</p>
<p><strong>short_description</strong> ( String. )
The short description about the threat.</p>
</section>
<section id="get-template-schema-versions">
<h3>get_template_schema_versions</h3>
<p>Get all schema versions for the RESTful API templates.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>schema_type</strong> ( String. Valid values are: “REST_ENDPOINT”, “REST_EVENT” ). This parameter is mandatory.
The type of RESTful API template schema to be exported.</p>
<p><strong>Output fields</strong></p>
<p><strong>versions</strong> ( String array. )
The RESTful API template versions sorted in ascending order.</p>
</section>
<section id="join">
<h3>join</h3>
<p>Join an Infoblox appliance to an existing grid.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>grid_name</strong> ( String. ). This parameter is mandatory.
The name of the grid.</p>
<p><strong>master</strong> ( String. ). This parameter is mandatory.
The virtual IP address of the grid master.</p>
<p><strong>shared_secret</strong> ( String. ). This parameter is mandatory.
The shared secret string of the grid.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="join-mgm">
<h3>join_mgm</h3>
<p>This function allows a Grid to join the Multi-Grid Master.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>connection_disabled</strong> ( Bool. )
Indicates whether the sub-grid is currently disabled (true) or not (false)</p>
<p><strong>discovery_sync_disabled</strong> ( Bool. )
Indicates if this subgrid have discovery service enabled.</p>
<p><strong>file_token</strong> ( String. ). This parameter is mandatory.
The token returned by <a href="#legacy-link-#fileop-uploadinit">the uploadinit function call in object fileop</a>.</p>
<p><strong>grid_name</strong> ( String. )
The name of the managed Grid cluster.</p>
<p><strong>join_token</strong> ( String. ). This parameter is mandatory.
Join token associated with the file.</p>
<p><strong>sgm_address</strong> ( String. ). This parameter is mandatory.
FQDN or IP of the SGM.</p>
<p><strong>sgm_port</strong> ( Unsigned integer. )
Port of the OpenVPN service.</p>
<p><strong>use_mgmt_port</strong> ( Bool. )
Whether to use management port or not.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="join-mgm-mod2">
<h3>join_mgm_mod2</h3>
<p>This function allows a Grid to join the Sub-Grid.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>connection_disabled</strong> ( Bool. )
Indicates whether the sub-grid is currently disabled (true) or not (false)</p>
<p><strong>discovery_sync_disabled</strong> ( Bool. )
Indicates if this subgrid have discovery service enabled.</p>
<p><strong>grid_name</strong> ( String. )
The name of the managed Grid cluster.</p>
<p><strong>mgm_communication_mode</strong> ( String. ). This parameter is mandatory.
MGM Communication Mode</p>
<p><strong>sgm_address</strong> ( String. )
FQDN or IP of the SGM.</p>
<p><strong>use_mgmt_port</strong> ( Bool. )
Whether to use management port or not.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="leave-mgm">
<h3>leave_mgm</h3>
<p>This function allows a Grid to leave the Multi-Grid Master.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="member-upgrade">
<h3>member_upgrade</h3>
<p>Use this function to upgrade a single member that was
reverted during the staged upgrade process or to revert
a single member if it does not behave properly after an
upgrade.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “UPGRADE”, “REVERT” )
The action to execute.
The default value is “UPGRADE”.</p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The FQDN of the member to be upgraded.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="node-registration">
<h3>node_registration</h3>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>hardware_id</strong> ( String. ). This parameter is mandatory.
Hardware ID.</p>
<p><strong>hardware_model</strong> ( String. ). This parameter is mandatory.
Hardware Model</p>
<p><strong>hardware_type</strong> ( String. ). This parameter is mandatory.
Hardware Type</p>
<p><strong>licenses</strong> ( String array. ). This parameter is mandatory.
List Of Licenses</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
Identifier of the Physical Node that is used to Join to the Grid.</p>
<p><strong>Output fields</strong></p>
<p><strong>gm_ip_join</strong> ( String. )
Grid Master IP address that must be used for joining</p>
<p><strong>grid_name</strong> ( String. )
Grid Name</p>
<p><strong>grid_secret</strong> ( String. )
Grid Secret</p>
<p><strong>hardware_id</strong> ( String. )
Hardware ID.</p>
<p><strong>licenses</strong> ( String array. )
List Of Licenses</p>
<p><strong>use_mgmt_port_to_join</strong> ( Bool. )
Set to True if member must use its MGMT port             while joining the Grid.The default value is “False”.</p>
</section>
<section id="publish-changes">
<h3>publish_changes</h3>
<p>Publish configuration changes to all Grid members or
to a particular one.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>member</strong> ( String. )
The member for which the changes are published.</p>
<p><strong>member_order</strong> ( String. Valid values are: “SIMULTANEOUSLY”, “SEQUENTIALLY” )
Determines whether changes are published on all
members without delay (‘SIMULTANEOUSLY’) or with
delay (‘SEQUENTIALLY’).
The default value is “SIMULTANEOUSLY”.</p>
<p><strong>sequential_delay</strong> ( Unsigned integer. )
The delay between publishing configuration changes
on members in seconds.
The default value is “0”.</p>
<p><strong>services</strong> ( String. Valid values are: “ALL”, “ATP” )
The service name to which configuration changes should be sent.
The default value is “ALL”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="query-fqdn-on-member">
<h3>query_fqdn_on_member</h3>
<p>Invokes dig command on a member for a specific FQDN.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>fqdn</strong> ( String. ). This parameter is mandatory.
The FQDN to query.</p>
<p><strong>member</strong> ( String. )
The host name of the member. If no value is passed then Grid master         will be treated as a member.
The default value is “None”.</p>
<p><strong>name_server</strong> ( String. )
The Name Server to query, either a name or IPv4/6 address.
The default value is “”.</p>
<p><strong>record_type</strong> ( String. Valid values are: “ANY”, “A”, “AAAA”, “CNAME”, “DNAME”, “MX”, “NAPTR”, “NS”, “PTR”, “SRV”, “TXT”, “AXFR”, “SVCB”, “HTTPS” )
The resource record type.
The default value is “ANY”.</p>
<p><strong>recursive_query</strong> ( Bool. )
Determines if this query is recursive or not.
The default value is “True”.</p>
<p><strong>source_ip</strong> ( String. )
This parameter sets the source IP address of the query.         If any member IP is passed as input for the source_ip field,         then the member field should also be passed         with the corresponding member hostname.
The default value is “None”.</p>
<p><strong>Output fields</strong></p>
<p><strong>dig_started</strong> ( Timestamp. )
The timestamp when the dig started.</p>
<p><strong>result</strong> ( String. Valid values are: “NOERROR”, “FORMERR”, “SERVFAIL”, “NXDOMAIN”, “NOTIMP”, “REFUSED”, “INTERNAL_ERROR” )
The dig request return code.</p>
<p><strong>result_text</strong> ( String. )
The dig result text, multi-lined text.</p>
<p><strong>source_address</strong> ( String. )
The source IP address of the query.         If the ‘source_ip’ field is not specified but the         ‘name_server’ field is specified, then the DNS query         is sent from an available interface on the member and         the value of the source_address’ field will be “any”.</p>
</section>
<section id="requestrestartservicestatus">
<h3>requestrestartservicestatus</h3>
<p>Use this function to request the Grid service status.
This function will refresh <a href="#legacy-link-">the restartservicestatus object</a>.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>service_option</strong> ( String. Valid values are: “ALL”, “DHCP”, “DNS” )
This field indicates the services for which you want to
request status.
The default value is “ALL”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="restartservices">
<h3>restartservices</h3>
<p>This function controls the Grid services.
Please note that fields ‘member_order’, ‘service_option’ and ‘sequential_delay’ are deprecated from NIOS-9.0.7 version onwards. Instead, use ‘mode’, ‘services’ and ‘restart_setting’ of the grid:dns or grid:dhcpproperties.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>groups</strong> ( String array. )
The list of the Service Restart Groups to restart.</p>
<p><strong>members</strong> ( String array. )
The list of the Grid Members to restart.</p>
<p><strong>mode</strong> ( String. Valid values are: “GROUPED”, “SEQUENTIAL”, “SIMULTANEOUS” )
The restart method in case of grid restart.
The default value is “None”.</p>
<p><strong>restart_option</strong> ( String. Valid values are: “FORCE_RESTART”, “RESTART_IF_NEEDED” )
This field controls whether services are restarted
unconditionally or when needed.
The default value is “RESTART_IF_NEEDED”.</p>
<p><strong>services</strong> ( String. Valid values are: “ALL”, “DNS”, “DHCP”, “DHCPV4”, “DHCPV6” )
The list of services the restart applicable to.
The default value is “ALL”.</p>
<p><strong>user_name</strong> ( String. )
Name of the user requesting the restart.
The default value is “None”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="skip-member-upgrade">
<h3>skip_member_upgrade</h3>
<p>This function allows the specified member to skip the
upgrade process.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The FQDN of the member that will skip the upgrade
process.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="start-discovery">
<h3>start_discovery</h3>
<p>Use this function to start the discovery on selected
objects.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>objects</strong> ( String array. ). This parameter is mandatory.
The list of refs to the relevant IPAM objects (Network,
Network Container, IP Address, Fixed Address, Host Record,
Range).</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="test-csp-api-connectivity">
<h3>test_csp_api_connectivity</h3>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>password</strong> ( String. )
The password for the CspApiConfig.</p>
<p><strong>username</strong> ( String. )
The user name for the CspApiConfig.</p>
<p><strong>Output fields</strong></p>
<p><strong>error_message</strong> ( String. )
The error message when the test connectivity failed.</p>
<p><strong>overall_status</strong> ( String. Valid values are: “FAILED”, “SUCCESS” )
The overall status for the connectivity test.</p>
</section>
<section id="test-syslog-backup-server-connection">
<h3>test_syslog_backup_server_connection</h3>
<p>This function can be used to test the connection to the
external backup syslog server.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>member</strong> ( String. )
The member for testing the connection.</p>
<p><strong>syslog_backup_server</strong> ( A/An <a href="/reference/structs/">External syslog backup server</a> struct. ). This parameter is mandatory.
The syslog backup server for testing the connection.</p>
<p><strong>Output fields</strong></p>
<p><strong>result</strong> ( String. Valid values are: “CANNOT_CONNECT”, “TEST_OK” )
The result of connection testing to the syslog server.</p>
</section>
<section id="test-syslog-connection">
<h3>test_syslog_connection</h3>
<p>Use this function to test a connection to the syslog server.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>syslog_server</strong> ( A/An <a href="/reference/structs/">Syslog server</a> struct. ). This parameter is mandatory.
The syslog server for testing the connection.</p>
<p><strong>Output fields</strong></p>
<p><strong>result</strong> ( String. Valid values are: “CANNOT_CONNECT”, “TEST_OK”, “CERTIFICATE_IS_NOT_VALID” )
The result of connection testing to the syslog server.</p>
</section>
<section id="upgrade">
<h3>upgrade</h3>
<p>This function provides control over the Grid upgrade.
The upgrade process normally is as follows:
1) Upload the upgrade file
using <a href="#legacy-link-#fileop-set-upgrade-file">the set_upgrade_file function call in object fileop</a>
2) call this function with ‘action’ set to ‘UPLOAD’,
this will prepare the uploaded file for deployment
3) call this function with ‘action’ set to
‘DISTRIBUTION_START’ which will start the Grid
distribution process.
4) call this function with ‘action’ set to ‘UPGRADE’
which will restart the appliances with the new NIOS
version.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “UPGRADE_PAUSE”, “UPGRADE_RESUME”, “DISTRIBUTION_PAUSE”, “DISTRIBUTION_RESUME”, “DISTRIBUTION_START”, “DISTRIBUTION_STOP”, “DOWNGRADE”, “REVERT”, “UPGRADE”, “UPGRADE_TEST_START”, “UPGRADE_TEST_STOP”, “UPLOAD” ). This parameter is mandatory.
Upgrade action.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upgrade-group-now">
<h3>upgrade_group_now</h3>
<p>This function is used to run the immediate upgrade of the specified
group.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>upgrade_group</strong> ( String. ). This parameter is mandatory.
The upgrade group name to start the upgrade.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="upload-keytab">
<h3>upload_keytab</h3>
<p>This function is used to upload the keytab file to
the server that is not assigning the keys.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>keys</strong> ( A/An <a href="#legacy-link-">kerberoskey</a> object array. )
The list of GSS-TSIG keys uploaded to the appliance.</p>
</section>
<section id="validatecertificates">
<h3>validatecertificates</h3>
<p>Validates idns certificates and all certificates
from /<WAPI_PASSWORD>/security/certs with openssl</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>complete_verification_result</strong> ( A/An <a href="/reference/structs/">Openssl verification result for one certificate</a> struct array. )
An array for storing certificates serials/filenames
and openssl messages.</p>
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
<tr class="row-even"><td><p>allow_recursive_deletion</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>audit_log_format</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>audit_to_syslog_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>automated_traffic_capture_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>consent_banner_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>csp_api_config</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>csp_grid_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>deny_mgm_snapshots</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>descendants_action</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_resolver_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dscp</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>email_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_federation</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_force_sync_join_token_to_gmc</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_gui_api_for_lan_vip</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_lom</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_member_redirect</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_recycle_bin</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_rir_swip</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>external_syslog_backup_servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>external_syslog_server_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>http_proxy_server_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>informational_banner_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>is_grid_visualization_visible</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>lom_users</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mgm_strict_delegate_mode</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>~</p></td>
</tr>
<tr class="row-odd"><td><p>nat_groups</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ntp_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>objects_changes_tracking_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>password_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>restart_banner_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>restart_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_hit_rate_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_hit_rate_max_query</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_hit_rate_min_query</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>scheduled_backup</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>secret</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>security_banner_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>security_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>service_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>snmp_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>support_bundle_download_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>syslog_facility</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>syslog_servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>syslog_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>threshold_traps</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-even"><td><p>token_usage_delay</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>traffic_capture_auth_dns_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>traffic_capture_chr_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>traffic_capture_qps_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>traffic_capture_rec_dns_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>traffic_capture_rec_queries_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>trap_notifications</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>updates_download_member_config</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>vpn_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
