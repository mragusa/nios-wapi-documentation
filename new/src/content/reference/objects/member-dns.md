---
layout: "layouts/object.njk"
title: "member:dns : Member DNS object."
objectName: "member:dns"
objectTitle: "Member DNS object"
description: "The Grid Member DNS object can be used to configure DNS properties for a Grid member, including enabling or disabling DNS services and other DNS service related parameters. Grid service configurations are inherited by all members. UNBOUND support has been deprecated from NIOS 9.0 onwards."
sourcePath: "current/10.113.21.71/wapidoc/objects/member.dns.html"
permalink: "/reference/objects/member-dns/index.html"
---

## Purpose

The Grid Member DNS object can be used to configure DNS properties for a Grid member, including enabling or disabling DNS services and other DNS service related parameters. Grid service configurations are inherited by all members. UNBOUND support has been deprecated from NIOS 9.0 onwards.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/member:dns` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/member:dns` | Not supported for this object. |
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
<button id="tabs-213-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-213-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-213-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-213-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-213-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-213-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-213-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-213-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-213-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-213-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member:dns?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-213-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-213-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/member:dns"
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
<div id="tabs-213-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-213-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/member:dns?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-213-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-213-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/member:dns?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "member:dns/<object-reference>",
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

<section id="member-dns-member-dns-object">

<p>The Grid Member DNS object can be used to configure DNS properties for a Grid
member, including enabling or disabling DNS services and other DNS service
related parameters. Grid service configurations are inherited by all members.
UNBOUND support has been deprecated from NIOS 9.0 onwards.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to member:dns are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Member DNS object reference has the following components:</p>
<blockquote><ul>
<li><p>Name of Member DNS</p></li>
</ul>
</blockquote>
<p>Example: member:dns/ZG5zLm5ldHdvcmtfdmlldyQxMTk:Infoblox</p>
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
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>host_name, ipv4addr, ipv6addr</strong>.</p>
<section id="add-client-ip-mac-options">
<h3>add_client_ip_mac_options</h3>
<dl class="wapi attribute">
<dt id="member:dns.add_client_ip_mac_options">
add_client_ip_mac_options</dt>
<dd></dd></dl>

<p>Add custom IP, MAC and DNS View name ENDS0 options to outgoing
recursive queries.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>add_client_ip_mac_options is associated with the field <a href="#legacy-link-#member-dns-use-add-client-ip-mac-options">use_add_client_ip_mac_options</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="additional-ip-list">
<h3>additional_ip_list</h3>
<dl class="wapi attribute">
<dt id="member:dns.additional_ip_list">
additional_ip_list</dt>
<dd></dd></dl>

<p>The list of additional IP addresses on which
DNS is enabled for a Grid member.
Only one of “additional_ip_list” or
“additional_ip_list_struct”
should be set when modifying the object.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="additional-ip-list-struct">
<h3>additional_ip_list_struct</h3>
<dl class="wapi attribute">
<dt id="member:dns.additional_ip_list_struct">
additional_ip_list_struct</dt>
<dd></dd></dl>

<p>The list of additional IP addresses and IP Space Discriminator
short names on which DNS is enabled for a Grid member.
Only one of “additional_ip_list” or “additional_ip_list_struct”
should be set when modifying the object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Member DNS additional IP structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="allow-gss-tsig-zone-updates">
<h3>allow_gss_tsig_zone_updates</h3>
<dl class="wapi attribute">
<dt id="member:dns.allow_gss_tsig_zone_updates">
allow_gss_tsig_zone_updates</dt>
<dd></dd></dl>

<p>Determines whether the GSS-TSIG zone updates is enabled for the
Grid member.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>allow_gss_tsig_zone_updates is associated with the field <a href="#legacy-link-#member-dns-use-update-setting">use_update_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="allow-query">
<h3>allow_query</h3>
<dl class="wapi attribute">
<dt id="member:dns.allow_query">
allow_query</dt>
<dd></dd></dl>

<p>Determines if queries from specified IPv4 or IPv6 addresses and
networks are enabled or not. The appliance can also use Transaction
Signature (TSIG) keys to authenticate the queries. This setting
overrides the Grid query settings.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>allow_query is associated with the field <a href="#legacy-link-#member-dns-use-allow-query">use_allow_query</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="allow-recursive-query">
<h3>allow_recursive_query</h3>
<dl class="wapi attribute">
<dt id="member:dns.allow_recursive_query">
allow_recursive_query</dt>
<dd></dd></dl>

<p>Determines if the responses to recursive queries is enabled or not.
This setting overrides Grid recursive query settings.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>allow_recursive_query is associated with the field <a href="#legacy-link-#member-dns-use-recursive-query-setting">use_recursive_query_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="allow-transfer">
<h3>allow_transfer</h3>
<dl class="wapi attribute">
<dt id="member:dns.allow_transfer">
allow_transfer</dt>
<dd></dd></dl>

<p>Allows or rejects zone transfers from specified IPv4 or IPv6 addresses
and networks or allows transfers from hosts authenticated by
Transaction signature (TSIG) key. This setting overrides the
Grid zone transfer settings.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>allow_transfer is associated with the field <a href="#legacy-link-#member-dns-use-allow-transfer">use_allow_transfer</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="allow-update">
<h3>allow_update</h3>
<dl class="wapi attribute">
<dt id="member:dns.allow_update">
allow_update</dt>
<dd></dd></dl>

<p>Allows or rejects dynamic updates from specified IPv4 or
IPv6 addresses, networks or from host authenticated by TSIG key.
This setting overrides Grid update settings.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>allow_update is associated with the field <a href="#legacy-link-#member-dns-use-update-setting">use_update_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="anonymize-response-logging">
<h3>anonymize_response_logging</h3>
<dl class="wapi attribute">
<dt id="member:dns.anonymize_response_logging">
anonymize_response_logging</dt>
<dd></dd></dl>

<p>The flag that indicates whether the anonymization of
captured DNS responses is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="atc-fwd-enable">
<h3>atc_fwd_enable</h3>
<dl class="wapi attribute">
<dt id="member:dns.atc_fwd_enable">
atc_fwd_enable</dt>
<dd></dd></dl>

<p>Enable DNS recursive query forwarding to Active Trust Cloud.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="attack-mitigation">
<h3>attack_mitigation</h3>
<dl class="wapi attribute">
<dt id="member:dns.attack_mitigation">
attack_mitigation</dt>
<dd></dd></dl>

<p>Mitigation settings for DNS attacks.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNS Attack Mitigation object</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;detect_chr&#39;: { &#39;enable&#39;: True,
                &#39;high&#39;: 80,
                &#39;interval_max&#39;: 100000,
                &#39;interval_min&#39;: 1000,
                &#39;interval_time&#39;: 10,
                &#39;low&#39;: 70},
&#39;detect_chr_grace&#39;: 75,
&#39;detect_nxdomain_responses&#39;: { &#39;enable&#39;: True,
                               &#39;high&#39;: 80,
                               &#39;interval_max&#39;: 100000,
                               &#39;interval_min&#39;: 1000,
                               &#39;interval_time&#39;: 10,
                               &#39;low&#39;: 70},
&#39;detect_udp_drop&#39;: { &#39;enable&#39;: True,
                     &#39;high&#39;: 30,
                     &#39;interval_min&#39;: 1000,
                     &#39;interval_time&#39;: 10,
                     &#39;low&#39;: 20},
&#39;interval&#39;: 10}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>attack_mitigation is associated with the field <a href="#legacy-link-#member-dns-use-attack-mitigation">use_attack_mitigation</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="auto-blackhole">
<h3>auto_blackhole</h3>
<dl class="wapi attribute">
<dt id="member:dns.auto_blackhole">
auto_blackhole</dt>
<dd></dd></dl>

<p>The auto blackhole settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNS Auto Blackhole settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_fetches_per_server&#39;: False,
&#39;enable_fetches_per_zone&#39;: False,
&#39;enable_holddown&#39;: False,
&#39;fetches_per_server&#39;: 500,
&#39;fetches_per_zone&#39;: 200,
&#39;fps_freq&#39;: 200,
&#39;holddown&#39;: 60,
&#39;holddown_threshold&#39;: 5,
&#39;holddown_timeout&#39;: 1000}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>auto_blackhole is associated with the field <a href="#legacy-link-#member-dns-use-auto-blackhole">use_auto_blackhole</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="auto-create-a-and-ptr-for-lan2">
<h3>auto_create_a_and_ptr_for_lan2</h3>
<dl class="wapi attribute">
<dt id="member:dns.auto_create_a_and_ptr_for_lan2">
auto_create_a_and_ptr_for_lan2</dt>
<dd></dd></dl>

<p>Determines if the auto-generation of A and PTR records for the LAN2 IP
address is enabled or not, if DNS service is enabled on LAN2.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auto-create-aaaa-and-ipv6ptr-for-lan2">
<h3>auto_create_aaaa_and_ipv6ptr_for_lan2</h3>
<dl class="wapi attribute">
<dt id="member:dns.auto_create_aaaa_and_ipv6ptr_for_lan2">
auto_create_aaaa_and_ipv6ptr_for_lan2</dt>
<dd></dd></dl>

<p>Determines if auto-generation of AAAA and IPv6 PTR records for LAN2
IPv6 address is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="auto-sort-views">
<h3>auto_sort_views</h3>
<dl class="wapi attribute">
<dt id="member:dns.auto_sort_views">
auto_sort_views</dt>
<dd></dd></dl>

<p>Determines if a Grid member to automatically sort DNS views is enabled
or not. The order of the DNS views determines the order in which the
appliance checks the match lists.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="bind-check-names-policy">
<h3>bind_check_names_policy</h3>
<dl class="wapi attribute">
<dt id="member:dns.bind_check_names_policy">
bind_check_names_policy</dt>
<dd></dd></dl>

