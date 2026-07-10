---
layout: "layouts/object.njk"
title: "grid:dhcpproperties : Grid DHCP properties object."
objectName: "grid:dhcpproperties"
objectTitle: "Grid DHCP properties object"
description: "This object represents a subset of the Infoblox Grid DHCP properties."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.dhcpproperties.html"
permalink: "/reference/objects/grid-dhcpproperties/index.html"
---

## Purpose

This object represents a subset of the Infoblox Grid DHCP properties.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:dhcpproperties` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:dhcpproperties` | Not supported for this object. |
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
<button id="tabs-150-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-150-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-150-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-150-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-150-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-150-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-150-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-150-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-150-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-150-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:dhcpproperties?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-150-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-150-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:dhcpproperties"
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
<div id="tabs-150-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-150-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:dhcpproperties?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-150-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-150-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:dhcpproperties?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:dhcpproperties/<object-reference>",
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

<section id="grid-dhcpproperties-grid-dhcp-properties-object">

<p>This object represents a subset of the Infoblox Grid DHCP properties.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:dhcpproperties are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Grid DHCP properties object reference has the following
components:</p>
<ul>
<li><p>The name of the Infoblox Grid to which the DHCP properties apply.</p></li>
</ul>
<p>Example: grid:dhcpproperties/ZG5zLm5ldHdvcmtfdmlldyQxMTk:Infoblox</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Permissions</p></li>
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
<p>The basic version of the object contains the field(s): <strong>disable_all_nac_filters, grid</strong>.</p>
<section id="authority">
<h3>authority</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.authority">
authority</dt>
<dd></dd></dl>

<p>The Grid-level authority flag. This flag specifies whether a
DHCP server is authoritative for a domain.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="bootfile">
<h3>bootfile</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.bootfile">
bootfile</dt>
<dd></dd></dl>

<p>The name of a file that DHCP clients need to boot. Some DHCP
clients use BOOTP (bootstrap protocol) or include the boot file
name option in their DHCPREQUEST messages.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="bootserver">
<h3>bootserver</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.bootserver">
bootserver</dt>
<dd></dd></dl>

<p>The name of the server on which a boot file is stored.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="capture-hostname">
<h3>capture_hostname</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.capture_hostname">
capture_hostname</dt>
<dd></dd></dl>

<p>The Grid-level capture hostname flag. Set this flag to capture
the hostname and lease time when assigning a fixed address.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-domainname">
<h3>ddns_domainname</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ddns_domainname">
ddns_domainname</dt>
<dd></dd></dl>

<p>The member DDNS domain name value.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-generate-hostname">
<h3>ddns_generate_hostname</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ddns_generate_hostname">
ddns_generate_hostname</dt>
<dd></dd></dl>

<p>Determines if the ability of a DHCP server to generate a host name
and update DNS with this host name when it receives a DHCP REQUEST
message that does not include a host name is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-retry-interval">
<h3>ddns_retry_interval</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ddns_retry_interval">
ddns_retry_interval</dt>
<dd></dd></dl>

<p>Determines the retry interval when the DHCP server makes repeated
attempts to send DDNS updates to a DNS server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-server-always-updates">
<h3>ddns_server_always_updates</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ddns_server_always_updates">
ddns_server_always_updates</dt>
<dd></dd></dl>

<p>Determines that only the DHCP server is allowed to
update DNS, regardless of the requests from the DHCP clients.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-ttl">
<h3>ddns_ttl</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ddns_ttl">
ddns_ttl</dt>
<dd></dd></dl>

<p>The DDNS TTL (Dynamic DNS Time To Live) value specifies
the number of seconds an IP address for the name is cached.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-update-fixed-addresses">
<h3>ddns_update_fixed_addresses</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ddns_update_fixed_addresses">
ddns_update_fixed_addresses</dt>
<dd></dd></dl>

