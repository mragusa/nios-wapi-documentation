---
layout: "layouts/object.njk"
title: "member:dhcpproperties : Member DHCP properties object."
objectName: "member:dhcpproperties"
objectTitle: "Member DHCP properties object"
description: "This object represents a subset of the Infoblox Member DHCP properties."
sourcePath: "current/10.113.21.71/wapidoc/objects/member.dhcpproperties.html"
permalink: "/reference/objects/member-dhcpproperties/index.html"
---

## Purpose

This object represents a subset of the Infoblox Member DHCP properties.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/member:dhcpproperties` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/member:dhcpproperties` | Not supported for this object. |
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
<button id="tabs-212-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-212-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-212-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-212-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-212-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-212-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-212-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-212-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-212-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-212-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member:dhcpproperties?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-212-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-212-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/member:dhcpproperties"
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
<div id="tabs-212-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-212-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member:dhcpproperties?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-212-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-212-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/member:dhcpproperties?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "member:dhcpproperties/<object-reference>",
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

<section id="member-dhcpproperties-member-dhcp-properties-object">

<p>This object represents a subset of the Infoblox Member DHCP properties.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to member:dhcpproperties are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Member DHCP properties object reference has the following
components:</p>
<ul>
<li><p>The host name of the Grid Member to which the DHCP properties apply.</p></li>
</ul>
<p>Example: member:dhcpproperties/ZG5zLm5ldHdvcmtfdmlldyQxMTk:member.com</p>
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
<p>The basic version of the object contains the field(s): <strong>host_name, ipv4addr, ipv6addr</strong>.</p>
<section id="auth-server-group">
<h3>auth_server_group</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.auth_server_group">
auth_server_group</dt>
<dd></dd></dl>

<p>The Authentication Server Group object associated with
this member.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="authn-captive-portal">
<h3>authn_captive_portal</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.authn_captive_portal">
authn_captive_portal</dt>
<dd></dd></dl>

<p>The captive portal responsible for authenticating this DHCP
member.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="authn-captive-portal-authenticated-filter">
<h3>authn_captive_portal_authenticated_filter</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.authn_captive_portal_authenticated_filter">
authn_captive_portal_authenticated_filter</dt>
<dd></dd></dl>

<p>The MAC filter representing the authenticated range.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="authn-captive-portal-enabled">
<h3>authn_captive_portal_enabled</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.authn_captive_portal_enabled">
authn_captive_portal_enabled</dt>
<dd></dd></dl>

<p>The flag that controls if this DHCP member is enabled
for captive portal authentication.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="authn-captive-portal-guest-filter">
<h3>authn_captive_portal_guest_filter</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.authn_captive_portal_guest_filter">
authn_captive_portal_guest_filter</dt>
<dd></dd></dl>

<p>The MAC filter representing the guest range.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="authn-server-group-enabled">
<h3>authn_server_group_enabled</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.authn_server_group_enabled">
authn_server_group_enabled</dt>
<dd></dd></dl>

<p>The flag that controls if this DHCP member can send
authentication requests to an authentication
server group.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="authority">
<h3>authority</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.authority">
authority</dt>
<dd></dd></dl>

<p>The authority flag of a Grid member. This flag specifies if a
DHCP server is authoritative for a domain.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>authority is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-authority">use_authority</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="bootfile">
<h3>bootfile</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.bootfile">
bootfile</dt>
<dd></dd></dl>

<p>The name of a file that DHCP clients need to boot.
This setting overrides the Grid level setting.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>bootfile is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-bootfile">use_bootfile</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="bootserver">
<h3>bootserver</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.bootserver">
bootserver</dt>
<dd></dd></dl>

<p>The name of the server on which a boot file is stored.
This setting overrides the Grid level setting.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>bootserver is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-bootserver">use_bootserver</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-domainname">
<h3>ddns_domainname</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ddns_domainname">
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
<p><strong>Notes</strong></p>
<p>ddns_domainname is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ddns-domainname">use_ddns_domainname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-generate-hostname">
<h3>ddns_generate_hostname</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ddns_generate_hostname">
ddns_generate_hostname</dt>
<dd></dd></dl>

<p>Determines the ability of a member
DHCP server to generate a host name and update DNS with
this host name when it receives a DHCP REQUEST message
that does not include a host name.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_generate_hostname is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ddns-generate-hostname">use_ddns_generate_hostname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-retry-interval">
<h3>ddns_retry_interval</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ddns_retry_interval">
ddns_retry_interval</dt>
<dd></dd></dl>

<p>Determines the retry interval when the member DHCP server makes
repeated attempts to send DDNS updates to a DNS server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_retry_interval is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-retry-ddns-updates">use_retry_ddns_updates</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-server-always-updates">
<h3>ddns_server_always_updates</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ddns_server_always_updates">
ddns_server_always_updates</dt>
<dd></dd></dl>

<p>Determines that only the DHCP server is allowed to
update DNS, regardless of the requests from the DHCP clients.
This setting overrides the Grid level setting.</p>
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
<dt id="member:dhcpproperties.ddns_ttl">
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
<p><strong>Notes</strong></p>
<p>ddns_ttl is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ddns-ttl">use_ddns_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-update-fixed-addresses">
<h3>ddns_update_fixed_addresses</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ddns_update_fixed_addresses">
ddns_update_fixed_addresses</dt>
<dd></dd></dl>

<p>Determines if the member DHCP server’s ability to update the
A and PTR records with a fixed address is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_update_fixed_addresses is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ddns-update-fixed-addresses">use_ddns_update_fixed_addresses</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-use-option81">
<h3>ddns_use_option81</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ddns_use_option81">
ddns_use_option81</dt>
<dd></dd></dl>