<p>The BIND check names policy, which indicates the action the appliance
takes when it encounters host names that do not comply with the Strict
Hostname Checking policy. This method applies only if the host name
restriction policy is set to ‘Strict Hostname Checking’.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FAIL</p></li>
<li><p>WARN</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>WARN</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="bind-hostname-directive">
<h3>bind_hostname_directive</h3>
<dl class="wapi attribute">
<dt id="member:dns.bind_hostname_directive">
bind_hostname_directive</dt>
<dd></dd></dl>

<p>The value of the hostname directive for BIND.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>HOSTNAME</p></li>
<li><p>NONE</p></li>
<li><p>USER_DEFINED</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>bind_hostname_directive is associated with the field <a href="#legacy-link-#member-dns-use-bind-hostname-directive">use_bind_hostname_directive</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="bind-hostname-directive-fqdn">
<h3>bind_hostname_directive_fqdn</h3>
<dl class="wapi attribute">
<dt id="member:dns.bind_hostname_directive_fqdn">
bind_hostname_directive_fqdn</dt>
<dd></dd></dl>

<p>The value of the user-defined hostname directive for BIND. To enable
user-defined hostname directive, you must set the
bind_hostname_directive to “USER_DEFINED”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="blackhole-list">
<h3>blackhole_list</h3>
<dl class="wapi attribute">
<dt id="member:dns.blackhole_list">
blackhole_list</dt>
<dd></dd></dl>

<p>The list of IPv4 or IPv6 addresses and networks from which DNS queries
are blocked. This setting overrides the Grid blackhole_list.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>blackhole_list is associated with the field <a href="#legacy-link-#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="blacklist-action">
<h3>blacklist_action</h3>
<dl class="wapi attribute">
<dt id="member:dns.blacklist_action">
blacklist_action</dt>
<dd></dd></dl>

<p>The action to perform when a domain name matches the pattern defined in
a rule that is specified by the blacklist_ruleset method.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>REDIRECT</p></li>
<li><p>REFUSE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>REDIRECT</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>blacklist_action is associated with the field <a href="#legacy-link-#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="blacklist-log-query">
<h3>blacklist_log_query</h3>
<dl class="wapi attribute">
<dt id="member:dns.blacklist_log_query">
blacklist_log_query</dt>
<dd></dd></dl>

<p>Determines if blacklist redirection queries are logged or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>blacklist_log_query is associated with the field <a href="#legacy-link-#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="blacklist-redirect-addresses">
<h3>blacklist_redirect_addresses</h3>
<dl class="wapi attribute">
<dt id="member:dns.blacklist_redirect_addresses">
blacklist_redirect_addresses</dt>
<dd></dd></dl>

<p>The IP addresses the appliance includes in the response it sends in
place of a blacklisted IP address.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>blacklist_redirect_addresses is associated with the field <a href="#legacy-link-#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="blacklist-redirect-ttl">
<h3>blacklist_redirect_ttl</h3>
<dl class="wapi attribute">
<dt id="member:dns.blacklist_redirect_ttl">
blacklist_redirect_ttl</dt>
<dd></dd></dl>

<p>The TTL value of the synthetic DNS responses that result from blacklist
redirection.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>60</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>blacklist_redirect_ttl is associated with the field <a href="#legacy-link-#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="blacklist-rulesets">
<h3>blacklist_rulesets</h3>
<dl class="wapi attribute">
<dt id="member:dns.blacklist_rulesets">
blacklist_rulesets</dt>
<dd></dd></dl>

<p>The DNS Ruleset object names assigned at the Grid level for blacklist
redirection.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>blacklist_rulesets is associated with the field <a href="#legacy-link-#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="capture-dns-queries-on-all-domains">
<h3>capture_dns_queries_on_all_domains</h3>
<dl class="wapi attribute">
<dt id="member:dns.capture_dns_queries_on_all_domains">
capture_dns_queries_on_all_domains</dt>
<dd></dd></dl>

<p>The flag that indicates whether the capture of DNS queries
for all domains is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>capture_dns_queries_on_all_domains is associated with the field <a href="#legacy-link-#member-dns-use-capture-dns-queries-on-all-domains">use_capture_dns_queries_on_all_domains</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="check-names-for-ddns-and-zone-transfer">
<h3>check_names_for_ddns_and_zone_transfer</h3>
<dl class="wapi attribute">
<dt id="member:dns.check_names_for_ddns_and_zone_transfer">
check_names_for_ddns_and_zone_transfer</dt>
<dd></dd></dl>

<p>Determines whether the application of BIND check-names for zone
transfers and DDNS updates are enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="copy-client-ip-mac-options">
<h3>copy_client_ip_mac_options</h3>
<dl class="wapi attribute">
<dt id="member:dns.copy_client_ip_mac_options">
copy_client_ip_mac_options</dt>
<dd></dd></dl>

<p>Copy custom IP, MAC and DNS View name ENDS0 options from incoming to
outgoing recursive queries.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>copy_client_ip_mac_options is associated with the field <a href="#legacy-link-#member-dns-use-copy-client-ip-mac-options">use_copy_client_ip_mac_options</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="copy-xfer-to-notify">
<h3>copy_xfer_to_notify</h3>
<dl class="wapi attribute">
<dt id="member:dns.copy_xfer_to_notify">
copy_xfer_to_notify</dt>
<dd></dd></dl>

<p>Copies the allowed IPs from the zone transfer list into the
also-notify statement in the named.conf file.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>copy_xfer_to_notify is associated with the field <a href="#legacy-link-#member-dns-use-copy-xfer-to-notify">use_copy_xfer_to_notify</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="custom-root-name-servers">
<h3>custom_root_name_servers</h3>
<dl class="wapi attribute">
<dt id="member:dns.custom_root_name_servers">
custom_root_name_servers</dt>
<dd></dd></dl>

<p>The list of custom root name servers.
You can either select and use Internet root name servers or specify
custom root name servers by providing a host name and IP address to
which the Infoblox appliance can send queries.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">External Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>custom_root_name_servers is associated with the field <a href="#legacy-link-#member-dns-use-root-name-server">use_root_name_server</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="disable-edns">
<h3>disable_edns</h3>
<dl class="wapi attribute">
<dt id="member:dns.disable_edns">
disable_edns</dt>
<dd></dd></dl>

<p>The EDNS0 support for queries that require recursive resolution on
Grid members.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>disable_edns is associated with the field <a href="#legacy-link-#member-dns-use-disable-edns">use_disable_edns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dns64-groups">
<h3>dns64_groups</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns64_groups">
dns64_groups</dt>
<dd></dd></dl>

<p>The list of DNS64 synthesis groups associated with this member.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dns64_groups is associated with the field <a href="#legacy-link-#member-dns-use-dns64">use_dns64</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dns-cache-acceleration-status">
<h3>dns_cache_acceleration_status</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_cache_acceleration_status">
dns_cache_acceleration_status</dt>
<dd></dd></dl>

<p>The DNS cache acceleration status.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dns_cache_acceleration_status cannot be updated.</p>
<p>dns_cache_acceleration_status cannot be written.</p>
</section>
<section id="dns-cache-acceleration-ttl">
<h3>dns_cache_acceleration_ttl</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_cache_acceleration_ttl">
dns_cache_acceleration_ttl</dt>
<dd></dd></dl>

<p>The minimum TTL value, in seconds, that a DNS record must have in order
for it to be cached by the DNS Cache Acceleration service.</p>
<p>An integer from 1 to 65000 that represents the TTL in seconds.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dns_cache_acceleration_ttl is associated with the field <a href="#legacy-link-#member-dns-use-dns-cache-acceleration-ttl">use_dns_cache_acceleration_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dns-health-check-anycast-control">
<h3>dns_health_check_anycast_control</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_health_check_anycast_control">
dns_health_check_anycast_control</dt>
<dd></dd></dl>

<p>The flag that indicates whether the anycast failure (BFD session down)
is enabled on member failure or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dns_health_check_anycast_control is associated with the field <a href="#legacy-link-#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dns-health-check-domain-list">
<h3>dns_health_check_domain_list</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_health_check_domain_list">
dns_health_check_domain_list</dt>
<dd></dd></dl>

<p>The list of domain names for the DNS health check.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dns_health_check_domain_list is associated with the field <a href="#legacy-link-#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dns-health-check-interval">
<h3>dns_health_check_interval</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_health_check_interval">
dns_health_check_interval</dt>
<dd></dd></dl>

<p>The time interval (in seconds) for DNS health check.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>30</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dns_health_check_interval is associated with the field <a href="#legacy-link-#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dns-health-check-recursion-flag">
<h3>dns_health_check_recursion_flag</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_health_check_recursion_flag">
dns_health_check_recursion_flag</dt>
<dd></dd></dl>

<p>The flag that indicates whether the recursive DNS health check is
enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dns_health_check_recursion_flag is associated with the field <a href="#legacy-link-#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dns-health-check-retries">
<h3>dns_health_check_retries</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_health_check_retries">
dns_health_check_retries</dt>
<dd></dd></dl>

<p>The number of DNS health check retries.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>3</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dns_health_check_retries is associated with the field <a href="#legacy-link-#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dns-health-check-timeout">
<h3>dns_health_check_timeout</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_health_check_timeout">
dns_health_check_timeout</dt>
<dd></dd></dl>

<p>The DNS health check timeout interval (in seconds).</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>3</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dns_health_check_timeout is associated with the field <a href="#legacy-link-#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dns-notify-transfer-source">
<h3>dns_notify_transfer_source</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_notify_transfer_source">
dns_notify_transfer_source</dt>
<dd></dd></dl>

<p>Determines which IP address is used as the source for DDNS notify and
transfer operations.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ANY</p></li>
<li><p>IP</p></li>
<li><p>LAN2</p></li>
<li><p>MGMT</p></li>
<li><p>VIP</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>VIP</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-notify-transfer-source-address">
<h3>dns_notify_transfer_source_address</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_notify_transfer_source_address">
dns_notify_transfer_source_address</dt>
<dd></dd></dl>

