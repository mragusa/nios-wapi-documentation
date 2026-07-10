---
layout: "layouts/object.njk"
title: "grid:dns : Grid DNS properties object."
objectName: "grid:dns"
objectTitle: "Grid DNS properties object"
description: "This object supports DNS service management and configuration such as time-to-live (TTL) settings, zone transfers, queries, root name servers, dynamic updates, sort lists, Transaction Signatures (TSIG) for DNS and others, all at the grid level. The service configurations of a grid are inherited by all members, zones, and networks unless you specifically override them for selected members, zones, and networks. For this reason, it is recommended that you configure services at the grid level before configuring member, zone and network services."
sourcePath: "current/10.113.21.71/wapidoc/objects/grid.dns.html"
permalink: "/reference/objects/grid-dns/index.html"
---

## Purpose

This object supports DNS service management and configuration such as time-to-live (TTL) settings, zone transfers, queries, root name servers, dynamic updates, sort lists, Transaction Signatures (TSIG) for DNS and others, all at the grid level. The service configurations of a grid are inherited by all members, zones, and networks unless you specifically override them for selected members, zones, and networks. For this reason, it is recommended that you configure services at the grid level before configuring member, zone and network services.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/grid:dns` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/grid:dns` | Not supported for this object. |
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
<button id="tabs-151-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-151-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-151-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-151-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-151-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-151-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-151-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-151-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-151-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-151-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:dns?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-151-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-151-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/grid:dns"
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
<div id="tabs-151-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-151-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:dns?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-151-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-151-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/grid:dns?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "grid:dns/<object-reference>",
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

<section id="grid-dns-grid-dns-properties-object">

<p>This object supports DNS service management and configuration such as
time-to-live (TTL) settings, zone transfers, queries, root name servers,
dynamic updates, sort lists, Transaction Signatures (TSIG) for DNS and
others, all at the grid level. The service configurations of a grid are
inherited by all members, zones, and networks unless you specifically
override them for selected members, zones, and networks. For this reason,
it is recommended that you configure services at the grid level before
configuring member, zone and network services.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to grid:dns are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Grid DNS properties object reference has the following
components:</p>
<ul>
<li><p>The name of the Infoblox Grid to which the DNS properties apply.</p></li>
</ul>
<p>Example: grid:dns/ZG5zLm5ldHdvcmtfdmlldyQxMTk:Infoblox</p>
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
<section id="add-client-ip-mac-options">
<h3>add_client_ip_mac_options</h3>
<dl class="wapi attribute">
<dt id="grid:dns.add_client_ip_mac_options">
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
</section>
<section id="allow-bulkhost-ddns">
<h3>allow_bulkhost_ddns</h3>
<dl class="wapi attribute">
<dt id="grid:dns.allow_bulkhost_ddns">
allow_bulkhost_ddns</dt>
<dd></dd></dl>

<p>Determines if DDNS bulk host is allowed or not.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>REFUSAL</p></li>
<li><p>SUCCESS</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>REFUSAL</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="allow-gss-tsig-zone-updates">
<h3>allow_gss_tsig_zone_updates</h3>
<dl class="wapi attribute">
<dt id="grid:dns.allow_gss_tsig_zone_updates">
allow_gss_tsig_zone_updates</dt>
<dd></dd></dl>

<p>Determines whether GSS-TSIG zone update is enabled for all Grid members.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="allow-query">
<h3>allow_query</h3>
<dl class="wapi attribute">
<dt id="grid:dns.allow_query">
allow_query</dt>
<dd></dd></dl>

<p>Determines if queries from the specified IPv4 or IPv6 addresses and
networks are allowed or not. The appliance can also use Transaction
Signature (TSIG) keys to authenticate the queries.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="allow-recursive-query">
<h3>allow_recursive_query</h3>
<dl class="wapi attribute">
<dt id="grid:dns.allow_recursive_query">
allow_recursive_query</dt>
<dd></dd></dl>

<p>Determines if the responses to recursive queries are enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="allow-transfer">
<h3>allow_transfer</h3>
<dl class="wapi attribute">
<dt id="grid:dns.allow_transfer">
allow_transfer</dt>
<dd></dd></dl>

<p>Determines if zone transfers from specified IPv4 or IPv6 addresses
and networks or transfers from hosts authenticated by Transaction
signature (TSIG) key are allowed or not.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="allow-update">
<h3>allow_update</h3>
<dl class="wapi attribute">
<dt id="grid:dns.allow_update">
allow_update</dt>
<dd></dd></dl>

<p>Determines if dynamic updates from specified IPv4 or IPv6
addresses, networks or from host authenticated by TSIG key are allowed
or not.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="anonymize-response-logging">
<h3>anonymize_response_logging</h3>
<dl class="wapi attribute">
<dt id="grid:dns.anonymize_response_logging">
anonymize_response_logging</dt>
<dd></dd></dl>

<p>Determines if the anonymization
of captured DNS responses is enabled or disabled.</p>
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
<dt id="grid:dns.attack_mitigation">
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
</section>
<section id="auto-blackhole">
<h3>auto_blackhole</h3>
<dl class="wapi attribute">
<dt id="grid:dns.auto_blackhole">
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
</section>
<section id="bind-check-names-policy">
<h3>bind_check_names_policy</h3>
<dl class="wapi attribute">
<dt id="grid:dns.bind_check_names_policy">
bind_check_names_policy</dt>
<dd></dd></dl>

<p>The BIND check names policy, which indicates the action the appliance
takes when it encounters host names that do not comply with the
Strict Hostname Checking policy. This method applies only if the host
name restriction policy is set to “Strict Hostname Checking”.</p>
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
<dt id="grid:dns.bind_hostname_directive">
bind_hostname_directive</dt>
<dd></dd></dl>

<p>The value of the hostname directive for BIND.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>HOSTNAME</p></li>
<li><p>NONE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="blackhole-list">
<h3>blackhole_list</h3>
<dl class="wapi attribute">
<dt id="grid:dns.blackhole_list">
blackhole_list</dt>
<dd></dd></dl>

<p>The list of IPv4 or IPv6 addresses and networks from which DNS
queries are blocked.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="blacklist-action">
<h3>blacklist_action</h3>
<dl class="wapi attribute">
<dt id="grid:dns.blacklist_action">
blacklist_action</dt>
<dd></dd></dl>