<p>Determines if support for option 81 is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_use_option81 is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ddns-use-option81">use_ddns_use_option81</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-zone-primaries">
<h3>ddns_zone_primaries</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ddns_zone_primaries">
ddns_zone_primaries</dt>
<dd></dd></dl>

<p>An ordered list of zone primaries that will
receive DDNS updates.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Ddns Zone Primary</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="deny-bootp">
<h3>deny_bootp</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.deny_bootp">
deny_bootp</dt>
<dd></dd></dl>

<p>Determines if a BOOTP server denies BOOTP request or not.
This setting overrides the Grid level setting.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>deny_bootp is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-deny-bootp">use_deny_bootp</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dhcp-utilization">
<h3>dhcp_utilization</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.dhcp_utilization">
dhcp_utilization</dt>
<dd></dd></dl>

<p>The percentage of the total DHCP utilization of DHCP objects belonging
to the Grid Member multiplied by 1000. This is the percentage of the
total number of available IP addresses from all the DHCP objects
belonging to the Grid Member versus the total number of all IP
addresses in all of the DHCP objects on the Grid Member.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dhcp_utilization cannot be updated.</p>
<p>dhcp_utilization cannot be written.</p>
</section>
<section id="dhcp-utilization-status">
<h3>dhcp_utilization_status</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.dhcp_utilization_status">
dhcp_utilization_status</dt>
<dd></dd></dl>

<p>A string describing the utilization level of
DHCP objects that belong to the Grid Member.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FULL</p></li>
<li><p>HIGH</p></li>
<li><p>LOW</p></li>
<li><p>NORMAL</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dhcp_utilization_status cannot be updated.</p>
<p>dhcp_utilization_status cannot be written.</p>
</section>
<section id="dns-update-style">
<h3>dns_update_style</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.dns_update_style">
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
<p>The default value is <em>The default value is determined bythe Grid DHCP properties</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dns_update_style is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-dns-update-style">use_dns_update_style</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dynamic-hosts">
<h3>dynamic_hosts</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.dynamic_hosts">
dynamic_hosts</dt>
<dd></dd></dl>

<p>The total number of DHCP leases issued for the DHCP objects on the
Grid Member.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dynamic_hosts cannot be updated.</p>
<p>dynamic_hosts cannot be written.</p>
</section>
<section id="email-list">
<h3>email_list</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.email_list">
email_list</dt>
<dd></dd></dl>

<p>The email_list value of a member DHCP server.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>email_list is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-email-list">use_email_list</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-ddns">
<h3>enable_ddns</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.enable_ddns">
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
<p><strong>Notes</strong></p>
<p>enable_ddns is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-enable-ddns">use_enable_ddns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-dhcp">
<h3>enable_dhcp</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.enable_dhcp">
enable_dhcp</dt>
<dd></dd></dl>

<p>Determines if the DHCP service of a member is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-dhcp-on-ipv6-lan2">
<h3>enable_dhcp_on_ipv6_lan2</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.enable_dhcp_on_ipv6_lan2">
enable_dhcp_on_ipv6_lan2</dt>
<dd></dd></dl>

<p>Determines if the DHCP service
on the IPv6 LAN2 interface is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-dhcp-on-lan2">
<h3>enable_dhcp_on_lan2</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.enable_dhcp_on_lan2">
enable_dhcp_on_lan2</dt>
<dd></dd></dl>

<p>Determines if the DHCP service
on the LAN2 interface is enabled or not.</p>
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
<dt id="member:dhcpproperties.enable_dhcp_thresholds">
enable_dhcp_thresholds</dt>
<dd></dd></dl>

<p>Represents the watermarks above or below which address usage
in a network is unexpected and might warrant your attention.
This setting overrides the Grid level setting.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_dhcp_thresholds is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-dhcpv6-service">
<h3>enable_dhcpv6_service</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.enable_dhcpv6_service">
enable_dhcpv6_service</dt>
<dd></dd></dl>

<p>Determines if DHCPv6 service for the member is enabled or not.</p>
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
<dt id="member:dhcpproperties.enable_email_warnings">
enable_email_warnings</dt>
<dd></dd></dl>

<p>Determines if e-mail warnings are enabled or disabled.
When DHCP threshold is enabled and DHCP address usage crosses
a watermark threshold, the appliance sends an
e-mail notification to an administrator.</p>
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
<dt id="member:dhcpproperties.enable_fingerprint">
enable_fingerprint</dt>
<dd></dd></dl>

<p>Determines if fingerprint feature is enabled on this
member. If you enable this feature, the server will match a
fingerprint for incoming lease requests.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_fingerprint is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-enable-fingerprint">use_enable_fingerprint</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-gss-tsig">
<h3>enable_gss_tsig</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.enable_gss_tsig">
enable_gss_tsig</dt>
<dd></dd></dl>

<p>Determines whether the appliance is enabled to receive GSS-TSIG
authenticated updates from DHCP clients.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_gss_tsig is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-enable-gss-tsig">use_enable_gss_tsig</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-hostname-rewrite">
<h3>enable_hostname_rewrite</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.enable_hostname_rewrite">
enable_hostname_rewrite</dt>
<dd></dd></dl>

<p>Determines if the Grid member’s host name rewrite feature
is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_hostname_rewrite is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-enable-hostname-rewrite">use_enable_hostname_rewrite</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-leasequery">
<h3>enable_leasequery</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.enable_leasequery">
enable_leasequery</dt>
<dd></dd></dl>

<p>Determines if lease query is allowed or not. This setting overrides
the Grid-level setting.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_leasequery is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-enable-leasequery">use_enable_leasequery</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-snmp-warnings">
<h3>enable_snmp_warnings</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.enable_snmp_warnings">
enable_snmp_warnings</dt>
<dd></dd></dl>