<p>Determines if the Grid DHCP server’s ability to update the A
and PTR records with a fixed address is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-use-option81">
<h3>ddns_use_option81</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ddns_use_option81">
ddns_use_option81</dt>
<dd></dd></dl>

<p>Determines if support for option 81 is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="deny-bootp">
<h3>deny_bootp</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.deny_bootp">
deny_bootp</dt>
<dd></dd></dl>

<p>Determines if deny BOOTP is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="disable-all-nac-filters">
<h3>disable_all_nac_filters</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.disable_all_nac_filters">
disable_all_nac_filters</dt>
<dd></dd></dl>

<p>If set to True, NAC filters will be disabled on the Infoblox
Grid.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The disable_all_nac_filters is part of the base object.</p>
</section>
<section id="dns-update-style">
<h3>dns_update_style</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.dns_update_style">
dns_update_style</dt>
<dd></dd></dl>

<p>The update style for dynamic DNS updates.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>INTERIM</p></li>
<li><p>STANDARD</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>INTERIM</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="email-list">
<h3>email_list</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.email_list">
email_list</dt>
<dd></dd></dl>

<p>The Grid-level email_list value. Specify an e-mail address
to which you want the Infoblox appliance to send e-mail
notifications when the DHCP address usage for the grid crosses
a threshold. You can create a list of several e-mail addresses.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-ddns">
<h3>enable_ddns</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.enable_ddns">
enable_ddns</dt>
<dd></dd></dl>

<p>Determines if the member DHCP server’s ability to send DDNS
updates is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-dhcp-thresholds">
<h3>enable_dhcp_thresholds</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.enable_dhcp_thresholds">
enable_dhcp_thresholds</dt>
<dd></dd></dl>

<p>Represents the watermarks above or below which address usage
in a network is unexpected and might warrant your attention.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-email-warnings">
<h3>enable_email_warnings</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.enable_email_warnings">
enable_email_warnings</dt>
<dd></dd></dl>

<p>Determines if e-mail warnings are enabled or disabled. When DHCP
threshold is enabled and DHCP address usage crosses a watermark
threshold, the appliance sends an e-mail notification to
an administrator.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-fingerprint">
<h3>enable_fingerprint</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.enable_fingerprint">
enable_fingerprint</dt>
<dd></dd></dl>

<p>Determines if the fingerprint feature is enabled or not.
If you enable this feature, the server will match a fingerprint for
incoming lease requests.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-gss-tsig">
<h3>enable_gss_tsig</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.enable_gss_tsig">
enable_gss_tsig</dt>
<dd></dd></dl>

<p>Determines whether all appliances are enabled to receive GSS-TSIG
authenticated updates from DHCP clients.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-hostname-rewrite">
<h3>enable_hostname_rewrite</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.enable_hostname_rewrite">
enable_hostname_rewrite</dt>
<dd></dd></dl>

<p>Determines if the Grid-level host name rewrite feature
is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-leasequery">
<h3>enable_leasequery</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.enable_leasequery">
enable_leasequery</dt>
<dd></dd></dl>

<p>Determines if lease query is allowed or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-roaming-hosts">
<h3>enable_roaming_hosts</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.enable_roaming_hosts">
enable_roaming_hosts</dt>
<dd></dd></dl>

<p>Determines if DHCP servers in a Grid support roaming hosts or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-snmp-warnings">
<h3>enable_snmp_warnings</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.enable_snmp_warnings">
enable_snmp_warnings</dt>
<dd></dd></dl>

<p>Determined if the SNMP warnings on Grid-level are enabled or not.
When DHCP threshold is enabled and DHCP address usage crosses a
watermark threshold, the appliance sends an SNMP trap to the trap
receiver that you defined you defined at the Grid member level.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="format-log-option-82">
<h3>format_log_option_82</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.format_log_option_82">
format_log_option_82</dt>
<dd></dd></dl>

<p>The format option for Option 82 logging.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>HEX</p></li>
<li><p>TEXT</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>HEX</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="grid">
<h3>grid</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.grid">
grid</dt>
<dd></dd></dl>