<p>The action to perform when a domain name matches the pattern defined
in a rule that is specified by the blacklist ruleset.</p>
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
</section>
<section id="blacklist-log-query">
<h3>blacklist_log_query</h3>
<dl class="wapi attribute">
<dt id="grid:dns.blacklist_log_query">
blacklist_log_query</dt>
<dd></dd></dl>

<p>Determines if blacklist redirection queries are logged or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="blacklist-redirect-addresses">
<h3>blacklist_redirect_addresses</h3>
<dl class="wapi attribute">
<dt id="grid:dns.blacklist_redirect_addresses">
blacklist_redirect_addresses</dt>
<dd></dd></dl>

<p>The IP addresses the appliance includes in the response it sends
in place of a blacklisted IP address.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="blacklist-redirect-ttl">
<h3>blacklist_redirect_ttl</h3>
<dl class="wapi attribute">
<dt id="grid:dns.blacklist_redirect_ttl">
blacklist_redirect_ttl</dt>
<dd></dd></dl>

<p>The TTL value (in seconds) of the synthetic DNS responses that result
from blacklist redirection.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>60</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="blacklist-rulesets">
<h3>blacklist_rulesets</h3>
<dl class="wapi attribute">
<dt id="grid:dns.blacklist_rulesets">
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
</section>
<section id="bulk-host-name-templates">
<h3>bulk_host_name_templates</h3>
<dl class="wapi attribute">
<dt id="grid:dns.bulk_host_name_templates">
bulk_host_name_templates</dt>
<dd></dd></dl>

<p>The list of bulk host name templates.
There are four Infoblox predefined bulk host name templates.
Template Name Template Format
“Four Octets” -$1-$2-$3-$4
“Three Octets” -$2-$3-$4
“Two Octets” -$3-$4
“One Octet” -$4</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">bulkhostnametemplate</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>[{‘template_name’: ‘Four Octets’, ‘template_format’: ‘-$1-$2-$3-$4’, ‘is_grid_default’: True}, {‘template_name’: ‘Three Octets’, ‘template_format’: ‘-$2-$3-$4’, ‘is_grid_default’: False}, {‘template_name’: ‘Two Octets’, ‘template_format’: ‘-$3-$4’, ‘is_grid_default’: False}, {‘template_name’: ‘One Octet’, ‘template_format’: ‘-$4’, ‘is_grid_default’: False}]</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="capture-dns-queries-on-all-domains">
<h3>capture_dns_queries_on_all_domains</h3>
<dl class="wapi attribute">
<dt id="grid:dns.capture_dns_queries_on_all_domains">
capture_dns_queries_on_all_domains</dt>
<dd></dd></dl>

<p>Determines if the capture of DNS queries for
all domains is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="check-names-for-ddns-and-zone-transfer">
<h3>check_names_for_ddns_and_zone_transfer</h3>
<dl class="wapi attribute">
<dt id="grid:dns.check_names_for_ddns_and_zone_transfer">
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
<section id="client-subnet-domains">
<h3>client_subnet_domains</h3>
<dl class="wapi attribute">
<dt id="grid:dns.client_subnet_domains">
client_subnet_domains</dt>
<dd></dd></dl>

<p>The list of zone domain names that are allowed or forbidden for EDNS
client subnet (ECS) recursion.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The client subnet domain structure</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="client-subnet-ipv4-prefix-length">
<h3>client_subnet_ipv4_prefix_length</h3>
<dl class="wapi attribute">
<dt id="grid:dns.client_subnet_ipv4_prefix_length">
client_subnet_ipv4_prefix_length</dt>
<dd></dd></dl>

<p>Default IPv4 Source Prefix-Length used when sending
queries with EDNS client subnet option.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>24</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="client-subnet-ipv6-prefix-length">
<h3>client_subnet_ipv6_prefix_length</h3>
<dl class="wapi attribute">
<dt id="grid:dns.client_subnet_ipv6_prefix_length">
client_subnet_ipv6_prefix_length</dt>
<dd></dd></dl>

<p>Default IPv6 Source Prefix-Length used when sending
queries with EDNS client subnet option.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>56</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="copy-client-ip-mac-options">
<h3>copy_client_ip_mac_options</h3>
<dl class="wapi attribute">
<dt id="grid:dns.copy_client_ip_mac_options">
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
</section>
<section id="copy-xfer-to-notify">
<h3>copy_xfer_to_notify</h3>
<dl class="wapi attribute">
<dt id="grid:dns.copy_xfer_to_notify">
copy_xfer_to_notify</dt>
<dd></dd></dl>

<p>The allowed IPs, from the zone transfer list, added to the also-notify
statement in the named.conf file.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="custom-root-name-servers">
<h3>custom_root_name_servers</h3>
<dl class="wapi attribute">
<dt id="grid:dns.custom_root_name_servers">
custom_root_name_servers</dt>
<dd></dd></dl>

<p>The list of customized root nameserver(s).
You can use Internet root name servers or specify
host names and IP addresses of custom root name servers.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">External Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-force-creation-timestamp-update">
<h3>ddns_force_creation_timestamp_update</h3>
<dl class="wapi attribute">
<dt id="grid:dns.ddns_force_creation_timestamp_update">
ddns_force_creation_timestamp_update</dt>
<dd></dd></dl>

<p>Defines whether creation timestamp of RR should be updated ‘
when DDNS update happens even if there is no change to ‘
the RR.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-principal-group">
<h3>ddns_principal_group</h3>
<dl class="wapi attribute">
<dt id="grid:dns.ddns_principal_group">
ddns_principal_group</dt>
<dd></dd></dl>

<p>The DDNS Principal cluster group name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-principal-tracking">
<h3>ddns_principal_tracking</h3>
<dl class="wapi attribute">
<dt id="grid:dns.ddns_principal_tracking">
ddns_principal_tracking</dt>
<dd></dd></dl>

<p>Determines if the DDNS principal track is enabled
or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-restrict-patterns">
<h3>ddns_restrict_patterns</h3>
<dl class="wapi attribute">
<dt id="grid:dns.ddns_restrict_patterns">
ddns_restrict_patterns</dt>
<dd></dd></dl>