<p>Determines if SNMP warnings are enabled or disabled
on this DHCP member. When DHCP threshold is enabled
and DHCP address usage crosses a watermark threshold,
the appliance sends an SNMP trap to the trap receiver
that was defined for the Grid member level.</p>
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
<dt id="member:dhcpproperties.extattrs">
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
<section id="gss-tsig-keys">
<h3>gss_tsig_keys</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.gss_tsig_keys">
gss_tsig_keys</dt>
<dd></dd></dl>

<p>The list of GSS-TSIG keys for a member DHCP object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">kerberoskey</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>gss_tsig_keys is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-gss-tsig-keys">use_gss_tsig_keys</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="high-water-mark">
<h3>high_water_mark</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.high_water_mark">
high_water_mark</dt>
<dd></dd></dl>

<p>Determines the high watermark value of a member DHCP server.
If the percentage of allocated addresses exceeds this
watermark, the appliance makes a syslog entry and sends an
e-mail notification (if enabled).</p>
<p>Specifies the percentage of allocated addresses.
The range is from 1 to 100.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>95</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>high_water_mark is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="high-water-mark-reset">
<h3>high_water_mark_reset</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.high_water_mark_reset">
high_water_mark_reset</dt>
<dd></dd></dl>

<p>Determines the high watermark reset value of a member
DHCP server. If the percentage of allocated addresses drops
below this value, a corresponding SNMP trap is reset.</p>
<p>Specifies the percentage of allocated addresses. The range
is from 1 to 100. The high watermark reset value must be
lower than the high watermark value.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>85</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>high_water_mark_reset is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="host-name">
<h3>host_name</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.host_name">
host_name</dt>
<dd></dd></dl>

<p>Host name of the Grid member.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The host_name is part of the base object.</p>
<p>The host_name cannot be updated.</p>
<p>host_name cannot be written.</p>
</section>
<section id="hostname-rewrite-policy">
<h3>hostname_rewrite_policy</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.hostname_rewrite_policy">
hostname_rewrite_policy</dt>
<dd></dd></dl>

<p>The hostname rewrite policy that is in the
protocol hostname rewrite policies array of the Grid DHCP
object. This attribute is mandatory if enable_hostname_rewrite
is “true”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>hostname_rewrite_policy is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-enable-hostname-rewrite">use_enable_hostname_rewrite</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ignore-dhcp-option-list-request">
<h3>ignore_dhcp_option_list_request</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ignore_dhcp_option_list_request">
ignore_dhcp_option_list_request</dt>
<dd></dd></dl>

<p>Determines if the ignore DHCP option list
request flag of a Grid member DHCP is enabled or not.
If this flag is set to true all available DHCP options will
be returned to the client.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ignore_dhcp_option_list_request is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ignore-dhcp-option-list-request">use_ignore_dhcp_option_list_request</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ignore-id">
<h3>ignore_id</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ignore_id">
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
<p><strong>Notes</strong></p>
<p>ignore_id is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ignore-id">use_ignore_id</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ignore-mac-addresses">
<h3>ignore_mac_addresses</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ignore_mac_addresses">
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
<dt id="member:dhcpproperties.immediate_fa_configuration">
immediate_fa_configuration</dt>
<dd></dd></dl>

<p>Determines if the Immediate Fixed address
configuration apply feature for the DHCP member
is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>immediate_fa_configuration is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-immediate-fa-configuration">use_immediate_fa_configuration</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv4addr">
<h3>ipv4addr</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv4addr">
ipv4addr</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> of the Grid member.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The ipv4addr is part of the base object.</p>
<p>The ipv4addr cannot be updated.</p>
<p>ipv4addr cannot be written.</p>
</section>
<section id="ipv6-ddns-domainname">
<h3>ipv6_ddns_domainname</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_ddns_domainname">
ipv6_ddns_domainname</dt>
<dd></dd></dl>

<p>The member DDNS IPv6 domain name value.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_ddns_domainname is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-ddns-domainname">use_ipv6_ddns_domainname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-ddns-enable-option-fqdn">
<h3>ipv6_ddns_enable_option_fqdn</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_ddns_enable_option_fqdn">
ipv6_ddns_enable_option_fqdn</dt>
<dd></dd></dl>

<p>Controls whether the FQDN option sent
by the DHCPv6 client is to be used, or if the server can
automatically generate the FQDN.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_ddns_enable_option_fqdn is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-ddns-enable-option-fqdn">use_ipv6_ddns_enable_option_fqdn</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-ddns-hostname">
<h3>ipv6_ddns_hostname</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_ddns_hostname">
ipv6_ddns_hostname</dt>
<dd></dd></dl>

<p>The member IPv6 DDNS hostname value.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_ddns_hostname is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-ddns-hostname">use_ipv6_ddns_hostname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-ddns-server-always-updates">
<h3>ipv6_ddns_server_always_updates</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_ddns_server_always_updates">
ipv6_ddns_server_always_updates</dt>
<dd></dd></dl>

<p>Determines if the server always updates DNS or
updates only if requested by the client.</p>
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
<dt id="member:dhcpproperties.ipv6_ddns_ttl">
ipv6_ddns_ttl</dt>
<dd></dd></dl>

<p>The member IPv6 DDNS TTL value.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_ddns_ttl is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-ddns-ttl">use_ipv6_ddns_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-dns-update-style">
<h3>ipv6_dns_update_style</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_dns_update_style">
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
<p>The default value is <em>The default value is determined bythe Grid DHCP properties</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_dns_update_style is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-dns-update-style">use_ipv6_dns_update_style</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-domain-name">
<h3>ipv6_domain_name</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_domain_name">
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
<p><strong>Notes</strong></p>
<p>ipv6_domain_name is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-domain-name">use_ipv6_domain_name</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-domain-name-servers">
<h3>ipv6_domain_name_servers</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_domain_name_servers">
ipv6_domain_name_servers</dt>
<dd></dd></dl>