<p>The source address used if dns_notify_transfer_source type is “IP”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-over-tls-service">
<h3>dns_over_tls_service</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_over_tls_service">
dns_over_tls_service</dt>
<dd></dd></dl>

<p>Enables DNS over TLS service.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-query-capture-file-time-limit">
<h3>dns_query_capture_file_time_limit</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_query_capture_file_time_limit">
dns_query_capture_file_time_limit</dt>
<dd></dd></dl>

<p>The time limit (in minutes) for the DNS query capture file.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-query-source-address">
<h3>dns_query_source_address</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_query_source_address">
dns_query_source_address</dt>
<dd></dd></dl>

<p>The source address used if dns_query_source_interface type is “IP”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-query-source-interface">
<h3>dns_query_source_interface</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_query_source_interface">
dns_query_source_interface</dt>
<dd></dd></dl>

<p>Determines which IP address is used as the source for DDNS query
operations.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ANY</p></li>
<li><p>IP</p></li>
<li><p>LAN2</p></li>
<li><p>MGMT</p></li>
<li><p>VIP</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>VIP</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-view-address-settings">
<h3>dns_view_address_settings</h3>
<dl class="wapi attribute">
<dt id="member:dns.dns_view_address_settings">
dns_view_address_settings</dt>
<dd></dd></dl>

<p>Array of notify/query source settings for views.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Notify and query source settings</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dnssec-blacklist-enabled">
<h3>dnssec_blacklist_enabled</h3>
<dl class="wapi attribute">
<dt id="member:dns.dnssec_blacklist_enabled">
dnssec_blacklist_enabled</dt>
<dd></dd></dl>

<p>Determines if the blacklist rules for DNSSEC-enabled clients are
enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dnssec-dns64-enabled">
<h3>dnssec_dns64_enabled</h3>
<dl class="wapi attribute">
<dt id="member:dns.dnssec_dns64_enabled">
dnssec_dns64_enabled</dt>
<dd></dd></dl>

<p>Determines if the DNS64 groups for DNSSEC-enabled clients are enabled
or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dnssec-enabled">
<h3>dnssec_enabled</h3>
<dl class="wapi attribute">
<dt id="member:dns.dnssec_enabled">
dnssec_enabled</dt>
<dd></dd></dl>

<p>Determines if the DNS security extension is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dnssec_enabled is associated with the field <a href="#legacy-link-#member-dns-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dnssec-expired-signatures-enabled">
<h3>dnssec_expired_signatures_enabled</h3>
<dl class="wapi attribute">
<dt id="member:dns.dnssec_expired_signatures_enabled">
dnssec_expired_signatures_enabled</dt>
<dd></dd></dl>

<p>Determines when the DNS member accepts expired signatures.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dnssec_expired_signatures_enabled is associated with the field <a href="#legacy-link-#member-dns-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dnssec-negative-trust-anchors">
<h3>dnssec_negative_trust_anchors</h3>
<dl class="wapi attribute">
<dt id="member:dns.dnssec_negative_trust_anchors">
dnssec_negative_trust_anchors</dt>
<dd></dd></dl>

<p>A list of zones for which the server does not perform DNSSEC
validation.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dnssec-nxdomain-enabled">
<h3>dnssec_nxdomain_enabled</h3>
<dl class="wapi attribute">
<dt id="member:dns.dnssec_nxdomain_enabled">
dnssec_nxdomain_enabled</dt>
<dd></dd></dl>

<p>Determines if the NXDOMAIN rules for DNSSEC-enabled clients are
enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dnssec-rpz-enabled">
<h3>dnssec_rpz_enabled</h3>
<dl class="wapi attribute">
<dt id="member:dns.dnssec_rpz_enabled">
dnssec_rpz_enabled</dt>
<dd></dd></dl>

<p>Determines if the RPZ policies for DNSSEC-enabled clients are enabled
or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dnssec-trusted-keys">
<h3>dnssec_trusted_keys</h3>
<dl class="wapi attribute">
<dt id="member:dns.dnssec_trusted_keys">
dnssec_trusted_keys</dt>
<dd></dd></dl>

<p>The list of trusted keys for the DNSSEC feature.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNSSEC Trusted Key</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dnssec_trusted_keys is associated with the field <a href="#legacy-link-#member-dns-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dnssec-validation-enabled">
<h3>dnssec_validation_enabled</h3>
<dl class="wapi attribute">
<dt id="member:dns.dnssec_validation_enabled">
dnssec_validation_enabled</dt>
<dd></dd></dl>

<p>Determines if the DNS security validation is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dnssec_validation_enabled is associated with the field <a href="#legacy-link-#member-dns-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dnstap-setting">
<h3>dnstap_setting</h3>
<dl class="wapi attribute">
<dt id="member:dns.dnstap_setting">
dnstap_setting</dt>
<dd></dd></dl>

<p>The DNSTAP settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNSTAP Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;dnstap_receiver_port&#39;: 6000}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dnstap_setting is associated with the field <a href="#legacy-link-#member-dns-use-dnstap-setting">use_dnstap_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="doh-https-session-duration">
<h3>doh_https_session_duration</h3>
<dl class="wapi attribute">
<dt id="member:dns.doh_https_session_duration">
doh_https_session_duration</dt>
<dd></dd></dl>

<p>DNS over HTTPS sessions duration.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="doh-service">
<h3>doh_service</h3>
<dl class="wapi attribute">
<dt id="member:dns.doh_service">
doh_service</dt>
<dd></dd></dl>

<p>Enables DNS over HTTPS service.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="domains-to-capture-dns-queries">
<h3>domains_to_capture_dns_queries</h3>
<dl class="wapi attribute">
<dt id="member:dns.domains_to_capture_dns_queries">
domains_to_capture_dns_queries</dt>
<dd></dd></dl>

<p>The list of domains for DNS query capture.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dtc-dns-queries-specific-behavior">
<h3>dtc_dns_queries_specific_behavior</h3>
<dl class="wapi attribute">
<dt id="member:dns.dtc_dns_queries_specific_behavior">
dtc_dns_queries_specific_behavior</dt>
<dd></dd></dl>

<p>Setting to control specific behavior for DTC DNS responses for
incoming lbdn matched queries.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DNS_RESPONSE_IF_NO_DTC</p></li>
<li><p>DROP_LBDN_MATCHED_QUERY</p></li>
<li><p>DTC_RESPONSE_ANYWAY</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>DNS_RESPONSE_IF_NO_DTC</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dtc_dns_queries_specific_behavior is associated with the field <a href="#legacy-link-#member-dns-use-dtc-dns-queries-specific-behavior">use_dtc_dns_queries_specific_behavior</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dtc-edns-prefer-client-subnet">
<h3>dtc_edns_prefer_client_subnet</h3>
<dl class="wapi attribute">
<dt id="member:dns.dtc_edns_prefer_client_subnet">
dtc_edns_prefer_client_subnet</dt>
<dd></dd></dl>

<p>Determines whether to prefer the client address from the
edns-client-subnet option for DTC or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dtc_edns_prefer_client_subnet is associated with the field <a href="#legacy-link-#member-dns-use-dtc-edns-prefer-client-subnet">use_dtc_edns_prefer_client_subnet</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dtc-health-source">
<h3>dtc_health_source</h3>
<dl class="wapi attribute">
<dt id="member:dns.dtc_health_source">
dtc_health_source</dt>
<dd></dd></dl>

<p>The health check source type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ANY</p></li>
<li><p>IP</p></li>
<li><p>LAN2</p></li>
<li><p>MGMT</p></li>
<li><p>VIP</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>VIP</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dtc-health-source-address">
<h3>dtc_health_source_address</h3>
<dl class="wapi attribute">
<dt id="member:dns.dtc_health_source_address">
dtc_health_source_address</dt>
<dd></dd></dl>

<p>The source address used if dtc_health_source type is “IP”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="edns-udp-size">
<h3>edns_udp_size</h3>
<dl class="wapi attribute">
<dt id="member:dns.edns_udp_size">
edns_udp_size</dt>
<dd></dd></dl>

<p>Advertises the EDNS0 buffer size to the upstream server.
The value should be between 512 and 4096 bytes.
The recommended value is between 512 and 1220 bytes.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1220</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>edns_udp_size is associated with the field <a href="#legacy-link-#member-dns-use-edns-udp-size">use_edns_udp_size</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-blackhole">
<h3>enable_blackhole</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_blackhole">
enable_blackhole</dt>
<dd></dd></dl>

<p>Determines if the blocking of DNS queries is enabled or not.
This setting overrides the Grid enable_blackhole settings.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_blackhole is associated with the field <a href="#legacy-link-#member-dns-use-blackhole">use_blackhole</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-blacklist">
<h3>enable_blacklist</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_blacklist">
enable_blacklist</dt>
<dd></dd></dl>

<p>Determines if a blacklist is enabled or not on the Grid member.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_blacklist is associated with the field <a href="#legacy-link-#member-dns-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-capture-dns-queries">
<h3>enable_capture_dns_queries</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_capture_dns_queries">
enable_capture_dns_queries</dt>
<dd></dd></dl>

<p>The flag that indicates whether the capture of DNS
queries is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_capture_dns_queries is associated with the field <a href="#legacy-link-#member-dns-use-enable-capture-dns">use_enable_capture_dns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-capture-dns-responses">
<h3>enable_capture_dns_responses</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_capture_dns_responses">
enable_capture_dns_responses</dt>
<dd></dd></dl>

<p>The flag that indicates whether the capture of DNS
responses is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_capture_dns_responses is associated with the field <a href="#legacy-link-#member-dns-use-enable-capture-dns">use_enable_capture_dns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-dns">
<h3>enable_dns</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_dns">
enable_dns</dt>
<dd></dd></dl>

<p>Determines if the DNS service of a member is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-dns64">
<h3>enable_dns64</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_dns64">
enable_dns64</dt>
<dd></dd></dl>