<p>Determines the Grid that serves DHCP. This specifies
a group of Infoblox appliances that are connected together to provide
a single point of device administration and service configuration in
a secure, highly available environment.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The grid is part of the base object.</p>
<p>The grid cannot be updated.</p>
<p>grid cannot be written.</p>
</section>
<section id="gss-tsig-keys">
<h3>gss_tsig_keys</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.gss_tsig_keys">
gss_tsig_keys</dt>
<dd></dd></dl>

<p>The list of GSS-TSIG keys for a Grid DHCP object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">kerberoskey</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="high-water-mark">
<h3>high_water_mark</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.high_water_mark">
high_water_mark</dt>
<dd></dd></dl>

<p>Determines the high watermark value of a Grid DHCP server.
If the percentage of allocated addresses exceeds this watermark,
the appliance makes a syslog entry and sends an e-mail notification
(if enabled). Specifies the percentage of allocated addresses.
The range is from 1 to 100.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>95</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="high-water-mark-reset">
<h3>high_water_mark_reset</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.high_water_mark_reset">
high_water_mark_reset</dt>
<dd></dd></dl>

<p>Determines the high watermark reset value of a member DHCP server.
If the percentage of allocated addresses drops below this value,
a corresponding SNMP trap is reset. Specifies the percentage of
allocated addresses. The range is from 1 to 100.
The high watermark reset value must be lower than the
high watermark value.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>85</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="hostname-rewrite-policy">
<h3>hostname_rewrite_policy</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.hostname_rewrite_policy">
hostname_rewrite_policy</dt>
<dd></dd></dl>

<p>The name of the default hostname rewrite policy, which is also
in the protocol_hostname_rewrite_policies array.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>Default</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ignore-dhcp-option-list-request">
<h3>ignore_dhcp_option_list_request</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ignore_dhcp_option_list_request">
ignore_dhcp_option_list_request</dt>
<dd></dd></dl>

<p>Determines if the ignore DHCP option list request flag of a
Grid DHCP is enabled or not. If this flag is set to true all
available DHCP options will be returned to the client.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ignore-id">
<h3>ignore_id</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ignore_id">
ignore_id</dt>
<dd></dd></dl>

<p>Indicates whether the appliance will ignore DHCP client IDs or
MAC addresses. Valid values are “NONE”, “CLIENT”, or “MACADDR”.
The default is “NONE”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CLIENT</p></li>
<li><p>MACADDR</p></li>
<li><p>NONE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ignore-mac-addresses">
<h3>ignore_mac_addresses</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ignore_mac_addresses">
ignore_mac_addresses</dt>
<dd></dd></dl>

<p>A list of MAC addresses the appliance will ignore.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="immediate-fa-configuration">
<h3>immediate_fa_configuration</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.immediate_fa_configuration">
immediate_fa_configuration</dt>
<dd></dd></dl>

<p>Determines if the fixed address configuration takes effect
immediately without DHCP service restart or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-capture-hostname">
<h3>ipv6_capture_hostname</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_capture_hostname">
ipv6_capture_hostname</dt>
<dd></dd></dl>

<p>Determines if the IPv6 host name and lease time is captured or not
while assigning a fixed address.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-ddns-domainname">
<h3>ipv6_ddns_domainname</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_ddns_domainname">
ipv6_ddns_domainname</dt>
<dd></dd></dl>

<p>The Grid-level DDNS domain name value.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-ddns-enable-option-fqdn">
<h3>ipv6_ddns_enable_option_fqdn</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_ddns_enable_option_fqdn">
ipv6_ddns_enable_option_fqdn</dt>
<dd></dd></dl>

<p>Controls whether the FQDN option sent by the client is
to be used, or if the server can automatically generate the FQDN.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-ddns-server-always-updates">
<h3>ipv6_ddns_server_always_updates</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_ddns_server_always_updates">
ipv6_ddns_server_always_updates</dt>
<dd></dd></dl>