<p>The comma separated list of domain name server
addresses in IPv6 address format.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_domain_name_servers is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-domain-name-servers">use_ipv6_domain_name_servers</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-enable-ddns">
<h3>ipv6_enable_ddns</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_enable_ddns">
ipv6_enable_ddns</dt>
<dd></dd></dl>

<p>Determines if sending DDNS updates by the member DHCPv6 server
is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_enable_ddns is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-enable-ddns">use_ipv6_enable_ddns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-enable-gss-tsig">
<h3>ipv6_enable_gss_tsig</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_enable_gss_tsig">
ipv6_enable_gss_tsig</dt>
<dd></dd></dl>

<p>Determines whether the appliance is enabled to receive GSS-TSIG
authenticated updates from DHCPv6 clients.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_enable_gss_tsig is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-enable-gss-tsig">use_ipv6_enable_gss_tsig</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-enable-lease-scavenging">
<h3>ipv6_enable_lease_scavenging</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_enable_lease_scavenging">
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
<p><strong>Notes</strong></p>
<p>ipv6_enable_lease_scavenging is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-lease-scavenging">use_ipv6_lease_scavenging</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-enable-retry-updates">
<h3>ipv6_enable_retry_updates</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_enable_retry_updates">
ipv6_enable_retry_updates</dt>
<dd></dd></dl>

<p>Determines if the DHCPv6 server retries
failed dynamic DNS updates or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_enable_retry_updates is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-enable-retry-updates">use_ipv6_enable_retry_updates</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-generate-hostname">
<h3>ipv6_generate_hostname</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_generate_hostname">
ipv6_generate_hostname</dt>
<dd></dd></dl>

<p>Determines if the server generates the hostname if
it is not sent by the client.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_generate_hostname is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-generate-hostname">use_ipv6_generate_hostname</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-gss-tsig-keys">
<h3>ipv6_gss_tsig_keys</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_gss_tsig_keys">
ipv6_gss_tsig_keys</dt>
<dd></dd></dl>

<p>The list of GSS-TSIG keys for a member DHCPv6 object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">kerberoskey</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_gss_tsig_keys is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-gss-tsig-keys">use_ipv6_gss_tsig_keys</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-kdc-server">
<h3>ipv6_kdc_server</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_kdc_server">
ipv6_kdc_server</dt>
<dd></dd></dl>

<p>Determines the IPv6 address or
FQDN of the Kerberos server for DHCPv6 GSS-TSIG
authentication. This setting overrides the Grid level setting.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_kdc_server is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-enable-gss-tsig">use_ipv6_enable_gss_tsig</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-lease-scavenging-time">
<h3>ipv6_lease_scavenging_time</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_lease_scavenging_time">
ipv6_lease_scavenging_time</dt>
<dd></dd></dl>

<p>The member-level grace period (in seconds) to keep
an expired lease before it is deleted by the
scavenging process.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>604800</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_lease_scavenging_time is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-lease-scavenging">use_ipv6_lease_scavenging</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-microsoft-code-page">
<h3>ipv6_microsoft_code_page</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_microsoft_code_page">
ipv6_microsoft_code_page</dt>
<dd></dd></dl>

<p>The Microsoft client DHCP IPv6 code page value of a
Grid member. This value is the hostname translation code page
for Microsoft DHCP IPv6 clients and overrides the Grid level
Microsoft DHCP IPv6 client code page.</p>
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
<p><strong>Notes</strong></p>
<p>ipv6_microsoft_code_page is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-microsoft-code-page">use_ipv6_microsoft_code_page</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-options">
<h3>ipv6_options</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_options">
ipv6_options</dt>
<dd></dd></dl>

<p>An array of <a href="/reference/structs/">DHCP option</a> structs
that lists the DHCPv6 options associated with the object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DHCP option</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_options is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-options">use_ipv6_options</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-recycle-leases">
<h3>ipv6_recycle_leases</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_recycle_leases">
ipv6_recycle_leases</dt>
<dd></dd></dl>

<p>Determines if the IPv6 recycle leases feature is enabled
or not. If the feature is enabled, leases are kept in the
Recycle Bin until one week after lease expiration. When the
feature is disabled, the leases are irrecoverably deleted.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_recycle_leases is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-recycle-leases">use_ipv6_recycle_leases</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-remember-expired-client-association">
<h3>ipv6_remember_expired_client_association</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_remember_expired_client_association">
ipv6_remember_expired_client_association</dt>
<dd></dd></dl>

<p>Enable binding for expired DHCPv6 leases.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_remember_expired_client_association is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-lease-scavenging">use_ipv6_lease_scavenging</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-retry-updates-interval">
<h3>ipv6_retry_updates_interval</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_retry_updates_interval">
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
<p><strong>Notes</strong></p>
<p>ipv6_retry_updates_interval is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-enable-retry-updates">use_ipv6_enable_retry_updates</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6-server-duid">
<h3>ipv6_server_duid</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_server_duid">
ipv6_server_duid</dt>
<dd></dd></dl>

<p>The server DHCPv6 unique identifier (DUID) for the Grid member.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6-update-dns-on-lease-renewal">
<h3>ipv6_update_dns_on_lease_renewal</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6_update_dns_on_lease_renewal">
ipv6_update_dns_on_lease_renewal</dt>
<dd></dd></dl>