<p>Determines if the DNS64 support is enabled or not for this member.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_dns64 is associated with the field <a href="#legacy-link-#member-dns-use-dns64">use_dns64</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-dns-cache-acceleration">
<h3>enable_dns_cache_acceleration</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_dns_cache_acceleration">
enable_dns_cache_acceleration</dt>
<dd></dd></dl>

<p>Determines if the DNS Cache Acceleration service is enabled or not for
a member.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-dns-health-check">
<h3>enable_dns_health_check</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_dns_health_check">
enable_dns_health_check</dt>
<dd></dd></dl>

<p>The flag that indicates whether the DNS health check is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_dns_health_check is associated with the field <a href="#legacy-link-#member-dns-use-dns-health-check">use_dns_health_check</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-dnstap-queries">
<h3>enable_dnstap_queries</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_dnstap_queries">
enable_dnstap_queries</dt>
<dd></dd></dl>

<p>Determines whether the query messages need to be forwarded
to DNSTAP or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_dnstap_queries is associated with the field <a href="#legacy-link-#member-dns-use-dnstap-setting">use_dnstap_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-dnstap-responses">
<h3>enable_dnstap_responses</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_dnstap_responses">
enable_dnstap_responses</dt>
<dd></dd></dl>

<p>Determines whether the response messages need to be forwarded
to DNSTAP or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_dnstap_responses is associated with the field <a href="#legacy-link-#member-dns-use-dnstap-setting">use_dnstap_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-dnstap-violations-tls">
<h3>enable_dnstap_violations_tls</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_dnstap_violations_tls">
enable_dnstap_violations_tls</dt>
<dd></dd></dl>

<p>Determines whether the violations messages need to be forwarded
to DNSTAP or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_dnstap_violations_tls is associated with the field <a href="#legacy-link-#member-dns-use-dnstap-setting">use_dnstap_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-excluded-domain-names">
<h3>enable_excluded_domain_names</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_excluded_domain_names">
enable_excluded_domain_names</dt>
<dd></dd></dl>

<p>The flag that indicates whether excluding domain names from
captured DNS queries and responses is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_excluded_domain_names is associated with the field <a href="#legacy-link-#member-dns-use-enable-excluded-domain-names">use_enable_excluded_domain_names</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-fixed-rrset-order-fqdns">
<h3>enable_fixed_rrset_order_fqdns</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_fixed_rrset_order_fqdns">
enable_fixed_rrset_order_fqdns</dt>
<dd></dd></dl>

<p>Determines if the fixed RRset order FQDN is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_fixed_rrset_order_fqdns is associated with the field <a href="#legacy-link-#member-dns-use-fixed-rrset-order-fqdns">use_fixed_rrset_order_fqdns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-ftc">
<h3>enable_ftc</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_ftc">
enable_ftc</dt>
<dd></dd></dl>

<p>Determines whether Fault Tolerant Caching (FTC) is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_ftc is associated with the field <a href="#legacy-link-#member-dns-use-ftc">use_ftc</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-gss-tsig">
<h3>enable_gss_tsig</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_gss_tsig">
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
<p>enable_gss_tsig is associated with the field <a href="#legacy-link-#member-dns-use-enable-gss-tsig">use_enable_gss_tsig</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-notify-source-port">
<h3>enable_notify_source_port</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_notify_source_port">
enable_notify_source_port</dt>
<dd></dd></dl>

<p>Determines if the notify source port for a member is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_notify_source_port is associated with the field <a href="#legacy-link-#member-dns-use-source-ports">use_source_ports</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-query-rewrite">
<h3>enable_query_rewrite</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_query_rewrite">
enable_query_rewrite</dt>
<dd></dd></dl>

<p>Determines if the DNS query rewrite is enabled or not for this member.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_query_rewrite is associated with the field <a href="#legacy-link-#member-dns-use-enable-query-rewrite">use_enable_query_rewrite</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-query-source-port">
<h3>enable_query_source_port</h3>
<dl class="wapi attribute">
<dt id="member:dns.enable_query_source_port">
enable_query_source_port</dt>
<dd></dd></dl>

<p>Determines if the query source port for a memer is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_query_source_port is associated with the field <a href="#legacy-link-#member-dns-use-source-ports">use_source_ports</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="excluded-domain-names">
<h3>excluded_domain_names</h3>
<dl class="wapi attribute">
<dt id="member:dns.excluded_domain_names">
excluded_domain_names</dt>
<dd></dd></dl>

<p>The list of domains that are excluded from DNS query and response
capture.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="member:dns.extattrs">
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
<section id="file-transfer-setting">
<h3>file_transfer_setting</h3>
<dl class="wapi attribute">
<dt id="member:dns.file_transfer_setting">
file_transfer_setting</dt>
<dd></dd></dl>

<p>The DNS capture file transfer settings. Include the
specified parameter to set the attribute value. Omit
the parameter to retrieve the attribute value.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">File Transfer Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>{&#39;type&#39;: &#39;FTP&#39;}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="filter-aaaa">
<h3>filter_aaaa</h3>
<dl class="wapi attribute">
<dt id="member:dns.filter_aaaa">
filter_aaaa</dt>
<dd></dd></dl>

<p>The type of AAAA filtering for this member DNS object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>BREAK_DNSSEC</p></li>
<li><p>NO</p></li>
<li><p>YES</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NO</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>filter_aaaa is associated with the field <a href="#legacy-link-#member-dns-use-filter-aaaa">use_filter_aaaa</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="filter-aaaa-list">
<h3>filter_aaaa_list</h3>
<dl class="wapi attribute">
<dt id="member:dns.filter_aaaa_list">
filter_aaaa_list</dt>
<dd></dd></dl>

<p>The list of IPv4 addresses and networks from which queries are
received. AAAA filtering is applied to these addresses.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Address ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>filter_aaaa_list is associated with the field <a href="#legacy-link-#member-dns-use-filter-aaaa">use_filter_aaaa</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="fixed-rrset-order-fqdns">
<h3>fixed_rrset_order_fqdns</h3>
<dl class="wapi attribute">
<dt id="member:dns.fixed_rrset_order_fqdns">
fixed_rrset_order_fqdns</dt>
<dd></dd></dl>

<p>The fixed RRset order FQDN.
If this field does not contain an empty value, the appliance will
automatically set the enable_fixed_rrset_order_fqdns field to ‘true’,
unless the same request sets the enable field to ‘false’.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Fixed RRset order FQDN</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>fixed_rrset_order_fqdns is associated with the field <a href="#legacy-link-#member-dns-use-fixed-rrset-order-fqdns">use_fixed_rrset_order_fqdns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="forward-only">
<h3>forward_only</h3>
<dl class="wapi attribute">
<dt id="member:dns.forward_only">
forward_only</dt>
<dd></dd></dl>

<p>Permits this member to send queries to forwarders
only. When the value is “true”, the member sends queries to forwarders
only, and not to other internal or Internet root servers.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>forward_only is associated with the field <a href="#legacy-link-#member-dns-use-forwarders">use_forwarders</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="forward-updates">
<h3>forward_updates</h3>
<dl class="wapi attribute">
<dt id="member:dns.forward_updates">
forward_updates</dt>
<dd></dd></dl>

<p>Allows secondary servers to forward updates to
the DNS server. This setting overrides grid update settings.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>forward_updates is associated with the field <a href="#legacy-link-#member-dns-use-forward-updates">use_forward_updates</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="forwarders">
<h3>forwarders</h3>
<dl class="wapi attribute">
<dt id="member:dns.forwarders">
forwarders</dt>
<dd></dd></dl>

<p>The forwarders for the member. A forwarder is essentially a
name server to which other name servers first send all of their
off-site queries. The forwarder builds up a cache of information,
avoiding the need for the other name servers to send queries off-site.
This setting overrides the Grid level setting.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>forwarders is associated with the field <a href="#legacy-link-#member-dns-use-forwarders">use_forwarders</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ftc-expired-record-timeout">
<h3>ftc_expired_record_timeout</h3>
<dl class="wapi attribute">
<dt id="member:dns.ftc_expired_record_timeout">
ftc_expired_record_timeout</dt>
<dd></dd></dl>

<p>The timeout interval (in seconds) after which the expired Fault
Tolerant Caching (FTC)record is stale and no longer valid.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>86400</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ftc_expired_record_timeout is associated with the field <a href="#legacy-link-#member-dns-use-ftc">use_ftc</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ftc-expired-record-ttl">
<h3>ftc_expired_record_ttl</h3>
<dl class="wapi attribute">
<dt id="member:dns.ftc_expired_record_ttl">
ftc_expired_record_ttl</dt>
<dd></dd></dl>

<p>The TTL value (in seconds) of the expired Fault Tolerant Caching
(FTC) record in DNS responses.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ftc_expired_record_ttl is associated with the field <a href="#legacy-link-#member-dns-use-ftc">use_ftc</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="glue-record-addresses">
<h3>glue_record_addresses</h3>
<dl class="wapi attribute">
<dt id="member:dns.glue_record_addresses">
glue_record_addresses</dt>
<dd></dd></dl>

<p>The list of glue record addresses.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">‘Member DNS glue record address</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="gss-tsig-keys">
<h3>gss_tsig_keys</h3>
<dl class="wapi attribute">
<dt id="member:dns.gss_tsig_keys">
gss_tsig_keys</dt>
<dd></dd></dl>

<p>The list of GSS-TSIG keys for a member DNS object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">kerberoskey</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>gss_tsig_keys is associated with the field <a href="#legacy-link-#member-dns-use-gss-tsig-keys">use_gss_tsig_keys</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="host-name">
<h3>host_name</h3>
<dl class="wapi attribute">
<dt id="member:dns.host_name">
host_name</dt>
<dd></dd></dl>