<p>Determines if the server always updates DNS or updates
only if requested by the client.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-ddns-ttl">
<h3>ipv6_ddns_ttl</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_ddns_ttl">
ipv6_ddns_ttl</dt>
<dd></dd></dl>

<p>The Grid-level IPv6 DDNS TTL value.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-default-prefix">
<h3>ipv6_default_prefix</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_default_prefix">
ipv6_default_prefix</dt>
<dd></dd></dl>

<p>The Grid-level IPv6 default prefix.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-dns-update-style">
<h3>ipv6_dns_update_style</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_dns_update_style">
ipv6_dns_update_style</dt>
<dd></dd></dl>

<p>The update style for dynamic DHCPv6 DNS updates.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>INTERIM</p></li>
<li><p>STANDARD</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>INTERIM</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-domain-name">
<h3>ipv6_domain_name</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_domain_name">
ipv6_domain_name</dt>
<dd></dd></dl>

<p>The IPv6 domain name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-domain-name-servers">
<h3>ipv6_domain_name_servers</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_domain_name_servers">
ipv6_domain_name_servers</dt>
<dd></dd></dl>

<p>The comma separated list of domain name server addresses in
IPv6 address format.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-enable-ddns">
<h3>ipv6_enable_ddns</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_enable_ddns">
ipv6_enable_ddns</dt>
<dd></dd></dl>

<p>Determines if sending DDNS updates by the DHCPv6 server is
enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-enable-gss-tsig">
<h3>ipv6_enable_gss_tsig</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_enable_gss_tsig">
ipv6_enable_gss_tsig</dt>
<dd></dd></dl>

<p>Determines whether the all appliances are enabled to receive GSS-TSIG
authenticated updates from DHCPv6 clients.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-enable-lease-scavenging">
<h3>ipv6_enable_lease_scavenging</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_enable_lease_scavenging">
ipv6_enable_lease_scavenging</dt>
<dd></dd></dl>

<p>Indicates whether DHCPv6 lease scavenging is
enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-enable-retry-updates">
<h3>ipv6_enable_retry_updates</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_enable_retry_updates">
ipv6_enable_retry_updates</dt>
<dd></dd></dl>

<p>Determines if the DHCPv6 server retries failed dynamic DNS
updates or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-generate-hostname">
<h3>ipv6_generate_hostname</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_generate_hostname">
ipv6_generate_hostname</dt>
<dd></dd></dl>

<p>Determines if the server generates the hostname if it is not
sent by the client.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-gss-tsig-keys">
<h3>ipv6_gss_tsig_keys</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_gss_tsig_keys">
ipv6_gss_tsig_keys</dt>
<dd></dd></dl>

<p>The list of GSS-TSIG keys for a Grid DHCPv6 object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">kerberoskey</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-kdc-server">
<h3>ipv6_kdc_server</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_kdc_server">
ipv6_kdc_server</dt>
<dd></dd></dl>

<p>The IPv6 address or FQDN of the Kerberos server for DHCPv6
GSS-TSIG authentication.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-lease-scavenging-time">
<h3>ipv6_lease_scavenging_time</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_lease_scavenging_time">
ipv6_lease_scavenging_time</dt>
<dd></dd></dl>

<p>The Grid-level grace period (in seconds) to keep
an expired lease before it is deleted by the
scavenging process.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>604800</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-microsoft-code-page">
<h3>ipv6_microsoft_code_page</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_microsoft_code_page">
ipv6_microsoft_code_page</dt>
<dd></dd></dl>