<p>Controls whether the DHCPv6 server updates DNS when an
IPv6 DHCP lease is renewed.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ipv6_update_dns_on_lease_renewal is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ipv6-update-dns-on-lease-renewal">use_ipv6_update_dns_on_lease_renewal</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ipv6addr">
<h3>ipv6addr</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ipv6addr">
ipv6addr</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv6 Address</a> of the Grid member.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The ipv6addr is part of the base object.</p>
<p>The ipv6addr cannot be updated.</p>
<p>ipv6addr cannot be written.</p>
</section>
<section id="kdc-server">
<h3>kdc_server</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.kdc_server">
kdc_server</dt>
<dd></dd></dl>

<p>The IPv4 address or FQDN of the Kerberos server for DHCPv4
GSS-TSIG authentication.
This setting overrides the Grid level setting.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>kdc_server is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-enable-gss-tsig">use_enable_gss_tsig</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="lease-per-client-settings">
<h3>lease_per_client_settings</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.lease_per_client_settings">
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
<p><strong>Notes</strong></p>
<p>lease_per_client_settings is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-lease-per-client-settings">use_lease_per_client_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="lease-scavenge-time">
<h3>lease_scavenge_time</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.lease_scavenge_time">
lease_scavenge_time</dt>
<dd></dd></dl>

<p>Determines the lease scavenging time value. When this field is
set, the appliance permanently deletes the free and backup
leases that remain in the database beyond a specified
period of time.</p>
<p>To disable lease scavenging, set the parameter to -1.
The minimum positive value
must be greater than 86400 seconds (1 day).</p>
<p><strong>Type</strong></p>
<p>Integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>-1</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>lease_scavenge_time is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-lease-scavenge-time">use_lease_scavenge_time</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="log-lease-events">
<h3>log_lease_events</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.log_lease_events">
log_lease_events</dt>
<dd></dd></dl>

<p>This value specifies whether the grid member logs
lease events. This setting overrides the Grid level setting.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>log_lease_events is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-log-lease-events">use_log_lease_events</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="logic-filter-rules">
<h3>logic_filter_rules</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.logic_filter_rules">
logic_filter_rules</dt>
<dd></dd></dl>

<p>This field contains the logic filters to be applied on the Grid member.</p>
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
<p><strong>Notes</strong></p>
<p>logic_filter_rules is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="low-water-mark">
<h3>low_water_mark</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.low_water_mark">
low_water_mark</dt>
<dd></dd></dl>

<p>Determines the low watermark value. If the percent of
allocated addresses drops below this watermark, the appliance
makes a syslog entry and sends an e-mail notification
(if enabled).</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>low_water_mark is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="low-water-mark-reset">
<h3>low_water_mark_reset</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.low_water_mark_reset">
low_water_mark_reset</dt>
<dd></dd></dl>

<p>Determines the low watermark reset value.
If the percentage of allocated addresses exceeds this value,
a corresponding SNMP trap is reset.</p>
<p>A number that specifies the percentage of allocated
addresses. The range is from 1 to 100. The low watermark
reset value must be higher than the low watermark value.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>low_water_mark_reset is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-enable-dhcp-thresholds">use_enable_dhcp_thresholds</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="microsoft-code-page">
<h3>microsoft_code_page</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.microsoft_code_page">
microsoft_code_page</dt>
<dd></dd></dl>

<p>The Microsoft client DHCP IPv4 code page value of a
grid member. This value is the hostname translation
code page for Microsoft DHCP IPv4 clients and overrides
the Grid level Microsoft DHCP IPv4 client code page.</p>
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
<p><strong>Notes</strong></p>
<p>microsoft_code_page is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-microsoft-code-page">use_microsoft_code_page</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="nextserver">
<h3>nextserver</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.nextserver">
nextserver</dt>
<dd></dd></dl>

<p>The next server value of a member DHCP server. This value
is the IP address or name of the boot file server on which
the boot file is stored.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>nextserver is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-nextserver">use_nextserver</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="option60-match-rules">
<h3>option60_match_rules</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.option60_match_rules">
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
<dt id="member:dhcpproperties.options">
options</dt>
<dd></dd></dl>