<p>Determines if an option to restrict DDNS update
request based on FQDN patterns is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-restrict-patterns-list">
<h3>ddns_restrict_patterns_list</h3>
<dl class="wapi attribute">
<dt id="grid:dns.ddns_restrict_patterns_list">
ddns_restrict_patterns_list</dt>
<dd></dd></dl>

<p>The unordered list of restriction patterns for an option of to
restrict DDNS updates based on FQDN patterns.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-restrict-protected">
<h3>ddns_restrict_protected</h3>
<dl class="wapi attribute">
<dt id="grid:dns.ddns_restrict_protected">
ddns_restrict_protected</dt>
<dd></dd></dl>

<p>Determines if an option to restrict DDNS update
request to protected resource records is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-restrict-secure">
<h3>ddns_restrict_secure</h3>
<dl class="wapi attribute">
<dt id="grid:dns.ddns_restrict_secure">
ddns_restrict_secure</dt>
<dd></dd></dl>

<p>Determines if DDNS update request for principal other
than target resource record’s principal is restricted.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-restrict-static">
<h3>ddns_restrict_static</h3>
<dl class="wapi attribute">
<dt id="grid:dns.ddns_restrict_static">
ddns_restrict_static</dt>
<dd></dd></dl>

<p>Determines if an option to restrict DDNS update
request to resource records which are marked as ‘STATIC’ is enabled
or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="default-bulk-host-name-template">
<h3>default_bulk_host_name_template</h3>
<dl class="wapi attribute">
<dt id="grid:dns.default_bulk_host_name_template">
default_bulk_host_name_template</dt>
<dd></dd></dl>

<p>Default bulk host name of a Grid DNS.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>Four Octets</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="default-ttl">
<h3>default_ttl</h3>
<dl class="wapi attribute">
<dt id="grid:dns.default_ttl">
default_ttl</dt>
<dd></dd></dl>

<p>The default TTL value of a Grid DNS object. This interval tells the
secondary how long the data can be cached.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>28800</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="disable-edns">
<h3>disable_edns</h3>
<dl class="wapi attribute">
<dt id="grid:dns.disable_edns">
disable_edns</dt>
<dd></dd></dl>

<p>Determines if the EDNS0 support for queries that require recursive
resolution on Grid members is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns64-groups">
<h3>dns64_groups</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dns64_groups">
dns64_groups</dt>
<dd></dd></dl>

<p>The list of DNS64 synthesis groups associated with this Grid
DNS object.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-cache-acceleration-ttl">
<h3>dns_cache_acceleration_ttl</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dns_cache_acceleration_ttl">
dns_cache_acceleration_ttl</dt>
<dd></dd></dl>

<p>The minimum TTL value, in seconds, that a DNS record must have in
order for it to be cached by the DNS Cache Acceleration service.</p>
<p>An integer from 1 to 65000 that represents the TTL in seconds.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-health-check-anycast-control">
<h3>dns_health_check_anycast_control</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dns_health_check_anycast_control">
dns_health_check_anycast_control</dt>
<dd></dd></dl>

<p>Determines if the anycast failure (BFD session down)
is enabled on member failure or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-health-check-domain-list">
<h3>dns_health_check_domain_list</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dns_health_check_domain_list">
dns_health_check_domain_list</dt>
<dd></dd></dl>

<p>The list of domain names for the DNS health check.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-health-check-interval">
<h3>dns_health_check_interval</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dns_health_check_interval">
dns_health_check_interval</dt>
<dd></dd></dl>

<p>The time interval (in seconds) for DNS health check.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>30</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-health-check-recursion-flag">
<h3>dns_health_check_recursion_flag</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dns_health_check_recursion_flag">
dns_health_check_recursion_flag</dt>
<dd></dd></dl>

<p>Determines if the recursive DNS health check is
enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-health-check-retries">
<h3>dns_health_check_retries</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dns_health_check_retries">
dns_health_check_retries</dt>
<dd></dd></dl>

<p>The number of DNS health check retries.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>3</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-health-check-timeout">
<h3>dns_health_check_timeout</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dns_health_check_timeout">
dns_health_check_timeout</dt>
<dd></dd></dl>

<p>The DNS health check timeout interval (in seconds).</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>3</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-query-capture-file-time-limit">
<h3>dns_query_capture_file_time_limit</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dns_query_capture_file_time_limit">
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
<section id="dnssec-blacklist-enabled">
<h3>dnssec_blacklist_enabled</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dnssec_blacklist_enabled">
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
<dt id="grid:dns.dnssec_dns64_enabled">
dnssec_dns64_enabled</dt>
<dd></dd></dl>

<p>Determines if the DNS64 groups for DNSSEC-enabled clients are
enabled or not.</p>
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
<dt id="grid:dns.dnssec_enabled">
dnssec_enabled</dt>
<dd></dd></dl>

<p>Determines if the DNS security extension is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dnssec-expired-signatures-enabled">
<h3>dnssec_expired_signatures_enabled</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dnssec_expired_signatures_enabled">
dnssec_expired_signatures_enabled</dt>
<dd></dd></dl>

<p>Determines when the DNS member accepts expired signatures.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dnssec-key-params">
<h3>dnssec_key_params</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dnssec_key_params">
dnssec_key_params</dt>
<dd></dd></dl>

<p>This structure contains the DNSSEC key parameters for
this zone.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNSSEC Key parameters</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_ksk_auto_rollover&#39;: True,
&#39;ksk_algorithm&#39;: &#39;8&#39;,
&#39;ksk_algorithms&#39;: [{&#39;algorithm&#39;: &#39;RSASHA256&#39;, &#39;size&#39;: 2048}],
&#39;ksk_email_notification_enabled&#39;: False,
&#39;ksk_rollover&#39;: 31536000,
&#39;ksk_rollover_notification_config&#39;: &#39;REQUIRE_MANUAL_INTERVENTION&#39;,
&#39;ksk_size&#39;: 2048,
&#39;ksk_snmp_notification_enabled&#39;: True,
&#39;next_secure_type&#39;: &#39;NSEC3&#39;,
&#39;nsec3_iterations&#39;: 10,
&#39;nsec3_salt_max_length&#39;: 15,
&#39;nsec3_salt_min_length&#39;: 1,
&#39;signature_expiration&#39;: 345600,
&#39;zsk_algorithm&#39;: &#39;8&#39;,
&#39;zsk_algorithms&#39;: [{&#39;algorithm&#39;: &#39;RSASHA256&#39;, &#39;size&#39;: 1024}],
&#39;zsk_rollover&#39;: 2592000,
&#39;zsk_rollover_mechanism&#39;: &#39;PRE_PUBLISH&#39;,
&#39;zsk_size&#39;: 1024}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dnssec-negative-trust-anchors">
<h3>dnssec_negative_trust_anchors</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dnssec_negative_trust_anchors">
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
<dt id="grid:dns.dnssec_nxdomain_enabled">
dnssec_nxdomain_enabled</dt>
<dd></dd></dl>