<p>The Grid-level Microsoft client DHCP IPv6 code page value. This
value is the hostname translation code page for Microsoft DHCP
IPv6 clients.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>Arabic (1256)</p></li>
<li><p>Arabic (ISO-8859-6)</p></li>
<li><p>Baltic (1257)</p></li>
<li><p>Baltic (775)</p></li>
<li><p>Baltic (ISO-8859-4)</p></li>
<li><p>Central Europe (1250)</p></li>
<li><p>Cyrillic (1251)</p></li>
<li><p>Cyrillic (855)</p></li>
<li><p>Cyrillic (ISO-8859-5)</p></li>
<li><p>Greek (1253)</p></li>
<li><p>Greek (737)</p></li>
<li><p>Greek (ISO-8859-7)</p></li>
<li><p>Hebrew (1255)</p></li>
<li><p>Hebrew (862)</p></li>
<li><p>Hebrew (ISO-8859-8)</p></li>
<li><p>Japanese Shift-JIS (932)</p></li>
<li><p>Korean (949)</p></li>
<li><p>Latin 1 (ISO-8859-1)</p></li>
<li><p>Latin 2 (ISO-8859-2)</p></li>
<li><p>Latin 3 (ISO-8859-3)</p></li>
<li><p>Latin 9 (ISO-8859-15)</p></li>
<li><p>Latin I (1252)</p></li>
<li><p>Latin II (852)</p></li>
<li><p>Multilingual Latin I (850)</p></li>
<li><p>None</p></li>
<li><p>Russian (866)</p></li>
<li><p>Simplified Chinese GBK (936)</p></li>
<li><p>Thai (874)</p></li>
<li><p>Traditional Chinese Big5 (950)</p></li>
<li><p>Turkish (1254)</p></li>
<li><p>Turkish (857)</p></li>
<li><p>Turkish (ISO-8859-9)</p></li>
<li><p>US (437)</p></li>
<li><p>Vietnam (1258)</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>None</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-options">
<h3>ipv6_options</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_options">
ipv6_options</dt>
<dd></dd></dl>

<p>An array of <a href="/reference/structs/">DHCP option</a> structs
that lists the DHCPv6 options associated with the object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DHCP option</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-prefixes">
<h3>ipv6_prefixes</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_prefixes">
ipv6_prefixes</dt>
<dd></dd></dl>

<p>The Grid-level list of IPv6 prefixes.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-recycle-leases">
<h3>ipv6_recycle_leases</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_recycle_leases">
ipv6_recycle_leases</dt>
<dd></dd></dl>

<p>Determines if the IPv6 recycle leases feature is enabled or not.
If the feature is enabled, leases are kept in the Recycle Bin
until one week after expiration. When the feature is disabled,
the leases are irrecoverably deleted.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-remember-expired-client-association">
<h3>ipv6_remember_expired_client_association</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_remember_expired_client_association">
ipv6_remember_expired_client_association</dt>
<dd></dd></dl>

<p>Enable binding for expired DHCPv6 leases.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-retry-updates-interval">
<h3>ipv6_retry_updates_interval</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_retry_updates_interval">
ipv6_retry_updates_interval</dt>
<dd></dd></dl>

<p>Determines the retry interval when the member DHCPv6 server
makes repeated attempts to send DDNS updates to a DNS server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-txt-record-handling">
<h3>ipv6_txt_record_handling</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_txt_record_handling">
ipv6_txt_record_handling</dt>
<dd></dd></dl>

<p>The Grid-level TXT record handling value. This value specifies
how DHCPv6 should treat the TXT records when performing DNS updates.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>IGNORE_CONTENTS</p></li>
<li><p>ISC</p></li>
<li><p>ISC_TRANSITIONAL</p></li>
<li><p>MS</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>ISC</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-update-dns-on-lease-renewal">
<h3>ipv6_update_dns_on_lease_renewal</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ipv6_update_dns_on_lease_renewal">
ipv6_update_dns_on_lease_renewal</dt>
<dd></dd></dl>

<p>Controls whether the DHCPv6 server updates DNS when an IPv6 DHCP
lease is renewed.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="kdc-server">
<h3>kdc_server</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.kdc_server">
kdc_server</dt>
<dd></dd></dl>