<p>An array of <a href="/reference/structs/">DHCP option</a> structs
that lists the DHCP options associated with the object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DHCP option</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>[ { &#39;name&#39;: &#39;dhcp-lease-time&#39;,
&#39;num&#39;: 51,
&#39;use_option&#39;: False,
&#39;value&#39;: &#39;43200&#39;,
&#39;vendor_class&#39;: &#39;DHCP&#39;}]
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>options is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-options">use_options</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ping-count">
<h3>ping_count</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ping_count">
ping_count</dt>
<dd></dd></dl>

<p>Specifies the number of pings that the Infoblox appliance
sends to an IP address to verify that it is not in use.
Values are from 0 to 10, where 0 disables pings.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ping_count is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ping-count">use_ping_count</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ping-timeout">
<h3>ping_timeout</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.ping_timeout">
ping_timeout</dt>
<dd></dd></dl>

<p>Indicates the number of milliseconds the appliance waits
for a response to its ping.</p>
<p>Valid values are 100, 500, 1000, 2000, 3000, 4000
and 5000 milliseconds.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ping_timeout is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-ping-timeout">use_ping_timeout</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="preferred-lifetime">
<h3>preferred_lifetime</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.preferred_lifetime">
preferred_lifetime</dt>
<dd></dd></dl>

<p>The preferred lifetime value.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>27000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>preferred_lifetime is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-preferred-lifetime">use_preferred_lifetime</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="prefix-length-mode">
<h3>prefix_length_mode</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.prefix_length_mode">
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
<p>The default value is <em>The default value is determined bythe Grid DHCP properties</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>prefix_length_mode is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-prefix-length-mode">use_prefix_length_mode</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="pxe-lease-time">
<h3>pxe_lease_time</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.pxe_lease_time">
pxe_lease_time</dt>
<dd></dd></dl>

<p>Specifies the duration of time it takes a host to connect to
a boot server, such as a TFTP server, and download
the file it needs to boot.</p>
<p>A <a href="/reference/glossary/">32-bit unsigned integer</a> that represents the duration, in seconds,
for which the update is cached. Zero indicates that the
update is not cached.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>pxe_lease_time is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-pxe-lease-time">use_pxe_lease_time</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="recycle-leases">
<h3>recycle_leases</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.recycle_leases">
recycle_leases</dt>
<dd></dd></dl>

<p>Determines if the recycle leases feature is enabled or not.
If you enabled this feature and then delete a DHCP range,
the appliance stores active leases from this range up to
one week after the leases expires.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>recycle_leases is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-recycle-leases">use_recycle_leases</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="retry-ddns-updates">
<h3>retry_ddns_updates</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.retry_ddns_updates">
retry_ddns_updates</dt>
<dd></dd></dl>

<p>Indicates whether the DHCP server makes repeated
attempts to send DDNS updates to a DNS server.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>retry_ddns_updates is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-retry-ddns-updates">use_retry_ddns_updates</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="static-hosts">
<h3>static_hosts</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.static_hosts">
static_hosts</dt>
<dd></dd></dl>

<p>The number of static DHCP addresses configured in DHCP objects that
belong to the Grid Member.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The static_hosts cannot be updated.</p>
<p>static_hosts cannot be written.</p>
</section>
<section id="syslog-facility">
<h3>syslog_facility</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.syslog_facility">
syslog_facility</dt>
<dd></dd></dl>

<p>The syslog facility is the location on the syslog server
to which you want to sort the syslog messages.</p>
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
<p><strong>Notes</strong></p>
<p>syslog_facility is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-syslog-facility">use_syslog_facility</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="total-hosts">
<h3>total_hosts</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.total_hosts">
total_hosts</dt>
<dd></dd></dl>

<p>The total number of DHCP addresses configured in DHCP objects that
belong to the Grid Member.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The total_hosts cannot be updated.</p>
<p>total_hosts cannot be written.</p>
</section>
<section id="update-dns-on-lease-renewal">
<h3>update_dns_on_lease_renewal</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.update_dns_on_lease_renewal">
update_dns_on_lease_renewal</dt>
<dd></dd></dl>

<p>Controls whether the DHCP server updates DNS
when a DHCP lease is renewed.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>update_dns_on_lease_renewal is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-update-dns-on-lease-renewal">use_update_dns_on_lease_renewal</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-authority">
<h3>use_authority</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_authority">
use_authority</dt>
<dd></dd></dl>

<p>Use flag for: authority</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-bootfile">
<h3>use_bootfile</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_bootfile">
use_bootfile</dt>
<dd></dd></dl>

<p>Use flag for: bootfile</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-bootserver">
<h3>use_bootserver</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_bootserver">
use_bootserver</dt>
<dd></dd></dl>

<p>Use flag for: bootserver</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ddns-domainname">
<h3>use_ddns_domainname</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ddns_domainname">
use_ddns_domainname</dt>
<dd></dd></dl>

<p>Use flag for: ddns_domainname</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ddns-generate-hostname">
<h3>use_ddns_generate_hostname</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ddns_generate_hostname">
use_ddns_generate_hostname</dt>
<dd></dd></dl>

<p>Use flag for: ddns_generate_hostname</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ddns-ttl">
<h3>use_ddns_ttl</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ddns_ttl">
use_ddns_ttl</dt>
<dd></dd></dl>

<p>Use flag for: ddns_ttl</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ddns-update-fixed-addresses">
<h3>use_ddns_update_fixed_addresses</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ddns_update_fixed_addresses">
use_ddns_update_fixed_addresses</dt>
<dd></dd></dl>

<p>Use flag for: ddns_update_fixed_addresses</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ddns-use-option81">
<h3>use_ddns_use_option81</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ddns_use_option81">
use_ddns_use_option81</dt>
<dd></dd></dl>

<p>Use flag for: ddns_use_option81</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-deny-bootp">
<h3>use_deny_bootp</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_deny_bootp">
use_deny_bootp</dt>
<dd></dd></dl>

<p>Use flag for: deny_bootp</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-dns-update-style">
<h3>use_dns_update_style</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_dns_update_style">
use_dns_update_style</dt>
<dd></dd></dl>

<p>Use flag for: dns_update_style</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-email-list">
<h3>use_email_list</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_email_list">
use_email_list</dt>
<dd></dd></dl>

<p>Use flag for: email_list</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-ddns">
<h3>use_enable_ddns</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_enable_ddns">
use_enable_ddns</dt>
<dd></dd></dl>

<p>Use flag for: enable_ddns</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-dhcp-thresholds">
<h3>use_enable_dhcp_thresholds</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_enable_dhcp_thresholds">
use_enable_dhcp_thresholds</dt>
<dd></dd></dl>

<p>Use flag for: enable_dhcp_thresholds
, high_water_mark, high_water_mark_reset, low_water_mark, low_water_mark_reset</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-fingerprint">
<h3>use_enable_fingerprint</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_enable_fingerprint">
use_enable_fingerprint</dt>
<dd></dd></dl>

<p>Use flag for: enable_fingerprint</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-gss-tsig">
<h3>use_enable_gss_tsig</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_enable_gss_tsig">
use_enable_gss_tsig</dt>
<dd></dd></dl>

<p>Use flag for: kdc_server
, enable_gss_tsig</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-hostname-rewrite">
<h3>use_enable_hostname_rewrite</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_enable_hostname_rewrite">
use_enable_hostname_rewrite</dt>
<dd></dd></dl>

<p>Use flag for: enable_hostname_rewrite
, hostname_rewrite_policy</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-leasequery">
<h3>use_enable_leasequery</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_enable_leasequery">
use_enable_leasequery</dt>
<dd></dd></dl>

<p>Use flag for: enable_leasequery</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-one-lease-per-client">
<h3>use_enable_one_lease_per_client</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_enable_one_lease_per_client">
use_enable_one_lease_per_client</dt>
<dd></dd></dl>

<p>Use flag for: enable_one_lease_per_client</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-gss-tsig-keys">
<h3>use_gss_tsig_keys</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_gss_tsig_keys">
use_gss_tsig_keys</dt>
<dd></dd></dl>

<p>Use flag for: gss_tsig_keys</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ignore-dhcp-option-list-request">
<h3>use_ignore_dhcp_option_list_request</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ignore_dhcp_option_list_request">
use_ignore_dhcp_option_list_request</dt>
<dd></dd></dl>

<p>Use flag for: ignore_dhcp_option_list_request</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ignore-id">
<h3>use_ignore_id</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ignore_id">
use_ignore_id</dt>
<dd></dd></dl>

<p>Use flag for: ignore_id</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-immediate-fa-configuration">
<h3>use_immediate_fa_configuration</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_immediate_fa_configuration">
use_immediate_fa_configuration</dt>
<dd></dd></dl>

<p>Use flag for: immediate_fa_configuration</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-ddns-domainname">
<h3>use_ipv6_ddns_domainname</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_ddns_domainname">
use_ipv6_ddns_domainname</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_ddns_domainname</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-ddns-enable-option-fqdn">
<h3>use_ipv6_ddns_enable_option_fqdn</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_ddns_enable_option_fqdn">
use_ipv6_ddns_enable_option_fqdn</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_ddns_enable_option_fqdn</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-ddns-hostname">
<h3>use_ipv6_ddns_hostname</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_ddns_hostname">
use_ipv6_ddns_hostname</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_ddns_hostname</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-ddns-ttl">
<h3>use_ipv6_ddns_ttl</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_ddns_ttl">
use_ipv6_ddns_ttl</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_ddns_ttl</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-dns-update-style">
<h3>use_ipv6_dns_update_style</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_dns_update_style">
use_ipv6_dns_update_style</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_dns_update_style</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-domain-name">
<h3>use_ipv6_domain_name</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_domain_name">
use_ipv6_domain_name</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_domain_name</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-domain-name-servers">
<h3>use_ipv6_domain_name_servers</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_domain_name_servers">
use_ipv6_domain_name_servers</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_domain_name_servers</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-enable-ddns">
<h3>use_ipv6_enable_ddns</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_enable_ddns">
use_ipv6_enable_ddns</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_enable_ddns</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-enable-gss-tsig">
<h3>use_ipv6_enable_gss_tsig</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_enable_gss_tsig">
use_ipv6_enable_gss_tsig</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_kdc_server
, ipv6_enable_gss_tsig</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-enable-retry-updates">
<h3>use_ipv6_enable_retry_updates</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_enable_retry_updates">
use_ipv6_enable_retry_updates</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_enable_retry_updates
, ipv6_retry_updates_interval</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-generate-hostname">
<h3>use_ipv6_generate_hostname</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_generate_hostname">
use_ipv6_generate_hostname</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_generate_hostname</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-gss-tsig-keys">
<h3>use_ipv6_gss_tsig_keys</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_gss_tsig_keys">
use_ipv6_gss_tsig_keys</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_gss_tsig_keys</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-lease-scavenging">
<h3>use_ipv6_lease_scavenging</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_lease_scavenging">
use_ipv6_lease_scavenging</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_enable_lease_scavenging
, ipv6_lease_scavenging_time, ipv6_remember_expired_client_association</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-microsoft-code-page">
<h3>use_ipv6_microsoft_code_page</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_microsoft_code_page">
use_ipv6_microsoft_code_page</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_microsoft_code_page</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-options">
<h3>use_ipv6_options</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_options">
use_ipv6_options</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_options</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-recycle-leases">
<h3>use_ipv6_recycle_leases</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_recycle_leases">
use_ipv6_recycle_leases</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_recycle_leases</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ipv6-update-dns-on-lease-renewal">
<h3>use_ipv6_update_dns_on_lease_renewal</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ipv6_update_dns_on_lease_renewal">
use_ipv6_update_dns_on_lease_renewal</dt>
<dd></dd></dl>

<p>Use flag for: ipv6_update_dns_on_lease_renewal</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-lease-per-client-settings">
<h3>use_lease_per_client_settings</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_lease_per_client_settings">
use_lease_per_client_settings</dt>
<dd></dd></dl>

<p>Use flag for: lease_per_client_settings</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-lease-scavenge-time">
<h3>use_lease_scavenge_time</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_lease_scavenge_time">
use_lease_scavenge_time</dt>
<dd></dd></dl>

<p>Use flag for: lease_scavenge_time</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-log-lease-events">
<h3>use_log_lease_events</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_log_lease_events">
use_log_lease_events</dt>
<dd></dd></dl>

<p>Use flag for: log_lease_events</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-logic-filter-rules">
<h3>use_logic_filter_rules</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_logic_filter_rules">
use_logic_filter_rules</dt>
<dd></dd></dl>

<p>Use flag for: logic_filter_rules</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-microsoft-code-page">
<h3>use_microsoft_code_page</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_microsoft_code_page">
use_microsoft_code_page</dt>
<dd></dd></dl>

<p>Use flag for: microsoft_code_page</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-nextserver">
<h3>use_nextserver</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_nextserver">
use_nextserver</dt>
<dd></dd></dl>

<p>Use flag for: nextserver</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-options">
<h3>use_options</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_options">
use_options</dt>
<dd></dd></dl>

<p>Use flag for: options</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ping-count">
<h3>use_ping_count</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ping_count">
use_ping_count</dt>
<dd></dd></dl>

<p>Use flag for: ping_count</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ping-timeout">
<h3>use_ping_timeout</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_ping_timeout">
use_ping_timeout</dt>
<dd></dd></dl>

<p>Use flag for: ping_timeout</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-preferred-lifetime">
<h3>use_preferred_lifetime</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_preferred_lifetime">
use_preferred_lifetime</dt>
<dd></dd></dl>

<p>Use flag for: preferred_lifetime</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-prefix-length-mode">
<h3>use_prefix_length_mode</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_prefix_length_mode">
use_prefix_length_mode</dt>
<dd></dd></dl>

<p>Use flag for: prefix_length_mode</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-pxe-lease-time">
<h3>use_pxe_lease_time</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_pxe_lease_time">
use_pxe_lease_time</dt>
<dd></dd></dl>

<p>Use flag for: pxe_lease_time</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-recycle-leases">
<h3>use_recycle_leases</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_recycle_leases">
use_recycle_leases</dt>
<dd></dd></dl>

<p>Use flag for: recycle_leases</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-retry-ddns-updates">
<h3>use_retry_ddns_updates</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_retry_ddns_updates">
use_retry_ddns_updates</dt>
<dd></dd></dl>

<p>Use flag for: ddns_retry_interval
, retry_ddns_updates</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-syslog-facility">
<h3>use_syslog_facility</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_syslog_facility">
use_syslog_facility</dt>
<dd></dd></dl>

<p>Use flag for: syslog_facility</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-update-dns-on-lease-renewal">
<h3>use_update_dns_on_lease_renewal</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_update_dns_on_lease_renewal">
use_update_dns_on_lease_renewal</dt>
<dd></dd></dl>

<p>Use flag for: update_dns_on_lease_renewal</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-valid-lifetime">
<h3>use_valid_lifetime</h3>
<dl class="wapi attribute">
<dt id="member:dhcpproperties.use_valid_lifetime">
use_valid_lifetime</dt>
<dd></dd></dl>

<p>Use flag for: valid_lifetime</p>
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
<dt id="member:dhcpproperties.valid_lifetime">
valid_lifetime</dt>
<dd></dd></dl>

<p>The valid lifetime for Grid Member DHCP.
Specifies the length of time addresses that are assigned
to DHCPv6 clients remain in the valid state.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>43200</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>valid_lifetime is associated with the field <a href="#legacy-link-#member-dhcpproperties-use-valid-lifetime">use_valid_lifetime</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="clear-nac-auth-cache">
<h3>clear_nac_auth_cache</h3>
<p>Use this function to clear the NAC authentication cache.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>mac_address</strong> ( String. )
The MAC address used to clear specific authentication cache entry.
If the MAC address is not present, the entire authentication cache is
cleared.
The default value is “None”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="purge-ifmap-data">
<h3>purge_ifmap_data</h3>
<p>Use this function to purge IF-MAP data published by the member.</p>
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
<tr class="row-even"><td><p>auth_server_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>authn_captive_portal</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>authn_captive_portal_authenticated_filter</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>authn_captive_portal_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>authn_captive_portal_guest_filter</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>authn_server_group_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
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
<tr class="row-odd"><td><p>ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_retry_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_server_always_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_update_fixed_addresses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_use_option81</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_zone_primaries</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-even"><td><p>dhcp_utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dhcp_utilization_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_update_style</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dynamic_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>enable_dhcp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dhcp_on_ipv6_lan2</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dhcp_on_lan2</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dhcp_thresholds</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dhcpv6_service</p></td>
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
<tr class="row-even"><td><p>enable_snmp_warnings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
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
<tr class="row-odd"><td><p>host_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>hostname_rewrite_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ignore_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ignore_mac_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>immediate_fa_configuration</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv4addr</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_ddns_enable_option_fqdn</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_ddns_hostname</p></td>
<td><p>String</p></td>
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
<tr class="row-odd"><td><p>ipv6_dns_update_style</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_domain_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_domain_name_servers</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_enable_lease_scavenging</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_enable_retry_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_gss_tsig_keys</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_kdc_server</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_lease_scavenging_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_microsoft_code_page</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_options</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-odd"><td><p>ipv6_server_duid</p></td>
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
<tr class="row-odd"><td><p>ipv6addr</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>kdc_server</p></td>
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
<tr class="row-odd"><td><p>pxe_lease_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>recycle_leases</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>static_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>total_hosts</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_authority</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_bootfile</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_bootserver</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_domainname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_update_fixed_addresses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_use_option81</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_deny_bootp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dns_update_style</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_email_list</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_dhcp_thresholds</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_fingerprint</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_hostname_rewrite</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_leasequery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_one_lease_per_client</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_gss_tsig_keys</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ignore_id</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_immediate_fa_configuration</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_ddns_domainname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_ddns_enable_option_fqdn</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_ddns_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_ddns_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_dns_update_style</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_domain_name</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_domain_name_servers</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_enable_retry_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_gss_tsig_keys</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_lease_scavenging</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_microsoft_code_page</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ipv6_recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ipv6_update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_lease_per_client_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_lease_scavenge_time</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_log_lease_events</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_logic_filter_rules</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_microsoft_code_page</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_nextserver</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ping_count</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ping_timeout</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_preferred_lifetime</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_prefix_length_mode</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_pxe_lease_time</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_recycle_leases</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_retry_ddns_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_syslog_facility</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_valid_lifetime</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>valid_lifetime</p></td>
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