<p>Determines if the NXDOMAIN rules for DNSSEC-enabled clients
are enabled or not.</p>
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
<dt id="grid:dns.dnssec_rpz_enabled">
dnssec_rpz_enabled</dt>
<dd></dd></dl>

<p>Determines if the RPZ policies for DNSSEC-enabled clients are
enabled or not.</p>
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
<dt id="grid:dns.dnssec_trusted_keys">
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
</section>
<section id="dnssec-validation-enabled">
<h3>dnssec_validation_enabled</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dnssec_validation_enabled">
dnssec_validation_enabled</dt>
<dd></dd></dl>

<p>Determines if the DNS security validation is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dnstap-setting">
<h3>dnstap_setting</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dnstap_setting">
dnstap_setting</dt>
<dd></dd></dl>

<p>The DNSTAP settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNSTAP Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;dnstap_identity&#39;: &#39;Infoblox&#39;,
&#39;dnstap_receiver_port&#39;: 6000,
&#39;dnstap_version&#39;: &#39;1.0&#39;}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="domains-to-capture-dns-queries">
<h3>domains_to_capture_dns_queries</h3>
<dl class="wapi attribute">
<dt id="grid:dns.domains_to_capture_dns_queries">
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
<dt id="grid:dns.dtc_dns_queries_specific_behavior">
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
</section>
<section id="dtc-dnssec-mode">
<h3>dtc_dnssec_mode</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dtc_dnssec_mode">
dtc_dnssec_mode</dt>
<dd></dd></dl>

<p>DTC DNSSEC operation mode.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>SIGNED</p></li>
<li><p>UNSIGNED</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>SIGNED</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dtc-edns-prefer-client-subnet">
<h3>dtc_edns_prefer_client_subnet</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dtc_edns_prefer_client_subnet">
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
</section>
<section id="dtc-scheduled-backup">
<h3>dtc_scheduled_backup</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dtc_scheduled_backup">
dtc_scheduled_backup</dt>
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
&#39;enable&#39;: False,
&#39;hour_of_day&#39;: 3,
&#39;keep_local_copy&#39;: False,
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
<section id="dtc-topology-ea-list">
<h3>dtc_topology_ea_list</h3>
<dl class="wapi attribute">
<dt id="grid:dns.dtc_topology_ea_list">
dtc_topology_ea_list</dt>
<dd></dd></dl>

<p>The DTC topology extensible attribute definition list.
When configuring a DTC topology, users may configure
classification as either “Geographic” or “Extensible Attributes”.
Selecting extensible attributes will replace supported Topology
database labels (Continent, Country, Subdivision, City) with
the names of the selection EA types and provide values extracted
from DHCP Network Container, Network and Range objects with those
extensible attributes.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="edns-udp-size">
<h3>edns_udp_size</h3>
<dl class="wapi attribute">
<dt id="grid:dns.edns_udp_size">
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
</section>
<section id="email">
<h3>email</h3>
<dl class="wapi attribute">
<dt id="grid:dns.email">
email</dt>
<dd></dd></dl>

<p>The email address of a Grid DNS object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-blackhole">
<h3>enable_blackhole</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_blackhole">
enable_blackhole</dt>
<dd></dd></dl>

<p>Determines if the blocking of DNS queries is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-blacklist">
<h3>enable_blacklist</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_blacklist">
enable_blacklist</dt>
<dd></dd></dl>

<p>Determines if a blacklist is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-capture-dns-queries">
<h3>enable_capture_dns_queries</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_capture_dns_queries">
enable_capture_dns_queries</dt>
<dd></dd></dl>

<p>Determines if the capture of DNS queries
is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-capture-dns-responses">
<h3>enable_capture_dns_responses</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_capture_dns_responses">
enable_capture_dns_responses</dt>
<dd></dd></dl>

<p>Determines if the capture of DNS
responses is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-client-subnet-forwarding">
<h3>enable_client_subnet_forwarding</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_client_subnet_forwarding">
enable_client_subnet_forwarding</dt>
<dd></dd></dl>

<p>Determines whether to enable forwarding EDNS client subnet
options to upstream servers.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-client-subnet-recursive">
<h3>enable_client_subnet_recursive</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_client_subnet_recursive">
enable_client_subnet_recursive</dt>
<dd></dd></dl>

<p>Determines whether to enable adding EDNS client subnet options in
recursive resolution. The client_subnet_domains parameter value must
not be empty to enable the enable_client_subnet_recursive parameter.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-delete-associated-ptr">
<h3>enable_delete_associated_ptr</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_delete_associated_ptr">
enable_delete_associated_ptr</dt>
<dd></dd></dl>

<p>Determines if the ability to automatically remove associated
PTR records while deleting A or AAAA records is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-dns64">
<h3>enable_dns64</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_dns64">
enable_dns64</dt>
<dd></dd></dl>

<p>Determines if the DNS64 support is enabled or not.</p>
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
<dt id="grid:dns.enable_dns_health_check">
enable_dns_health_check</dt>
<dd></dd></dl>

<p>Determines if the DNS health check is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-dnstap-queries">
<h3>enable_dnstap_queries</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_dnstap_queries">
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
</section>
<section id="enable-dnstap-responses">
<h3>enable_dnstap_responses</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_dnstap_responses">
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
</section>
<section id="enable-dnstap-violations-tls">
<h3>enable_dnstap_violations_tls</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_dnstap_violations_tls">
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
</section>
<section id="enable-excluded-domain-names">
<h3>enable_excluded_domain_names</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_excluded_domain_names">
enable_excluded_domain_names</dt>
<dd></dd></dl>