<p>The IPv4 address or FQDN of the Kerberos server for DHCPv4
GSS-TSIG authentication.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lease-logging-member">
<h3>lease_logging_member</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.lease_logging_member">
lease_logging_member</dt>
<dd></dd></dl>

<p>The Grid member on which you want to store the DHCP lease history log.
Infoblox recommends that you dedicate a member other than the master
as a logging member. If possible, use this member solely for storing
the DHCP lease history log. If you do not select a member,
no logging can occur.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lease-per-client-settings">
<h3>lease_per_client_settings</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.lease_per_client_settings">
lease_per_client_settings</dt>
<dd></dd></dl>

<p>Defines how the appliance releases DHCP leases.
Valid values are “RELEASE_MACHING_ID”, “NEVER_RELEASE”,
or “ONE_LEASE_PER_CLIENT”.
The default is “RELEASE_MATCHING_ID”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>NEVER_RELEASE</p></li>
<li><p>ONE_LEASE_PER_CLIENT</p></li>
<li><p>RELEASE_MATCHING_ID</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>RELEASE_MATCHING_ID</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="lease-scavenge-time">
<h3>lease_scavenge_time</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.lease_scavenge_time">
lease_scavenge_time</dt>
<dd></dd></dl>

<p>Determines the lease scavenging time value. When this field is set,
the appliance permanently deletes the free and backup leases, that
remain in the database beyond a specified period of time.</p>
<p>To disable lease scavenging, set the parameter to -1.
The minimum positive value must be greater than 86400 seconds (1 day).</p>
<p><strong>Type</strong></p>
<p>Integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>-1</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="log-lease-events">
<h3>log_lease_events</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.log_lease_events">
log_lease_events</dt>
<dd></dd></dl>

<p>This value specifies whether the Grid DHCP members log lease events
is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="logic-filter-rules">
<h3>logic_filter_rules</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.logic_filter_rules">
logic_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the logic filters to be applied on the Infoblox
Grid.</p>
<p>This list corresponds to the match rules that are written to the dhcpd
configuration file.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Logic Filter rule</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="low-water-mark">
<h3>low_water_mark</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.low_water_mark">
low_water_mark</dt>
<dd></dd></dl>

<p>Determines the low watermark value. If the percent of allocated
addresses drops below this watermark, the appliance makes a syslog
entry and if enabled, sends an e-mail notification.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="low-water-mark-reset">
<h3>low_water_mark_reset</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.low_water_mark_reset">
low_water_mark_reset</dt>
<dd></dd></dl>

<p>Determines the low watermark reset value.If the percentage of
allocated addresses exceeds this value, a corresponding SNMP trap
is reset.</p>
<p>A number that specifies the percentage of allocated addresses.
The range is from 1 to 100. The low watermark reset value must be
higher than the low watermark value.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="microsoft-code-page">
<h3>microsoft_code_page</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.microsoft_code_page">
microsoft_code_page</dt>
<dd></dd></dl>