<p>The host name of the Grid member.</p>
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
<section id="ipv4addr">
<h3>ipv4addr</h3>
<dl class="wapi attribute">
<dt id="member:dns.ipv4addr">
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
<section id="ipv6-glue-record-addresses">
<h3>ipv6_glue_record_addresses</h3>
<dl class="wapi attribute">
<dt id="member:dns.ipv6_glue_record_addresses">
ipv6_glue_record_addresses</dt>
<dd></dd></dl>

<p>The list of IPv6 glue record addresses.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">‘Member DNS glue record address</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ipv6addr">
<h3>ipv6addr</h3>
<dl class="wapi attribute">
<dt id="member:dns.ipv6addr">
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
<section id="logging-categories">
<h3>logging_categories</h3>
<dl class="wapi attribute">
<dt id="member:dns.logging_categories">
logging_categories</dt>
<dd></dd></dl>

<p>The logging categories for this DNS member.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Grid logging setting information</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;log_client&#39;: True,
&#39;log_config&#39;: True,
&#39;log_database&#39;: True,
&#39;log_dnssec&#39;: True,
&#39;log_dtc_gslb&#39;: False,
&#39;log_dtc_health&#39;: False,
&#39;log_general&#39;: True,
&#39;log_lame_servers&#39;: True,
&#39;log_network&#39;: True,
&#39;log_notify&#39;: True,
&#39;log_queries&#39;: False,
&#39;log_query_rewrite&#39;: False,
&#39;log_rate_limit&#39;: True,
&#39;log_resolver&#39;: True,
&#39;log_responses&#39;: False,
&#39;log_rpz&#39;: False,
&#39;log_security&#39;: True,
&#39;log_update&#39;: True,
&#39;log_update_security&#39;: True,
&#39;log_xfer_in&#39;: True,
&#39;log_xfer_out&#39;: True}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>logging_categories is associated with the field <a href="#legacy-link-#member-dns-use-logging-categories">use_logging_categories</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="max-cache-ttl">
<h3>max_cache_ttl</h3>
<dl class="wapi attribute">
<dt id="member:dns.max_cache_ttl">
max_cache_ttl</dt>
<dd></dd></dl>

<p>The maximum time (in seconds) for which the server will cache positive
answers.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>604800</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>max_cache_ttl is associated with the field <a href="#legacy-link-#member-dns-use-max-cache-ttl">use_max_cache_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="max-cached-lifetime">
<h3>max_cached_lifetime</h3>
<dl class="wapi attribute">
<dt id="member:dns.max_cached_lifetime">
max_cached_lifetime</dt>
<dd></dd></dl>

<p>The maximum time in seconds a DNS response can be stored in the
hardware acceleration cache.</p>
<p>Valid values are unsigned integer between 60 and 86400, inclusive.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>86400</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>max_cached_lifetime is associated with the field <a href="#legacy-link-#member-dns-use-max-cached-lifetime">use_max_cached_lifetime</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="max-ncache-ttl">
<h3>max_ncache_ttl</h3>
<dl class="wapi attribute">
<dt id="member:dns.max_ncache_ttl">
max_ncache_ttl</dt>
<dd></dd></dl>

<p>The maximum time (in seconds) for which the server will cache
negative (NXDOMAIN) responses.</p>
<p>The maximum allowed value is 604800.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10800</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>max_ncache_ttl is associated with the field <a href="#legacy-link-#member-dns-use-max-ncache-ttl">use_max_ncache_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="max-udp-size">
<h3>max_udp_size</h3>
<dl class="wapi attribute">
<dt id="member:dns.max_udp_size">
max_udp_size</dt>
<dd></dd></dl>

<p>The value is used by authoritative DNS servers to
never send DNS responses larger than the configured value.
The value should be between 512 and 4096 bytes.
The recommended value is between 512 and 1220 bytes.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1220</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>max_udp_size is associated with the field <a href="#legacy-link-#member-dns-use-max-udp-size">use_max_udp_size</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="minimal-resp">
<h3>minimal_resp</h3>
<dl class="wapi attribute">
<dt id="member:dns.minimal_resp">
minimal_resp</dt>
<dd></dd></dl>

<p>Enables the ability to return a minimal amount of data in
response to a query. This capability speeds up the DNS services
provided by the appliance.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="notify-delay">
<h3>notify_delay</h3>
<dl class="wapi attribute">
<dt id="member:dns.notify_delay">
notify_delay</dt>
<dd></dd></dl>

<p>Specifies the number of seconds of delay the notify messages are
sent to secondaries.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>notify_delay is associated with the field <a href="#legacy-link-#member-dns-use-notify-delay">use_notify_delay</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="notify-source-port">
<h3>notify_source_port</h3>
<dl class="wapi attribute">
<dt id="member:dns.notify_source_port">
notify_source_port</dt>
<dd></dd></dl>

<p>The source port for notify messages. When requesting zone transfers
from the primary server, some secondary DNS servers use the source
port number (the primary server used to send the notify message) as
the destination port number in the zone transfer request. This setting
overrides Grid static source port settings.</p>
<p>Valid values are between 1 and 63999. The default is selected by BIND.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>notify_source_port is associated with the field <a href="#legacy-link-#member-dns-use-source-ports">use_source_ports</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="nxdomain-log-query">
<h3>nxdomain_log_query</h3>
<dl class="wapi attribute">
<dt id="member:dns.nxdomain_log_query">
nxdomain_log_query</dt>
<dd></dd></dl>

<p>Determines if NXDOMAIN redirection queries are logged or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>nxdomain_log_query is associated with the field <a href="#legacy-link-#member-dns-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="nxdomain-redirect">
<h3>nxdomain_redirect</h3>
<dl class="wapi attribute">
<dt id="member:dns.nxdomain_redirect">
nxdomain_redirect</dt>
<dd></dd></dl>

<p>Enables NXDOMAIN redirection.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>nxdomain_redirect is associated with the field <a href="#legacy-link-#member-dns-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="nxdomain-redirect-addresses">
<h3>nxdomain_redirect_addresses</h3>
<dl class="wapi attribute">
<dt id="member:dns.nxdomain_redirect_addresses">
nxdomain_redirect_addresses</dt>
<dd></dd></dl>

<p>The IPv4 NXDOMAIN redirection addresses.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>nxdomain_redirect_addresses is associated with the field <a href="#legacy-link-#member-dns-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="nxdomain-redirect-addresses-v6">
<h3>nxdomain_redirect_addresses_v6</h3>
<dl class="wapi attribute">
<dt id="member:dns.nxdomain_redirect_addresses_v6">
nxdomain_redirect_addresses_v6</dt>
<dd></dd></dl>

<p>The IPv6 NXDOMAIN redirection addresses.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>nxdomain_redirect_addresses_v6 is associated with the field <a href="#legacy-link-#member-dns-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="nxdomain-redirect-ttl">
<h3>nxdomain_redirect_ttl</h3>
<dl class="wapi attribute">
<dt id="member:dns.nxdomain_redirect_ttl">
nxdomain_redirect_ttl</dt>
<dd></dd></dl>

<p>The TTL value of synthetic DNS responses that result
from NXDOMAIN redirection.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>60</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>nxdomain_redirect_ttl is associated with the field <a href="#legacy-link-#member-dns-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="nxdomain-rulesets">
<h3>nxdomain_rulesets</h3>
<dl class="wapi attribute">
<dt id="member:dns.nxdomain_rulesets">
nxdomain_rulesets</dt>
<dd></dd></dl>

<p>The names of the Ruleset objects assigned at the Grid level for
NXDOMAIN redirection.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>nxdomain_rulesets is associated with the field <a href="#legacy-link-#member-dns-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="query-source-port">
<h3>query_source_port</h3>
<dl class="wapi attribute">
<dt id="member:dns.query_source_port">
query_source_port</dt>
<dd></dd></dl>

<p>The source port for queries. Specifying a source port number for
recursive queries ensures that a firewall will allow the response.</p>
<p>Valid values are between 1 and 63999. The default is selected by BIND.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>query_source_port is associated with the field <a href="#legacy-link-#member-dns-use-source-ports">use_source_ports</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="record-name-policy">
<h3>record_name_policy</h3>
<dl class="wapi attribute">
<dt id="member:dns.record_name_policy">
record_name_policy</dt>
<dd></dd></dl>

<p>The record name restriction policy.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>record_name_policy is associated with the field <a href="#legacy-link-#member-dns-use-record-name-policy">use_record_name_policy</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="recursive-client-limit">
<h3>recursive_client_limit</h3>
<dl class="wapi attribute">
<dt id="member:dns.recursive_client_limit">
recursive_client_limit</dt>
<dd></dd></dl>

<p>A limit on the number of concurrent recursive clients.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>recursive_client_limit is associated with the field <a href="#legacy-link-#member-dns-use-recursive-client-limit">use_recursive_client_limit</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="recursive-query-list">
<h3>recursive_query_list</h3>
<dl class="wapi attribute">
<dt id="member:dns.recursive_query_list">
recursive_query_list</dt>
<dd></dd></dl>

<p>The list of IPv4 or IPv6 addresses, networks or hosts authenticated by
Transaction signature (TSIG) key from which recursive queries are
allowed or denied.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Address ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>recursive_query_list is associated with the field <a href="#legacy-link-#member-dns-use-recursive-query-setting">use_recursive_query_setting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="recursive-resolver">
<h3>recursive_resolver</h3>
<dl class="wapi attribute">
<dt id="member:dns.recursive_resolver">
recursive_resolver</dt>
<dd></dd></dl>

<p>The recursive resolver for member DNS.
UNBOUND support has been deprecated from NIOS 9.0 onwards.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>BIND</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>BIND</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="resolver-query-timeout">
<h3>resolver_query_timeout</h3>
<dl class="wapi attribute">
<dt id="member:dns.resolver_query_timeout">
resolver_query_timeout</dt>
<dd></dd></dl>