<p>Determines if excluding domain names from captured
DNS queries and responses is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-fixed-rrset-order-fqdns">
<h3>enable_fixed_rrset_order_fqdns</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_fixed_rrset_order_fqdns">
enable_fixed_rrset_order_fqdns</dt>
<dd></dd></dl>

<p>Determines if the fixed RRset order FQDN is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-ftc">
<h3>enable_ftc</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_ftc">
enable_ftc</dt>
<dd></dd></dl>

<p>Determines whether Fault Tolerant Caching (FTC) is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-gss-tsig">
<h3>enable_gss_tsig</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_gss_tsig">
enable_gss_tsig</dt>
<dd></dd></dl>

<p>Determines whether all appliances in the Grid are enabled to receive
GSS-TSIG authenticated updates from DNS clients.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-host-rrset-order">
<h3>enable_host_rrset_order</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_host_rrset_order">
enable_host_rrset_order</dt>
<dd></dd></dl>

<p>Determines if the host RRset order is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-hsm-signing">
<h3>enable_hsm_signing</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_hsm_signing">
enable_hsm_signing</dt>
<dd></dd></dl>

<p>Determines whether Hardware Security Modules (HSMs) are enabled for
key generation and signing. Note, that you must configure the HSM
group with at least one enabled HSM.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-notify-source-port">
<h3>enable_notify_source_port</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_notify_source_port">
enable_notify_source_port</dt>
<dd></dd></dl>

<p>Determines if the notify source port at the Grid Level is enabled
or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-query-rewrite">
<h3>enable_query_rewrite</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_query_rewrite">
enable_query_rewrite</dt>
<dd></dd></dl>

<p>Determines if the DNS query rewrite is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-query-source-port">
<h3>enable_query_source_port</h3>
<dl class="wapi attribute">
<dt id="grid:dns.enable_query_source_port">
enable_query_source_port</dt>
<dd></dd></dl>

<p>Determines if the query source port at the Grid Level is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="excluded-domain-names">
<h3>excluded_domain_names</h3>
<dl class="wapi attribute">
<dt id="grid:dns.excluded_domain_names">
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
<section id="expire-after">
<h3>expire_after</h3>
<dl class="wapi attribute">
<dt id="grid:dns.expire_after">
expire_after</dt>
<dd></dd></dl>

<p>The expiration time of a Grid DNS object.
If the secondary DNS server fails to contact the primary server
for the specified interval, the secondary server stops giving
out answers about the zone because the zone data is too old to
be useful.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>2419200</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="file-transfer-setting">
<h3>file_transfer_setting</h3>
<dl class="wapi attribute">
<dt id="grid:dns.file_transfer_setting">
file_transfer_setting</dt>
<dd></dd></dl>

<p>The DNS capture file transfer settings.Include the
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
<dt id="grid:dns.filter_aaaa">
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
</section>
<section id="filter-aaaa-list">
<h3>filter_aaaa_list</h3>
<dl class="wapi attribute">
<dt id="grid:dns.filter_aaaa_list">
filter_aaaa_list</dt>
<dd></dd></dl>

<p>The list of IPv4 addresses and networks from which queries
are received. AAAA filtering is applied to these addresses.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Address ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="fixed-rrset-order-fqdns">
<h3>fixed_rrset_order_fqdns</h3>
<dl class="wapi attribute">
<dt id="grid:dns.fixed_rrset_order_fqdns">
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
</section>
<section id="forward-only">
<h3>forward_only</h3>
<dl class="wapi attribute">
<dt id="grid:dns.forward_only">
forward_only</dt>
<dd></dd></dl>

<p>Determines if member sends queries to forwarders only.
When the value is “true”, the member sends queries
to forwarders only, and not to other internal or Internet root servers.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="forward-updates">
<h3>forward_updates</h3>
<dl class="wapi attribute">
<dt id="grid:dns.forward_updates">
forward_updates</dt>
<dd></dd></dl>

<p>Determines if secondary servers is allowed to forward updates
to the DNS server or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="forwarders">
<h3>forwarders</h3>
<dl class="wapi attribute">
<dt id="grid:dns.forwarders">
forwarders</dt>
<dd></dd></dl>

<p>The forwarders for the member. A forwarder is essentially a name
server to which other name servers first send all of their
off-site queries. The forwarder builds up a cache of information,
avoiding the need for the other name servers to send queries
off-site.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ftc-expired-record-timeout">
<h3>ftc_expired_record_timeout</h3>
<dl class="wapi attribute">
<dt id="grid:dns.ftc_expired_record_timeout">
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
</section>
<section id="ftc-expired-record-ttl">
<h3>ftc_expired_record_ttl</h3>
<dl class="wapi attribute">
<dt id="grid:dns.ftc_expired_record_ttl">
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
</section>
<section id="gen-eadb-from-hosts">
<h3>gen_eadb_from_hosts</h3>
<dl class="wapi attribute">
<dt id="grid:dns.gen_eadb_from_hosts">
gen_eadb_from_hosts</dt>
<dd></dd></dl>

<p>Flag for taking EA values from IPAM Hosts into consideration for the
DTC topology EA database.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="gen-eadb-from-network-containers">
<h3>gen_eadb_from_network_containers</h3>
<dl class="wapi attribute">
<dt id="grid:dns.gen_eadb_from_network_containers">
gen_eadb_from_network_containers</dt>
<dd></dd></dl>

<p>Flag for taking EA values from IPAM Network Containers into
consideration for the DTC topology EA database.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="gen-eadb-from-networks">
<h3>gen_eadb_from_networks</h3>
<dl class="wapi attribute">
<dt id="grid:dns.gen_eadb_from_networks">
gen_eadb_from_networks</dt>
<dd></dd></dl>

<p>Flag for taking EA values from IPAM Network into consideration for the
DTC topology EA database.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="gen-eadb-from-ranges">
<h3>gen_eadb_from_ranges</h3>
<dl class="wapi attribute">
<dt id="grid:dns.gen_eadb_from_ranges">
gen_eadb_from_ranges</dt>
<dd></dd></dl>