<p>The Microsoft client DHCP IPv4 code page value of a Grid.
This value is the hostname translation code page for
Microsoft DHCP IPv4 clients.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>Arabic (1256)</p></li>
<li><p>Arabic (ISO-8859-6)</p></li>
<li><p>Baltic (1257)</p></li>
<li><p>Baltic (775)</p></li>
<li><p>Baltic (ISO-8859-4)</p></li>
<li><p>Central Europe (1250)</p></li>
<li><p>Cyrillic (1251)</p></li>
<li><p>Cyrillic (855)</p></li>
<li><p>Cyrillic (ISO-8859-5)</p></li>
<li><p>Greek (1253)</p></li>
<li><p>Greek (737)</p></li>
<li><p>Greek (ISO-8859-7)</p></li>
<li><p>Hebrew (1255)</p></li>
<li><p>Hebrew (862)</p></li>
<li><p>Hebrew (ISO-8859-8)</p></li>
<li><p>Japanese Shift-JIS (932)</p></li>
<li><p>Korean (949)</p></li>
<li><p>Latin 1 (ISO-8859-1)</p></li>
<li><p>Latin 2 (ISO-8859-2)</p></li>
<li><p>Latin 3 (ISO-8859-3)</p></li>
<li><p>Latin 9 (ISO-8859-15)</p></li>
<li><p>Latin I (1252)</p></li>
<li><p>Latin II (852)</p></li>
<li><p>Multilingual Latin I (850)</p></li>
<li><p>None</p></li>
<li><p>Russian (866)</p></li>
<li><p>Simplified Chinese GBK (936)</p></li>
<li><p>Thai (874)</p></li>
<li><p>Traditional Chinese Big5 (950)</p></li>
<li><p>Turkish (1254)</p></li>
<li><p>Turkish (857)</p></li>
<li><p>Turkish (ISO-8859-9)</p></li>
<li><p>US (437)</p></li>
<li><p>Vietnam (1258)</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>None</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="nextserver">
<h3>nextserver</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.nextserver">
nextserver</dt>
<dd></dd></dl>

<p>The next server value of a DHCP server. This value is the IP address
or name of the boot file server on which the boot file is stored.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="option60-match-rules">
<h3>option60_match_rules</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.option60_match_rules">
option60_match_rules</dt>
<dd></dd></dl>

<p>The list of option 60 match rules.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Option 60 Match Rule</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="options">
<h3>options</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.options">
options</dt>
<dd></dd></dl>