<p>The recursive query timeout for the member. The value must be 0 or
between 10 and 30.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>resolver_query_timeout is associated with the field <a href="#legacy-link-#member-dns-use-resolver-query-timeout">use_resolver_query_timeout</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="response-rate-limiting">
<h3>response_rate_limiting</h3>
<dl class="wapi attribute">
<dt id="member:dns.response_rate_limiting">
response_rate_limiting</dt>
<dd></dd></dl>

<p>The response rate limiting settings for the member.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNS Response Rate Limiting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_rrl&#39;: False,
&#39;log_only&#39;: False,
&#39;responses_per_second&#39;: 100,
&#39;slip&#39;: 2,
&#39;window&#39;: 15}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>response_rate_limiting is associated with the field <a href="#legacy-link-#member-dns-use-response-rate-limiting">use_response_rate_limiting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="root-name-server-type">
<h3>root_name_server_type</h3>
<dl class="wapi attribute">
<dt id="member:dns.root_name_server_type">
root_name_server_type</dt>
<dd></dd></dl>

<p>Determines the type of root name servers.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CUSTOM</p></li>
<li><p>INTERNET</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>INTERNET</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>root_name_server_type is associated with the field <a href="#legacy-link-#member-dns-use-root-name-server">use_root_name_server</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rpz-disable-nsdname-nsip">
<h3>rpz_disable_nsdname_nsip</h3>
<dl class="wapi attribute">
<dt id="member:dns.rpz_disable_nsdname_nsip">
rpz_disable_nsdname_nsip</dt>
<dd></dd></dl>

<p>Enables NSDNAME and NSIP resource records from RPZ feeds at
member level.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>rpz_disable_nsdname_nsip is associated with the field <a href="#legacy-link-#member-dns-use-rpz-disable-nsdname-nsip">use_rpz_disable_nsdname_nsip</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rpz-drop-ip-rule-enabled">
<h3>rpz_drop_ip_rule_enabled</h3>
<dl class="wapi attribute">
<dt id="member:dns.rpz_drop_ip_rule_enabled">
rpz_drop_ip_rule_enabled</dt>
<dd></dd></dl>

<p>Enables the appliance to ignore RPZ-IP triggers with prefix lengths
less than the specified minimum prefix length.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>rpz_drop_ip_rule_enabled is associated with the field <a href="#legacy-link-#member-dns-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rpz-drop-ip-rule-min-prefix-length-ipv4">
<h3>rpz_drop_ip_rule_min_prefix_length_ipv4</h3>
<dl class="wapi attribute">
<dt id="member:dns.rpz_drop_ip_rule_min_prefix_length_ipv4">
rpz_drop_ip_rule_min_prefix_length_ipv4</dt>
<dd></dd></dl>

<p>The minimum prefix length for IPv4 RPZ-IP triggers. The appliance
ignores RPZ-IP triggers with prefix lengths less than the specified
minimum IPv4 prefix length.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>29</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>rpz_drop_ip_rule_min_prefix_length_ipv4 is associated with the field <a href="#legacy-link-#member-dns-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rpz-drop-ip-rule-min-prefix-length-ipv6">
<h3>rpz_drop_ip_rule_min_prefix_length_ipv6</h3>
<dl class="wapi attribute">
<dt id="member:dns.rpz_drop_ip_rule_min_prefix_length_ipv6">
rpz_drop_ip_rule_min_prefix_length_ipv6</dt>
<dd></dd></dl>

<p>The minimum prefix length for IPv6 RPZ-IP triggers. The appliance
ignores RPZ-IP triggers with prefix lengths less than the specified
minimum IPv6 prefix length.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>112</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>rpz_drop_ip_rule_min_prefix_length_ipv6 is associated with the field <a href="#legacy-link-#member-dns-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rpz-qname-wait-recurse">
<h3>rpz_qname_wait_recurse</h3>
<dl class="wapi attribute">
<dt id="member:dns.rpz_qname_wait_recurse">
rpz_qname_wait_recurse</dt>
<dd></dd></dl>

<p>The flag that indicates whether recursive RPZ lookups are enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>rpz_qname_wait_recurse is associated with the field <a href="#legacy-link-#member-dns-use-rpz-qname-wait-recurse">use_rpz_qname_wait_recurse</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="serial-query-rate">
<h3>serial_query_rate</h3>
<dl class="wapi attribute">
<dt id="member:dns.serial_query_rate">
serial_query_rate</dt>
<dd></dd></dl>

<p>The number of maximum concurrent SOA queries per second for the member.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>20</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>serial_query_rate is associated with the field <a href="#legacy-link-#member-dns-use-serial-query-rate">use_serial_query_rate</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="server-id-directive">
<h3>server_id_directive</h3>
<dl class="wapi attribute">
<dt id="member:dns.server_id_directive">
server_id_directive</dt>
<dd></dd></dl>

<p>The value of the server-id directive for BIND and Unbound DNS.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>HOSTNAME</p></li>
<li><p>NONE</p></li>
<li><p>USER_DEFINED</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>server_id_directive is associated with the field <a href="#legacy-link-#member-dns-use-server-id-directive">use_server_id_directive</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="server-id-directive-string">
<h3>server_id_directive_string</h3>
<dl class="wapi attribute">
<dt id="member:dns.server_id_directive_string">
server_id_directive_string</dt>
<dd></dd></dl>

<p>The value of the user-defined hostname directive for BIND DNS.
To enable user-defined hostname directive, you must set the
bind_hostname_directive to “USER_DEFINED”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="skip-in-grid-rpz-queries">
<h3>skip_in_grid_rpz_queries</h3>
<dl class="wapi attribute">
<dt id="member:dns.skip_in_grid_rpz_queries">
skip_in_grid_rpz_queries</dt>
<dd></dd></dl>

<p>Determines if RPZ rules are applied to queries originated from this
member and received by other Grid members.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="sortlist">
<h3>sortlist</h3>
<dl class="wapi attribute">
<dt id="member:dns.sortlist">
sortlist</dt>
<dd></dd></dl>

<p>A sort list determines the order of addresses in responses made to
DNS queries. This setting overrides Grid sort list settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNS Sortlist</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>sortlist is associated with the field <a href="#legacy-link-#member-dns-use-sortlist">use_sortlist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="store-locally">
<h3>store_locally</h3>
<dl class="wapi attribute">
<dt id="member:dns.store_locally">
store_locally</dt>
<dd></dd></dl>

<p>The flag that indicates whether the storage of query capture reports
on the appliance is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="syslog-facility">
<h3>syslog_facility</h3>
<dl class="wapi attribute">
<dt id="member:dns.syslog_facility">
syslog_facility</dt>
<dd></dd></dl>

<p>The syslog facility. This is the location on the syslog server
to which you want to sort the DNS logging messages. This setting
overrides the Grid logging facility settings.</p>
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
<p>syslog_facility is associated with the field <a href="#legacy-link-#member-dns-use-syslog-facility">use_syslog_facility</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="tcp-idle-timeout">
<h3>tcp_idle_timeout</h3>
<dl class="wapi attribute">
<dt id="member:dns.tcp_idle_timeout">
tcp_idle_timeout</dt>
<dd></dd></dl>

<p>TCP Idle timeout for DNS over TLS connections.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="tls-session-duration">
<h3>tls_session_duration</h3>
<dl class="wapi attribute">
<dt id="member:dns.tls_session_duration">
tls_session_duration</dt>
<dd></dd></dl>

<p>DNS over TLS sessions duration.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>60</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="transfer-excluded-servers">
<h3>transfer_excluded_servers</h3>
<dl class="wapi attribute">
<dt id="member:dns.transfer_excluded_servers">
transfer_excluded_servers</dt>
<dd></dd></dl>

<p>Excludes specified DNS servers during zone transfers.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>transfer_excluded_servers is associated with the field <a href="#legacy-link-#member-dns-use-zone-transfer-format">use_zone_transfer_format</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="transfer-format">
<h3>transfer_format</h3>
<dl class="wapi attribute">
<dt id="member:dns.transfer_format">
transfer_format</dt>
<dd></dd></dl>

<p>The BIND format for a zone transfer. This provides tracking
capabilities for single or multiple transfers and their associated
servers.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>MANY_ANSWERS</p></li>
<li><p>ONE_ANSWER</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>MANY_ANSWERS</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>transfer_format is associated with the field <a href="#legacy-link-#member-dns-use-zone-transfer-format">use_zone_transfer_format</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="transfers-in">
<h3>transfers_in</h3>
<dl class="wapi attribute">
<dt id="member:dns.transfers_in">
transfers_in</dt>
<dd></dd></dl>

<p>The number of maximum concurrent transfers for the member.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>transfers_in is associated with the field <a href="#legacy-link-#member-dns-use-transfers-in">use_transfers_in</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="transfers-out">
<h3>transfers_out</h3>
<dl class="wapi attribute">
<dt id="member:dns.transfers_out">
transfers_out</dt>
<dd></dd></dl>

<p>The number of maximum outbound concurrent zone transfers for the
member.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>transfers_out is associated with the field <a href="#legacy-link-#member-dns-use-transfers-out">use_transfers_out</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="transfers-per-ns">
<h3>transfers_per_ns</h3>
<dl class="wapi attribute">
<dt id="member:dns.transfers_per_ns">
transfers_per_ns</dt>
<dd></dd></dl>

<p>The number of maximum concurrent transfers per member for the member.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>2</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>transfers_per_ns is associated with the field <a href="#legacy-link-#member-dns-use-transfers-per-ns">use_transfers_per_ns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="upstream-address-family-preference">
<h3>upstream_address_family_preference</h3>
<dl class="wapi attribute">
<dt id="member:dns.upstream_address_family_preference">
upstream_address_family_preference</dt>
<dd></dd></dl>

<p>Upstream address family preference when dual mode is configured.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ANY</p></li>
<li><p>IPV4</p></li>
<li><p>IPV6</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>ANY</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-add-client-ip-mac-options">
<h3>use_add_client_ip_mac_options</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_add_client_ip_mac_options">
use_add_client_ip_mac_options</dt>
<dd></dd></dl>