<p>Flag for taking EA values from IPAM Ranges into consideration for the
DTC topology EA database.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="gss-tsig-keys">
<h3>gss_tsig_keys</h3>
<dl class="wapi attribute">
<dt id="grid:dns.gss_tsig_keys">
gss_tsig_keys</dt>
<dd></dd></dl>

<p>The list of GSS-TSIG keys for a Grid DNS object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">kerberoskey</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="last-queried-acl">
<h3>last_queried_acl</h3>
<dl class="wapi attribute">
<dt id="grid:dns.last_queried_acl">
last_queried_acl</dt>
<dd></dd></dl>

<p>Determines last queried ACL for the specified IPv4 or
IPv6 addresses and networks in scavenging settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Address ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="logging-categories">
<h3>logging_categories</h3>
<dl class="wapi attribute">
<dt id="grid:dns.logging_categories">
logging_categories</dt>
<dd></dd></dl>

<p>The logging categories.</p>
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
</section>
<section id="max-cache-ttl">
<h3>max_cache_ttl</h3>
<dl class="wapi attribute">
<dt id="grid:dns.max_cache_ttl">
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
</section>
<section id="max-cached-lifetime">
<h3>max_cached_lifetime</h3>
<dl class="wapi attribute">
<dt id="grid:dns.max_cached_lifetime">
max_cached_lifetime</dt>
<dd></dd></dl>

<p>The maximum time (in seconds) a DNS response can be stored in the
hardware acceleration cache.</p>
<p>Valid values are unsigned integer between 60 and 86400, inclusive.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>86400</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="max-ncache-ttl">
<h3>max_ncache_ttl</h3>
<dl class="wapi attribute">
<dt id="grid:dns.max_ncache_ttl">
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
</section>
<section id="max-udp-size">
<h3>max_udp_size</h3>
<dl class="wapi attribute">
<dt id="grid:dns.max_udp_size">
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
</section>
<section id="member-secondary-notify">
<h3>member_secondary_notify</h3>
<dl class="wapi attribute">
<dt id="grid:dns.member_secondary_notify">
member_secondary_notify</dt>
<dd></dd></dl>

<p>Determines if Grid members that are authoritative secondary servers
are allowed to send notification messages to external name servers,
if the Grid member that is primary for a zone fails or loses
connectivity.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="negative-ttl">
<h3>negative_ttl</h3>
<dl class="wapi attribute">
<dt id="grid:dns.negative_ttl">
negative_ttl</dt>
<dd></dd></dl>

<p>The negative TTL value of a Grid DNS object. This interval tells the
secondary how long data can be cached for “Does Not Respond” responses.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>900</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="notify-delay">
<h3>notify_delay</h3>
<dl class="wapi attribute">
<dt id="grid:dns.notify_delay">
notify_delay</dt>
<dd></dd></dl>

<p>Specifies with how many seconds of delay the notify messages are sent
to secondaries.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="notify-source-port">
<h3>notify_source_port</h3>
<dl class="wapi attribute">
<dt id="grid:dns.notify_source_port">
notify_source_port</dt>
<dd></dd></dl>

<p>The source port for notify messages. When requesting zone transfers
from the primary server, some secondary DNS servers use the source
port number (the primary server used to send the notify message) as
the destination port number in the zone transfer request.</p>
<p>Valid values are between 1 and 63999. The default is picked by BIND.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="nsgroup-default">
<h3>nsgroup_default</h3>
<dl class="wapi attribute">
<dt id="grid:dns.nsgroup_default">
nsgroup_default</dt>
<dd></dd></dl>

<p>The default nameserver group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="nsgroups">
<h3>nsgroups</h3>
<dl class="wapi attribute">
<dt id="grid:dns.nsgroups">
nsgroups</dt>
<dd></dd></dl>

<p>A name server group is a collection of one primary
DNS server and one or more secondary DNS servers.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="nxdomain-log-query">
<h3>nxdomain_log_query</h3>
<dl class="wapi attribute">
<dt id="grid:dns.nxdomain_log_query">
nxdomain_log_query</dt>
<dd></dd></dl>

<p>Determines if NXDOMAIN redirection queries are logged or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="nxdomain-redirect">
<h3>nxdomain_redirect</h3>
<dl class="wapi attribute">
<dt id="grid:dns.nxdomain_redirect">
nxdomain_redirect</dt>
<dd></dd></dl>

<p>Determines if NXDOMAIN redirection is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="nxdomain-redirect-addresses">
<h3>nxdomain_redirect_addresses</h3>
<dl class="wapi attribute">
<dt id="grid:dns.nxdomain_redirect_addresses">
nxdomain_redirect_addresses</dt>
<dd></dd></dl>

<p>The list of IPv4 NXDOMAIN redirection addresses.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="nxdomain-redirect-addresses-v6">
<h3>nxdomain_redirect_addresses_v6</h3>
<dl class="wapi attribute">
<dt id="grid:dns.nxdomain_redirect_addresses_v6">
nxdomain_redirect_addresses_v6</dt>
<dd></dd></dl>

<p>The list of IPv6 NXDOMAIN redirection addresses.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="nxdomain-redirect-ttl">
<h3>nxdomain_redirect_ttl</h3>
<dl class="wapi attribute">
<dt id="grid:dns.nxdomain_redirect_ttl">
nxdomain_redirect_ttl</dt>
<dd></dd></dl>

<p>The TTL value (in seconds) of synthetic DNS responses that result
from NXDOMAIN redirection.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>60</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="nxdomain-rulesets">
<h3>nxdomain_rulesets</h3>
<dl class="wapi attribute">
<dt id="grid:dns.nxdomain_rulesets">
nxdomain_rulesets</dt>
<dd></dd></dl>

<p>The Ruleset object names assigned at the Grid level for NXDOMAIN
redirection.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="preserve-host-rrset-order-on-secondaries">
<h3>preserve_host_rrset_order_on_secondaries</h3>
<dl class="wapi attribute">
<dt id="grid:dns.preserve_host_rrset_order_on_secondaries">
preserve_host_rrset_order_on_secondaries</dt>
<dd></dd></dl>