<p>An array of <a href="/reference/structs/">DHCP option</a> structs
that lists the DHCP options associated with the object.
Note that WAPI does not return special options ‘routers’,
‘domain-name-servers’, ‘domain-name’ and ‘broadcast-address’
with empty values for this object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DHCP option</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>[ { &#39;name&#39;: &#39;dhcp-lease-time&#39;,
&#39;num&#39;: 51,
&#39;value&#39;: &#39;43200&#39;,
&#39;vendor_class&#39;: &#39;DHCP&#39;}]
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ping-count">
<h3>ping_count</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ping_count">
ping_count</dt>
<dd></dd></dl>

<p>Specifies the number of pings that the Infoblox appliance sends to an
IP address to verify that it is not in use.
Values are range is from 0 to 10, where 0 disables pings.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ping-timeout">
<h3>ping_timeout</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.ping_timeout">
ping_timeout</dt>
<dd></dd></dl>

<p>Indicates the number of milliseconds the appliance waits for a
response to its ping.</p>
<p>Valid values are 100, 500, 1000, 2000, 3000, 4000
and 5000 milliseconds.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="preferred-lifetime">
<h3>preferred_lifetime</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.preferred_lifetime">
preferred_lifetime</dt>
<dd></dd></dl>

<p>The preferred lifetime value.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>27000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="prefix-length-mode">
<h3>prefix_length_mode</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.prefix_length_mode">
prefix_length_mode</dt>
<dd></dd></dl>

<p>The Prefix length mode for DHCPv6.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>EXACT</p></li>
<li><p>IGNORE</p></li>
<li><p>MAXIMUM</p></li>
<li><p>MINIMUM</p></li>
<li><p>PREFER</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>EXACT</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="protocol-hostname-rewrite-policies">
<h3>protocol_hostname_rewrite_policies</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.protocol_hostname_rewrite_policies">
protocol_hostname_rewrite_policies</dt>
<dd></dd></dl>

<p>The list of hostname rewrite policies.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">hostnamerewritepolicy</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>[{‘name’: ‘Default’, ‘replacement_character’: ‘-’, ‘valid_characters’: ‘a-z0-9_’}]</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="pxe-lease-time">
<h3>pxe_lease_time</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.pxe_lease_time">
pxe_lease_time</dt>
<dd></dd></dl>

<p>Specifies the duration of time it takes a host to connect to a boot
server, such as a TFTP server, and download the file it needs to boot.</p>
<p>A <a href="/reference/glossary/">32-bit unsigned integer</a> that represents the duration, in seconds, for which
the update is cached. Zero indicates that the update is not cached.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>43200</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="recycle-leases">
<h3>recycle_leases</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.recycle_leases">
recycle_leases</dt>
<dd></dd></dl>

<p>Determines if the recycle leases feature is enabled or not.
If you enabled this feature, and then delete a DHCP range, the
appliance stores active leases from this range up to one week after
the leases expires.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="restart-setting">
<h3>restart_setting</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.restart_setting">
restart_setting</dt>
<dd></dd></dl>

<p>The restart setting.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Restart Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;delay&#39;: 10, &#39;restart_offline&#39;: True, &#39;timeout&#39;: 60}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="retry-ddns-updates">
<h3>retry_ddns_updates</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.retry_ddns_updates">
retry_ddns_updates</dt>
<dd></dd></dl>

<p>Indicates whether the DHCP server makes repeated attempts to send
DDNS updates to a DNS server.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="syslog-facility">
<h3>syslog_facility</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.syslog_facility">
syslog_facility</dt>
<dd></dd></dl>

<p>The syslog facility is the location on the syslog server to which you
want to sort the syslog messages.</p>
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
<section id="txt-record-handling">
<h3>txt_record_handling</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.txt_record_handling">
txt_record_handling</dt>
<dd></dd></dl>

<p>The Grid-level TXT record handling value. This value specifies how
DHCP should treat the TXT records when performing DNS updates.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>IGNORE_CONTENTS</p></li>
<li><p>ISC</p></li>
<li><p>ISC_TRANSITIONAL</p></li>
<li><p>MS</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>ISC</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="update-dns-on-lease-renewal">
<h3>update_dns_on_lease_renewal</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.update_dns_on_lease_renewal">
update_dns_on_lease_renewal</dt>
<dd></dd></dl>

<p>Controls whether the DHCP server updates DNS when a DHCP lease
is renewed.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="valid-lifetime">
<h3>valid_lifetime</h3>
<dl class="wapi attribute">
<dt id="grid:dhcpproperties.valid_lifetime">
valid_lifetime</dt>
<dd></dd></dl>

<p>The valid lifetime for the Grid members.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>43200</em>.</p>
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
<tr class="row-even"><td><p>authority</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bootfile</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>bootserver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>capture_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_retry_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_server_always_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_update_fixed_addresses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_use_option81</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>deny_bootp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disable_all_nac_filters</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_update_style</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>email_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dhcp_thresholds</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_email_warnings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_fingerprint</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_hostname_rewrite</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_leasequery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_roaming_hosts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_snmp_warnings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>format_log_option_82</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>grid</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>gss_tsig_keys</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>high_water_mark</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>high_water_mark_reset</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>hostname_rewrite_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ignore_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ignore_mac_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>immediate_fa_configuration</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_capture_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_ddns_enable_option_fqdn</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_ddns_server_always_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_ddns_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_default_prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_dns_update_style</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_domain_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_domain_name_servers</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_enable_lease_scavenging</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_enable_retry_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_gss_tsig_keys</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_kdc_server</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_lease_scavenging_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_microsoft_code_page</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_prefixes</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_remember_expired_client_association</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_retry_updates_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_txt_record_handling</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>kdc_server</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lease_logging_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>lease_per_client_settings</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lease_scavenge_time</p></td>
<td><p>Integer</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>log_lease_events</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>logic_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>low_water_mark</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>low_water_mark_reset</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>microsoft_code_page</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nextserver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>option60_match_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ping_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ping_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>preferred_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>prefix_length_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>protocol_hostname_rewrite_policies</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>pxe_lease_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>restart_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>retry_ddns_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>syslog_facility</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>txt_record_handling</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>valid_lifetime</p></td>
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