<p>Use flag for: add_client_ip_mac_options</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-allow-query">
<h3>use_allow_query</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_allow_query">
use_allow_query</dt>
<dd></dd></dl>

<p>Use flag for: allow_query</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-allow-transfer">
<h3>use_allow_transfer</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_allow_transfer">
use_allow_transfer</dt>
<dd></dd></dl>

<p>Use flag for: allow_transfer</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-attack-mitigation">
<h3>use_attack_mitigation</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_attack_mitigation">
use_attack_mitigation</dt>
<dd></dd></dl>

<p>Use flag for: attack_mitigation</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-auto-blackhole">
<h3>use_auto_blackhole</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_auto_blackhole">
use_auto_blackhole</dt>
<dd></dd></dl>

<p>Use flag for: auto_blackhole</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-bind-hostname-directive">
<h3>use_bind_hostname_directive</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_bind_hostname_directive">
use_bind_hostname_directive</dt>
<dd></dd></dl>

<p>Use flag for: bind_hostname_directive</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-blackhole">
<h3>use_blackhole</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_blackhole">
use_blackhole</dt>
<dd></dd></dl>

<p>Use flag for: enable_blackhole</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-blacklist">
<h3>use_blacklist</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_blacklist">
use_blacklist</dt>
<dd></dd></dl>

<p>Use flag for: blackhole_list
, blacklist_action, blacklist_log_query, blacklist_redirect_addresses, blacklist_redirect_ttl, blacklist_rulesets, enable_blacklist</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-capture-dns-queries-on-all-domains">
<h3>use_capture_dns_queries_on_all_domains</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_capture_dns_queries_on_all_domains">
use_capture_dns_queries_on_all_domains</dt>
<dd></dd></dl>

<p>Use flag for: capture_dns_queries_on_all_domains</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-copy-client-ip-mac-options">
<h3>use_copy_client_ip_mac_options</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_copy_client_ip_mac_options">
use_copy_client_ip_mac_options</dt>
<dd></dd></dl>

<p>Use flag for: copy_client_ip_mac_options</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-copy-xfer-to-notify">
<h3>use_copy_xfer_to_notify</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_copy_xfer_to_notify">
use_copy_xfer_to_notify</dt>
<dd></dd></dl>

<p>Use flag for: copy_xfer_to_notify</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-disable-edns">
<h3>use_disable_edns</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_disable_edns">
use_disable_edns</dt>
<dd></dd></dl>

<p>Use flag for: disable_edns</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-dns64">
<h3>use_dns64</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_dns64">
use_dns64</dt>
<dd></dd></dl>

<p>Use flag for: enable_dns64
, dns64_groups</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-dns-cache-acceleration-ttl">
<h3>use_dns_cache_acceleration_ttl</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_dns_cache_acceleration_ttl">
use_dns_cache_acceleration_ttl</dt>
<dd></dd></dl>

<p>Use flag for: dns_cache_acceleration_ttl</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-dns-health-check">
<h3>use_dns_health_check</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_dns_health_check">
use_dns_health_check</dt>
<dd></dd></dl>

<p>Use flag for: dns_health_check_domain_list
, dns_health_check_recursion_flag, dns_health_check_anycast_control, enable_dns_health_check, dns_health_check_interval, dns_health_check_timeout, dns_health_check_retries</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-dnssec">
<h3>use_dnssec</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_dnssec">
use_dnssec</dt>
<dd></dd></dl>

<p>Use flag for: dnssec_enabled
, dnssec_expired_signatures_enabled, dnssec_validation_enabled, dnssec_trusted_keys</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-dnstap-setting">
<h3>use_dnstap_setting</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_dnstap_setting">
use_dnstap_setting</dt>
<dd></dd></dl>

<p>Use flag for: enable_dnstap_queries
, enable_dnstap_responses, enable_dnstap_violations_tls, dnstap_setting</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-dtc-dns-queries-specific-behavior">
<h3>use_dtc_dns_queries_specific_behavior</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_dtc_dns_queries_specific_behavior">
use_dtc_dns_queries_specific_behavior</dt>
<dd></dd></dl>

<p>Use flag for: dtc_dns_queries_specific_behavior</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-dtc-edns-prefer-client-subnet">
<h3>use_dtc_edns_prefer_client_subnet</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_dtc_edns_prefer_client_subnet">
use_dtc_edns_prefer_client_subnet</dt>
<dd></dd></dl>

<p>Use flag for: dtc_edns_prefer_client_subnet</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-edns-udp-size">
<h3>use_edns_udp_size</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_edns_udp_size">
use_edns_udp_size</dt>
<dd></dd></dl>

<p>Use flag for: edns_udp_size</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-capture-dns">
<h3>use_enable_capture_dns</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_enable_capture_dns">
use_enable_capture_dns</dt>
<dd></dd></dl>

<p>Use flag for: enable_capture_dns_queries
, enable_capture_dns_responses</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-excluded-domain-names">
<h3>use_enable_excluded_domain_names</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_enable_excluded_domain_names">
use_enable_excluded_domain_names</dt>
<dd></dd></dl>

<p>Use flag for: enable_excluded_domain_names</p>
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
<dt id="member:dns.use_enable_gss_tsig">
use_enable_gss_tsig</dt>
<dd></dd></dl>

<p>Use flag for: enable_gss_tsig</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-enable-query-rewrite">
<h3>use_enable_query_rewrite</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_enable_query_rewrite">
use_enable_query_rewrite</dt>
<dd></dd></dl>

<p>Use flag for: enable_query_rewrite</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-filter-aaaa">
<h3>use_filter_aaaa</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_filter_aaaa">
use_filter_aaaa</dt>
<dd></dd></dl>

<p>Use flag for: filter_aaaa
, filter_aaaa_list</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-fixed-rrset-order-fqdns">
<h3>use_fixed_rrset_order_fqdns</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_fixed_rrset_order_fqdns">
use_fixed_rrset_order_fqdns</dt>
<dd></dd></dl>

<p>Use flag for: fixed_rrset_order_fqdns
, enable_fixed_rrset_order_fqdns</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-forward-updates">
<h3>use_forward_updates</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_forward_updates">
use_forward_updates</dt>
<dd></dd></dl>

<p>Use flag for: forward_updates</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-forwarders">
<h3>use_forwarders</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_forwarders">
use_forwarders</dt>
<dd></dd></dl>

<p>Use flag for: forwarders
, forward_only</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ftc">
<h3>use_ftc</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_ftc">
use_ftc</dt>
<dd></dd></dl>

<p>Use flag for: enable_ftc
, ftc_expired_record_ttl, ftc_expired_record_timeout</p>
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
<dt id="member:dns.use_gss_tsig_keys">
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
<section id="use-lan2-ipv6-port">
<h3>use_lan2_ipv6_port</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_lan2_ipv6_port">
use_lan2_ipv6_port</dt>
<dd></dd></dl>

<p>Determines if the DNS service on the IPv6 LAN2 port is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-lan2-port">
<h3>use_lan2_port</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_lan2_port">
use_lan2_port</dt>
<dd></dd></dl>

<p>Determines if the DNS service on the LAN2 port is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-lan-ipv6-port">
<h3>use_lan_ipv6_port</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_lan_ipv6_port">
use_lan_ipv6_port</dt>
<dd></dd></dl>

<p>Determines if the DNS service on the IPv6 LAN port is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-lan-port">
<h3>use_lan_port</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_lan_port">
use_lan_port</dt>
<dd></dd></dl>

<p>Determines the status of the use of DNS services on the IPv4 LAN1 port.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-logging-categories">
<h3>use_logging_categories</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_logging_categories">
use_logging_categories</dt>
<dd></dd></dl>

<p>Use flag for: logging_categories</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-max-cache-ttl">
<h3>use_max_cache_ttl</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_max_cache_ttl">
use_max_cache_ttl</dt>
<dd></dd></dl>

<p>Use flag for: max_cache_ttl</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-max-cached-lifetime">
<h3>use_max_cached_lifetime</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_max_cached_lifetime">
use_max_cached_lifetime</dt>
<dd></dd></dl>

<p>Use flag for: max_cached_lifetime</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-max-ncache-ttl">
<h3>use_max_ncache_ttl</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_max_ncache_ttl">
use_max_ncache_ttl</dt>
<dd></dd></dl>

<p>Use flag for: max_ncache_ttl</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-max-udp-size">
<h3>use_max_udp_size</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_max_udp_size">
use_max_udp_size</dt>
<dd></dd></dl>

<p>Use flag for: max_udp_size</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-mgmt-ipv6-port">
<h3>use_mgmt_ipv6_port</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_mgmt_ipv6_port">
use_mgmt_ipv6_port</dt>
<dd></dd></dl>

<p>Determines if the DNS services on the IPv6 MGMT port is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-mgmt-port">
<h3>use_mgmt_port</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_mgmt_port">
use_mgmt_port</dt>
<dd></dd></dl>

<p>Determines if the DNS services on the MGMT port is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-notify-delay">
<h3>use_notify_delay</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_notify_delay">
use_notify_delay</dt>
<dd></dd></dl>

<p>Use flag for: notify_delay</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-nxdomain-redirect">
<h3>use_nxdomain_redirect</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_nxdomain_redirect">
use_nxdomain_redirect</dt>
<dd></dd></dl>

<p>Use flag for: nxdomain_redirect
, nxdomain_redirect_addresses, nxdomain_redirect_addresses_v6, nxdomain_redirect_ttl, nxdomain_log_query, nxdomain_rulesets</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-record-name-policy">
<h3>use_record_name_policy</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_record_name_policy">
use_record_name_policy</dt>
<dd></dd></dl>

<p>Use flag for: record_name_policy</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-recursive-client-limit">
<h3>use_recursive_client_limit</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_recursive_client_limit">
use_recursive_client_limit</dt>
<dd></dd></dl>

<p>Use flag for: recursive_client_limit</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-recursive-query-setting">
<h3>use_recursive_query_setting</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_recursive_query_setting">
use_recursive_query_setting</dt>
<dd></dd></dl>