<p>Determines if the host RRset order on secondaries is preserved or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="protocol-record-name-policies">
<h3>protocol_record_name_policies</h3>
<dl class="wapi attribute">
<dt id="grid:dns.protocol_record_name_policies">
protocol_record_name_policies</dt>
<dd></dd></dl>

<p>The list of record name policies.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">recordnamepolicy</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>[{‘name’: ‘Strict Hostname Checking’, ‘regex’: ‘^[a-zA-Z0-9]$|^[a-zA-Z0-9][-a-zA-Z0-9.]*[a-zA-Z0-9]$’, ‘is_default’: False}, {‘name’: ‘Allow Underscore’, ‘regex’: ‘^[-a-zA-Z0-9_.]+$’, ‘is_default’: True}, {‘name’: ‘Allow Any’, ‘regex’: ‘.+’, ‘is_default’: False}]</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="query-rewrite-domain-names">
<h3>query_rewrite_domain_names</h3>
<dl class="wapi attribute">
<dt id="grid:dns.query_rewrite_domain_names">
query_rewrite_domain_names</dt>
<dd></dd></dl>

<p>The list of domain names that trigger DNS query rewrite.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="query-rewrite-prefix">
<h3>query_rewrite_prefix</h3>
<dl class="wapi attribute">
<dt id="grid:dns.query_rewrite_prefix">
query_rewrite_prefix</dt>
<dd></dd></dl>

<p>The domain name prefix for DNS query rewrite.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="query-source-port">
<h3>query_source_port</h3>
<dl class="wapi attribute">
<dt id="grid:dns.query_source_port">
query_source_port</dt>
<dd></dd></dl>

<p>The source port for queries. Specifying a source port number
for recursive queries ensures that a firewall will allow the response.</p>
<p>Valid values are between 1 and 63999. The default is picked by BIND.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="recursive-query-list">
<h3>recursive_query_list</h3>
<dl class="wapi attribute">
<dt id="grid:dns.recursive_query_list">
recursive_query_list</dt>
<dd></dd></dl>

<p>The list of IPv4 or IPv6 addresses, networks or hosts authenticated
by Transaction signature (TSIG) key from which recursive queries
are allowed or denied.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Address ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="refresh-timer">
<h3>refresh_timer</h3>
<dl class="wapi attribute">
<dt id="grid:dns.refresh_timer">
refresh_timer</dt>
<dd></dd></dl>

<p>The refresh time. This interval tells the secondary how
often to send a message to the primary for a zone to check
that its data is current, and retrieve fresh data if it is not.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10800</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="resolver-query-timeout">
<h3>resolver_query_timeout</h3>
<dl class="wapi attribute">
<dt id="grid:dns.resolver_query_timeout">
resolver_query_timeout</dt>
<dd></dd></dl>

<p>The recursive query timeout for the member.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="response-rate-limiting">
<h3>response_rate_limiting</h3>
<dl class="wapi attribute">
<dt id="grid:dns.response_rate_limiting">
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
</section>
<section id="restart-setting">
<h3>restart_setting</h3>
<dl class="wapi attribute">
<dt id="grid:dns.restart_setting">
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
<section id="retry-timer">
<h3>retry_timer</h3>
<dl class="wapi attribute">
<dt id="grid:dns.retry_timer">
retry_timer</dt>
<dd></dd></dl>

<p>The retry time. This interval tells the secondary how long
to wait before attempting to recontact the primary after a
connection failure occurs between the two servers.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>3600</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="root-name-server-type">
<h3>root_name_server_type</h3>
<dl class="wapi attribute">
<dt id="grid:dns.root_name_server_type">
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
</section>
<section id="rpz-disable-nsdname-nsip">
<h3>rpz_disable_nsdname_nsip</h3>
<dl class="wapi attribute">
<dt id="grid:dns.rpz_disable_nsdname_nsip">
rpz_disable_nsdname_nsip</dt>
<dd></dd></dl>

<p>Determines if NSDNAME and NSIP resource records from RPZ
feeds are enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="rpz-drop-ip-rule-enabled">
<h3>rpz_drop_ip_rule_enabled</h3>
<dl class="wapi attribute">
<dt id="grid:dns.rpz_drop_ip_rule_enabled">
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
</section>
<section id="rpz-drop-ip-rule-min-prefix-length-ipv4">
<h3>rpz_drop_ip_rule_min_prefix_length_ipv4</h3>
<dl class="wapi attribute">
<dt id="grid:dns.rpz_drop_ip_rule_min_prefix_length_ipv4">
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
</section>
<section id="rpz-drop-ip-rule-min-prefix-length-ipv6">
<h3>rpz_drop_ip_rule_min_prefix_length_ipv6</h3>
<dl class="wapi attribute">
<dt id="grid:dns.rpz_drop_ip_rule_min_prefix_length_ipv6">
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
</section>
<section id="rpz-qname-wait-recurse">
<h3>rpz_qname_wait_recurse</h3>
<dl class="wapi attribute">
<dt id="grid:dns.rpz_qname_wait_recurse">
rpz_qname_wait_recurse</dt>
<dd></dd></dl>

<p>Determines if recursive RPZ lookups are enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="scavenging-settings">
<h3>scavenging_settings</h3>
<dl class="wapi attribute">
<dt id="grid:dns.scavenging_settings">
scavenging_settings</dt>
<dd></dd></dl>

<p>The Grid level scavenging settings.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNS scavenging settings</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;ea_expression_list&#39;: [],
&#39;enable_auto_reclamation&#39;: False,
&#39;enable_recurrent_scavenging&#39;: False,
&#39;enable_rr_last_queried&#39;: False,
&#39;enable_scavenging&#39;: False,
&#39;enable_zone_last_queried&#39;: False,
&#39;expression_list&#39;: [],
&#39;reclaim_associated_records&#39;: False}
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="serial-query-rate">
<h3>serial_query_rate</h3>
<dl class="wapi attribute">
<dt id="grid:dns.serial_query_rate">
serial_query_rate</dt>
<dd></dd></dl>

<p>The number of maximum concurrent SOA queries per second.</p>
<p>Valid values are unsigned integer between 20 and 1000, inclusive.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>20</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="server-id-directive">
<h3>server_id_directive</h3>
<dl class="wapi attribute">
<dt id="grid:dns.server_id_directive">
server_id_directive</dt>
<dd></dd></dl>