<p>Use flag for: allow_recursive_query
, recursive_query_list</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-resolver-query-timeout">
<h3>use_resolver_query_timeout</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_resolver_query_timeout">
use_resolver_query_timeout</dt>
<dd></dd></dl>

<p>Use flag for: resolver_query_timeout</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-response-rate-limiting">
<h3>use_response_rate_limiting</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_response_rate_limiting">
use_response_rate_limiting</dt>
<dd></dd></dl>

<p>Use flag for: response_rate_limiting</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-root-name-server">
<h3>use_root_name_server</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_root_name_server">
use_root_name_server</dt>
<dd></dd></dl>

<p>Use flag for: root_name_server_type
, custom_root_name_servers, use_root_server_for_all_views</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-root-server-for-all-views">
<h3>use_root_server_for_all_views</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_root_server_for_all_views">
use_root_server_for_all_views</dt>
<dd></dd></dl>

<p>Determines if root name servers should be applied to all views or
only to Default view.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>use_root_server_for_all_views is associated with the field <a href="#legacy-link-#member-dns-use-root-name-server">use_root_name_server</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-rpz-disable-nsdname-nsip">
<h3>use_rpz_disable_nsdname_nsip</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_rpz_disable_nsdname_nsip">
use_rpz_disable_nsdname_nsip</dt>
<dd></dd></dl>

<p>Use flag for: rpz_disable_nsdname_nsip</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-rpz-drop-ip-rule">
<h3>use_rpz_drop_ip_rule</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_rpz_drop_ip_rule">
use_rpz_drop_ip_rule</dt>
<dd></dd></dl>

<p>Use flag for: rpz_drop_ip_rule_enabled
, rpz_drop_ip_rule_min_prefix_length_ipv4, rpz_drop_ip_rule_min_prefix_length_ipv6</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-rpz-qname-wait-recurse">
<h3>use_rpz_qname_wait_recurse</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_rpz_qname_wait_recurse">
use_rpz_qname_wait_recurse</dt>
<dd></dd></dl>

<p>Use flag for: rpz_qname_wait_recurse</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-serial-query-rate">
<h3>use_serial_query_rate</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_serial_query_rate">
use_serial_query_rate</dt>
<dd></dd></dl>

<p>Use flag for: serial_query_rate</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-server-id-directive">
<h3>use_server_id_directive</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_server_id_directive">
use_server_id_directive</dt>
<dd></dd></dl>

<p>Use flag for: server_id_directive</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-sortlist">
<h3>use_sortlist</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_sortlist">
use_sortlist</dt>
<dd></dd></dl>

<p>Use flag for: sortlist</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-source-ports">
<h3>use_source_ports</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_source_ports">
use_source_ports</dt>
<dd></dd></dl>

<p>Use flag for: enable_notify_source_port
, notify_source_port, enable_query_source_port, query_source_port</p>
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
<dt id="member:dns.use_syslog_facility">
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
<section id="use-transfers-in">
<h3>use_transfers_in</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_transfers_in">
use_transfers_in</dt>
<dd></dd></dl>

<p>Use flag for: transfers_in</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-transfers-out">
<h3>use_transfers_out</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_transfers_out">
use_transfers_out</dt>
<dd></dd></dl>

<p>Use flag for: transfers_out</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-transfers-per-ns">
<h3>use_transfers_per_ns</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_transfers_per_ns">
use_transfers_per_ns</dt>
<dd></dd></dl>

<p>Use flag for: transfers_per_ns</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-update-setting">
<h3>use_update_setting</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_update_setting">
use_update_setting</dt>
<dd></dd></dl>

<p>Use flag for: allow_update
, allow_gss_tsig_zone_updates</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-zone-transfer-format">
<h3>use_zone_transfer_format</h3>
<dl class="wapi attribute">
<dt id="member:dns.use_zone_transfer_format">
use_zone_transfer_format</dt>
<dd></dd></dl>

<p>Use flag for: transfer_excluded_servers
, transfer_format</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="views">
<h3>views</h3>
<dl class="wapi attribute">
<dt id="member:dns.views">
views</dt>
<dd></dd></dl>

<p>The list of views associated with this member.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="clear-dns-cache">
<h3>clear_dns_cache</h3>
<p>This function is used to clear DNS cache. It clears the entire cache
or removes one specified domain from the named cache.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>clear_full_tree</strong> ( Bool. )
Determines whether the function clears the given domain as well as all
the names under it.
The default value is “False”.</p>
<p><strong>domain</strong> ( String. )
The domain name to be cleared from the DNS cache. If no domain name is
specified, then the entire cache is cleared.
The default value is “None”.</p>
<p><strong>view</strong> ( String. )
The DNS view on which the operation is performed.</p>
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
<tr class="row-even"><td><p>add_client_ip_mac_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>additional_ip_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>additional_ip_list_struct</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_gss_tsig_zone_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_query</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_recursive_query</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_transfer</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_update</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>anonymize_response_logging</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>atc_fwd_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>attack_mitigation</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_blackhole</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>auto_create_a_and_ptr_for_lan2</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>auto_create_aaaa_and_ipv6ptr_for_lan2</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>auto_sort_views</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bind_check_names_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>bind_hostname_directive</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bind_hostname_directive_fqdn</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>blackhole_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>blacklist_action</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>blacklist_log_query</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>blacklist_redirect_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>blacklist_redirect_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>blacklist_rulesets</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>capture_dns_queries_on_all_domains</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>check_names_for_ddns_and_zone_transfer</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>copy_client_ip_mac_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>copy_xfer_to_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>custom_root_name_servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable_edns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns64_groups</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_cache_acceleration_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_cache_acceleration_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_health_check_anycast_control</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_health_check_domain_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_health_check_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_health_check_recursion_flag</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_health_check_retries</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_health_check_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_notify_transfer_source</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_notify_transfer_source_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_over_tls_service</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_query_capture_file_time_limit</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_query_source_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_query_source_interface</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_view_address_settings</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_blacklist_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_dns64_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_expired_signatures_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_negative_trust_anchors</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_nxdomain_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_rpz_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_trusted_keys</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_validation_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnstap_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>doh_https_session_duration</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>doh_service</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>domains_to_capture_dns_queries</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dtc_dns_queries_specific_behavior</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dtc_edns_prefer_client_subnet</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dtc_health_source</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dtc_health_source_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>edns_udp_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_blackhole</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_blacklist</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_capture_dns_queries</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_capture_dns_responses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dns64</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dns_cache_acceleration</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dns_health_check</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dnstap_queries</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dnstap_responses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dnstap_violations_tls</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_excluded_domain_names</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_fixed_rrset_order_fqdns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_ftc</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_notify_source_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_query_rewrite</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_query_source_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>excluded_domain_names</p></td>
<td><p>[String]</p></td>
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
<tr class="row-even"><td><p>file_transfer_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>filter_aaaa</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>filter_aaaa_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>fixed_rrset_order_fqdns</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>forward_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>forward_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>forwarders</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ftc_expired_record_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ftc_expired_record_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>glue_record_addresses</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>gss_tsig_keys</p></td>
<td><p>[obj]</p></td>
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
<tr class="row-even"><td><p>ipv4addr</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_glue_record_addresses</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6addr</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>logging_categories</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_cache_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_cached_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_ncache_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_udp_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>minimal_resp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>notify_delay</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>notify_source_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nxdomain_log_query</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nxdomain_redirect</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nxdomain_redirect_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nxdomain_redirect_addresses_v6</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nxdomain_redirect_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nxdomain_rulesets</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>query_source_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>record_name_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>recursive_client_limit</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>recursive_query_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>recursive_resolver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>resolver_query_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>response_rate_limiting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>root_name_server_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_disable_nsdname_nsip</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_drop_ip_rule_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_drop_ip_rule_min_prefix_length_ipv4</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_drop_ip_rule_min_prefix_length_ipv6</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_qname_wait_recurse</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>serial_query_rate</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>server_id_directive</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>server_id_directive_string</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>skip_in_grid_rpz_queries</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>sortlist</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>store_locally</p></td>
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
<tr class="row-odd"><td><p>tcp_idle_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>tls_session_duration</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>transfer_excluded_servers</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>transfer_format</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>transfers_in</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>transfers_out</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>transfers_per_ns</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>upstream_address_family_preference</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_add_client_ip_mac_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_allow_query</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_allow_transfer</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_attack_mitigation</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_auto_blackhole</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_bind_hostname_directive</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_blackhole</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_blacklist</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_capture_dns_queries_on_all_domains</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_copy_client_ip_mac_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_copy_xfer_to_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_disable_edns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dns64</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_dns_cache_acceleration_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dns_health_check</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_dnssec</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dnstap_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_dtc_dns_queries_specific_behavior</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dtc_edns_prefer_client_subnet</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_edns_udp_size</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_capture_dns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_excluded_domain_names</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_gss_tsig</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_query_rewrite</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_filter_aaaa</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_fixed_rrset_order_fqdns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_forward_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_forwarders</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ftc</p></td>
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
<tr class="row-odd"><td><p>use_lan2_ipv6_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_lan2_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_lan_ipv6_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_lan_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_logging_categories</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_max_cache_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_max_cached_lifetime</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_max_ncache_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_max_udp_size</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_mgmt_ipv6_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_mgmt_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_notify_delay</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_nxdomain_redirect</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_record_name_policy</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_recursive_client_limit</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_recursive_query_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_resolver_query_timeout</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_response_rate_limiting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_root_name_server</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_root_server_for_all_views</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_rpz_disable_nsdname_nsip</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_rpz_drop_ip_rule</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_rpz_qname_wait_recurse</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_serial_query_rate</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_server_id_directive</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_sortlist</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_source_ports</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_syslog_facility</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_transfers_in</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_transfers_out</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_transfers_per_ns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_update_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_zone_transfer_format</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>views</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