<p>The value of the server-id directive for BIND DNS.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>HOSTNAME</p></li>
<li><p>NONE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="sortlist">
<h3>sortlist</h3>
<dl class="wapi attribute">
<dt id="grid:dns.sortlist">
sortlist</dt>
<dd></dd></dl>

<p>A sort list determines the order of addresses in responses made to
DNS queries.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNS Sortlist</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="store-locally">
<h3>store_locally</h3>
<dl class="wapi attribute">
<dt id="grid:dns.store_locally">
store_locally</dt>
<dd></dd></dl>

<p>Determines if the storage of query capture reports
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
<dt id="grid:dns.syslog_facility">
syslog_facility</dt>
<dd></dd></dl>

<p>The syslog facility. This is the location on the syslog
server to which you want to sort the DNS logging messages.</p>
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
<section id="transfer-excluded-servers">
<h3>transfer_excluded_servers</h3>
<dl class="wapi attribute">
<dt id="grid:dns.transfer_excluded_servers">
transfer_excluded_servers</dt>
<dd></dd></dl>

<p>The list of excluded DNS servers during zone transfers.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="transfer-format">
<h3>transfer_format</h3>
<dl class="wapi attribute">
<dt id="grid:dns.transfer_format">
transfer_format</dt>
<dd></dd></dl>

<p>The BIND format for a zone transfer. This provides
tracking capabilities for single or multiple transfers and their
associated servers.</p>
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
</section>
<section id="transfers-in">
<h3>transfers_in</h3>
<dl class="wapi attribute">
<dt id="grid:dns.transfers_in">
transfers_in</dt>
<dd></dd></dl>

<p>The number of maximum concurrent transfers for the Grid.</p>
<p>Valid values are unsigned integer between 10 and 10000, inclusive.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="transfers-out">
<h3>transfers_out</h3>
<dl class="wapi attribute">
<dt id="grid:dns.transfers_out">
transfers_out</dt>
<dd></dd></dl>

<p>The number of maximum outbound concurrent zone transfers.</p>
<p>Valid values are unsigned integer between 10 and 10000, inclusive.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="transfers-per-ns">
<h3>transfers_per_ns</h3>
<dl class="wapi attribute">
<dt id="grid:dns.transfers_per_ns">
transfers_per_ns</dt>
<dd></dd></dl>

<p>The number of maximum concurrent transfers per member.</p>
<p>Valid values are unsigned integer between 2 and 10000, inclusive.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>2</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="zone-deletion-double-confirm">
<h3>zone_deletion_double_confirm</h3>
<dl class="wapi attribute">
<dt id="grid:dns.zone_deletion_double_confirm">
zone_deletion_double_confirm</dt>
<dd></dd></dl>

<p>Determines if the double confirmation during zone deletion is
enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="run-scavenging">
<h3>run_scavenging</h3>
<p>This function performs the scavenging of the DNS Records.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “ANALYZE”, “RECLAIM”, “ANALYZE_RECLAIM”, “RESET” ). This parameter is mandatory.
The scavenging action to perform.</p>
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
<tr class="row-odd"><td><p>allow_bulkhost_ddns</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_gss_tsig_zone_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_query</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_recursive_query</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_transfer</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_update</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>anonymize_response_logging</p></td>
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
<tr class="row-even"><td><p>bind_check_names_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bind_hostname_directive</p></td>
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
<tr class="row-even"><td><p>bulk_host_name_templates</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>capture_dns_queries_on_all_domains</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>check_names_for_ddns_and_zone_transfer</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>client_subnet_domains</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>client_subnet_ipv4_prefix_length</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>client_subnet_ipv6_prefix_length</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-odd"><td><p>ddns_force_creation_timestamp_update</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_principal_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_principal_tracking</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_restrict_patterns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_restrict_patterns_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_restrict_protected</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_restrict_secure</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_restrict_static</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>default_bulk_host_name_template</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>default_ttl</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-odd"><td><p>dns_cache_acceleration_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_health_check_anycast_control</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_health_check_domain_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_health_check_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_health_check_recursion_flag</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_health_check_retries</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_health_check_timeout</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-odd"><td><p>dnssec_blacklist_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_dns64_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_expired_signatures_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_key_params</p></td>
<td><p>struct</p></td>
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
<tr class="row-even"><td><p>dtc_dnssec_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dtc_edns_prefer_client_subnet</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dtc_scheduled_backup</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dtc_topology_ea_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>edns_udp_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>enable_client_subnet_forwarding</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_client_subnet_recursive</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_delete_associated_ptr</p></td>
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
<tr class="row-even"><td><p>enable_dns_health_check</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dnstap_queries</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_dnstap_responses</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dnstap_violations_tls</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_excluded_domain_names</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_fixed_rrset_order_fqdns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_ftc</p></td>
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
<tr class="row-even"><td><p>enable_host_rrset_order</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_hsm_signing</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_notify_source_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_query_rewrite</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_query_source_port</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>excluded_domain_names</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>expire_after</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>file_transfer_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>filter_aaaa</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>filter_aaaa_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>fixed_rrset_order_fqdns</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>forward_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>forward_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>forwarders</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ftc_expired_record_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ftc_expired_record_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>gen_eadb_from_hosts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>gen_eadb_from_network_containers</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>gen_eadb_from_networks</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>gen_eadb_from_ranges</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>last_queried_acl</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>logging_categories</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_cache_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_cached_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_ncache_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_udp_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>member_secondary_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>negative_ttl</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-odd"><td><p>nsgroup_default</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nsgroups</p></td>
<td><p>[String]</p></td>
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
<tr class="row-odd"><td><p>preserve_host_rrset_order_on_secondaries</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>protocol_record_name_policies</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>query_rewrite_domain_names</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>query_rewrite_prefix</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>recursive_query_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>refresh_timer</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-even"><td><p>restart_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>retry_timer</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-even"><td><p>scavenging_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>serial_query_rate</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>server_id_directive</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>sortlist</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>store_locally</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>transfer_excluded_servers</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>transfer_format</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>transfers_in</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>transfers_out</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>transfers_per_ns</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>zone_deletion_double_confirm</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
