---
layout: "layouts/object.njk"
title: "view : DNS View object."
objectName: "view"
objectTitle: "DNS View object"
description: "DNS views provide the ability to serve one version of DNS data to one set of clients and another version to another set of clients. With DNS views, the appliance can provide a different answer to the same query, depending on the source of the query."
sourcePath: "current/10.113.21.71/wapidoc/objects/view.html"
permalink: "/reference/objects/view/index.html"
---

## Purpose

DNS views provide the ability to serve one version of DNS data to one set of clients and another version to another set of clients. With DNS views, the appliance can provide a different answer to the same query, depending on the source of the query.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/view` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/view` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-436-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-436-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-436-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-436-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-436-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-436-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-436-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-436-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-436-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-436-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/view?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-436-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-436-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/view"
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
<div id="tabs-436-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-436-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/view?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-436-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-436-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/view?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "view/<object-reference>",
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

<section id="view-dns-view-object">

<p>DNS views provide the ability to serve one version of DNS data to one set
of clients and another version to another set of clients. With DNS views,
the appliance can provide a different answer to the same query, depending
on the source of the query.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to view are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a view object reference has the following components:</p>
<blockquote><ul>
<li><p>Name of DNS view</p></li>
<li><p>Displays ‘true’ for the default DNS view, ‘false’ otherwise</p></li>
</ul>
</blockquote>
<p>Example: view/ZG5zLm5ldHdvcmtfdmlldyQxMTk:default/true</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
<p>In addition the object does not support the following operations when managed on Cloud Platform members:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Function calls</p></li>
</ul>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>comment, is_default, name</strong>.</p>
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
<dl>
<dt><strong>NOTE:</strong></dt><dd><p>A named ACL (Access Control List) is a list of IPv4/IPv6
addresses, networks, TSIG-based anonymous access controls, and
other named ACLs. Only one named ACL is allowed for each
field.</p>
</dd>
</dl>
<section id="blacklist-action">
<h3>blacklist_action</h3>
<dl class="wapi attribute">
<dt id="view.blacklist_action">
blacklist_action</dt>
<dd></dd></dl>

<p>The action to perform when a domain name matches the pattern defined
in a rule that is specified by the blacklist_ruleset method.
Valid values are “REDIRECT” or “REFUSE”. The default value is “REFUSE”.</p>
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
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>blacklist_action is associated with the field <a href="#legacy-link-#view-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="blacklist-log-query">
<h3>blacklist_log_query</h3>
<dl class="wapi attribute">
<dt id="view.blacklist_log_query">
blacklist_log_query</dt>
<dd></dd></dl>

<p>The flag that indicates whether blacklist redirection queries are
logged. Specify “true” to enable logging, or “false” to disable it.
The default value is “false”.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>blacklist_log_query is associated with the field <a href="#legacy-link-#view-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="blacklist-redirect-addresses">
<h3>blacklist_redirect_addresses</h3>
<dl class="wapi attribute">
<dt id="view.blacklist_redirect_addresses">
blacklist_redirect_addresses</dt>
<dd></dd></dl>

<p>The array of IP addresses the appliance includes in the response
it sends in place of a blacklisted IP address.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>blacklist_redirect_addresses is associated with the field <a href="#legacy-link-#view-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="blacklist-redirect-ttl">
<h3>blacklist_redirect_ttl</h3>
<dl class="wapi attribute">
<dt id="view.blacklist_redirect_ttl">
blacklist_redirect_ttl</dt>
<dd></dd></dl>

<p>The Time To Live (TTL) value of the synthetic DNS responses
resulted from blacklist redirection. The TTL value is a <a href="/reference/glossary/">32-bit unsigned integer</a>
that represents the TTL in seconds.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>60</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>blacklist_redirect_ttl is associated with the field <a href="#legacy-link-#view-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="blacklist-rulesets">
<h3>blacklist_rulesets</h3>
<dl class="wapi attribute">
<dt id="view.blacklist_rulesets">
blacklist_rulesets</dt>
<dd></dd></dl>

<p>The name of the Ruleset object assigned at the Grid level for blacklist
redirection.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>blacklist_rulesets is associated with the field <a href="#legacy-link-#view-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="cloud-info">
<h3>cloud_info</h3>
<dl class="wapi attribute">
<dt id="view.cloud_info">
cloud_info</dt>
<dd></dd></dl>

<p>Structure containing all cloud API related information for this object.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Cloud Information</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cloud_info cannot be updated.</p>
<p>cloud_info cannot be written.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="view.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the DNS view; maximum 64 characters.</p>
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
<section id="custom-root-name-servers">
<h3>custom_root_name_servers</h3>
<dl class="wapi attribute">
<dt id="view.custom_root_name_servers">
custom_root_name_servers</dt>
<dd></dd></dl>

<p>The list of customized root name servers. You can either select and use
Internet root name servers or specify custom root name servers by
providing a host name and IP address to which the Infoblox appliance
can send queries. Include the specified parameter to set the attribute
value. Omit the parameter to retrieve the attribute value.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">External Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>custom_root_name_servers is associated with the field <a href="#legacy-link-#view-use-root-name-server">use_root_name_server</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-force-creation-timestamp-update">
<h3>ddns_force_creation_timestamp_update</h3>
<dl class="wapi attribute">
<dt id="view.ddns_force_creation_timestamp_update">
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
<p><strong>Notes</strong></p>
<p>ddns_force_creation_timestamp_update is associated with the field <a href="#legacy-link-#view-use-ddns-force-creation-timestamp-update">use_ddns_force_creation_timestamp_update</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-principal-group">
<h3>ddns_principal_group</h3>
<dl class="wapi attribute">
<dt id="view.ddns_principal_group">
ddns_principal_group</dt>
<dd></dd></dl>

<p>The DDNS Principal cluster group name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_principal_group is associated with the field <a href="#legacy-link-#view-use-ddns-principal-security">use_ddns_principal_security</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-principal-tracking">
<h3>ddns_principal_tracking</h3>
<dl class="wapi attribute">
<dt id="view.ddns_principal_tracking">
ddns_principal_tracking</dt>
<dd></dd></dl>

<p>The flag that indicates whether the DDNS principal track is enabled
or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_principal_tracking is associated with the field <a href="#legacy-link-#view-use-ddns-principal-security">use_ddns_principal_security</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-restrict-patterns">
<h3>ddns_restrict_patterns</h3>
<dl class="wapi attribute">
<dt id="view.ddns_restrict_patterns">
ddns_restrict_patterns</dt>
<dd></dd></dl>

<p>The flag that indicates whether an option to restrict DDNS update
request based on FQDN patterns is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_restrict_patterns is associated with the field <a href="#legacy-link-#view-use-ddns-patterns-restriction">use_ddns_patterns_restriction</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-restrict-patterns-list">
<h3>ddns_restrict_patterns_list</h3>
<dl class="wapi attribute">
<dt id="view.ddns_restrict_patterns_list">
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
<p><strong>Notes</strong></p>
<p>ddns_restrict_patterns_list is associated with the field <a href="#legacy-link-#view-use-ddns-patterns-restriction">use_ddns_patterns_restriction</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-restrict-protected">
<h3>ddns_restrict_protected</h3>
<dl class="wapi attribute">
<dt id="view.ddns_restrict_protected">
ddns_restrict_protected</dt>
<dd></dd></dl>

<p>The flag that indicates whether an option to restrict DDNS update
request to protected resource records is enabled or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_restrict_protected is associated with the field <a href="#legacy-link-#view-use-ddns-restrict-protected">use_ddns_restrict_protected</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-restrict-secure">
<h3>ddns_restrict_secure</h3>
<dl class="wapi attribute">
<dt id="view.ddns_restrict_secure">
ddns_restrict_secure</dt>
<dd></dd></dl>

<p>The flag that indicates whether DDNS update request for principal other
than target resource record’s principal is restricted.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_restrict_secure is associated with the field <a href="#legacy-link-#view-use-ddns-principal-security">use_ddns_principal_security</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-restrict-static">
<h3>ddns_restrict_static</h3>
<dl class="wapi attribute">
<dt id="view.ddns_restrict_static">
ddns_restrict_static</dt>
<dd></dd></dl>

<p>The flag that indicates whether an option to restrict DDNS update
request to resource records which are marked as ‘STATIC’ is enabled
or disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ddns_restrict_static is associated with the field <a href="#legacy-link-#view-use-ddns-restrict-static">use_ddns_restrict_static</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="view.disable">
disable</dt>
<dd></dd></dl>

<p>Determines if the DNS view is disabled or not.
When this is set to False, the DNS view is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns64-enabled">
<h3>dns64_enabled</h3>
<dl class="wapi attribute">
<dt id="view.dns64_enabled">
dns64_enabled</dt>
<dd></dd></dl>

<p>Determines if the DNS64 s enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>dns64_enabled is associated with the field <a href="#legacy-link-#view-use-dns64">use_dns64</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dns64-groups">
<h3>dns64_groups</h3>
<dl class="wapi attribute">
<dt id="view.dns64_groups">
dns64_groups</dt>
<dd></dd></dl>

<p>The list of DNS64 synthesis groups associated with this DNS view.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dns64_groups is associated with the field <a href="#legacy-link-#view-use-dns64">use_dns64</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dnssec-enabled">
<h3>dnssec_enabled</h3>
<dl class="wapi attribute">
<dt id="view.dnssec_enabled">
dnssec_enabled</dt>
<dd></dd></dl>

<p>Determines if the DNS security extension is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>dnssec_enabled is associated with the field <a href="#legacy-link-#view-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dnssec-expired-signatures-enabled">
<h3>dnssec_expired_signatures_enabled</h3>
<dl class="wapi attribute">
<dt id="view.dnssec_expired_signatures_enabled">
dnssec_expired_signatures_enabled</dt>
<dd></dd></dl>

<p>Determines if the DNS security extension accepts expired signatures
or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>dnssec_expired_signatures_enabled is associated with the field <a href="#legacy-link-#view-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dnssec-negative-trust-anchors">
<h3>dnssec_negative_trust_anchors</h3>
<dl class="wapi attribute">
<dt id="view.dnssec_negative_trust_anchors">
dnssec_negative_trust_anchors</dt>
<dd></dd></dl>

<p>A list of zones for which the server does not perform DNSSEC validation.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dnssec-trusted-keys">
<h3>dnssec_trusted_keys</h3>
<dl class="wapi attribute">
<dt id="view.dnssec_trusted_keys">
dnssec_trusted_keys</dt>
<dd></dd></dl>

<p>The list of trusted keys for the DNS security extension.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNSSEC Trusted Key</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>dnssec_trusted_keys is associated with the field <a href="#legacy-link-#view-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dnssec-validation-enabled">
<h3>dnssec_validation_enabled</h3>
<dl class="wapi attribute">
<dt id="view.dnssec_validation_enabled">
dnssec_validation_enabled</dt>
<dd></dd></dl>

<p>Determines if the DNS security validation is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>dnssec_validation_enabled is associated with the field <a href="#legacy-link-#view-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="edns-udp-size">
<h3>edns_udp_size</h3>
<dl class="wapi attribute">
<dt id="view.edns_udp_size">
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
<p>edns_udp_size is associated with the field <a href="#legacy-link-#view-use-edns-udp-size">use_edns_udp_size</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-blacklist">
<h3>enable_blacklist</h3>
<dl class="wapi attribute">
<dt id="view.enable_blacklist">
enable_blacklist</dt>
<dd></dd></dl>

<p>Determines if the blacklist in a DNS view is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>enable_blacklist is associated with the field <a href="#legacy-link-#view-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-fixed-rrset-order-fqdns">
<h3>enable_fixed_rrset_order_fqdns</h3>
<dl class="wapi attribute">
<dt id="view.enable_fixed_rrset_order_fqdns">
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
<p>enable_fixed_rrset_order_fqdns is associated with the field <a href="#legacy-link-#view-use-fixed-rrset-order-fqdns">use_fixed_rrset_order_fqdns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="enable-match-recursive-only">
<h3>enable_match_recursive_only</h3>
<dl class="wapi attribute">
<dt id="view.enable_match_recursive_only">
enable_match_recursive_only</dt>
<dd></dd></dl>

<p>Determines if the ‘match-recursive-only’ option in a DNS view is
enabled or not.</p>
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
<dt id="view.extattrs">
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
<section id="filter-aaaa">
<h3>filter_aaaa</h3>
<dl class="wapi attribute">
<dt id="view.filter_aaaa">
filter_aaaa</dt>
<dd></dd></dl>

<p>The type of AAAA filtering for this DNS view object.</p>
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
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>filter_aaaa is associated with the field <a href="#legacy-link-#view-use-filter-aaaa">use_filter_aaaa</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="filter-aaaa-list">
<h3>filter_aaaa_list</h3>
<dl class="wapi attribute">
<dt id="view.filter_aaaa_list">
filter_aaaa_list</dt>
<dd></dd></dl>

<p>Applies AAAA filtering to a named ACL, or to a list of IPv4/IPv6
addresses and networks from which queries are received. This field does
not allow TSIG keys.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Address ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>filter_aaaa_list is associated with the field <a href="#legacy-link-#view-use-filter-aaaa">use_filter_aaaa</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="fixed-rrset-order-fqdns">
<h3>fixed_rrset_order_fqdns</h3>
<dl class="wapi attribute">
<dt id="view.fixed_rrset_order_fqdns">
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
<p>fixed_rrset_order_fqdns is associated with the field <a href="#legacy-link-#view-use-fixed-rrset-order-fqdns">use_fixed_rrset_order_fqdns</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="forward-only">
<h3>forward_only</h3>
<dl class="wapi attribute">
<dt id="view.forward_only">
forward_only</dt>
<dd></dd></dl>

<p>Determines if this DNS view sends queries to forwarders only or not.
When the value is True, queries are sent to forwarders only, and not
to other internal or Internet root servers.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>forward_only is associated with the field <a href="#legacy-link-#view-use-forwarders">use_forwarders</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="forwarders">
<h3>forwarders</h3>
<dl class="wapi attribute">
<dt id="view.forwarders">
forwarders</dt>
<dd></dd></dl>

<p>The list of forwarders for the DNS view. A forwarder is
a name server to which other name servers first send their
off-site queries. The forwarder builds up a cache of information,
avoiding the need for other name servers to send queries off-site.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>forwarders is associated with the field <a href="#legacy-link-#view-use-forwarders">use_forwarders</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="is-default">
<h3>is_default</h3>
<dl class="wapi attribute">
<dt id="view.is_default">
is_default</dt>
<dd></dd></dl>

<p>The NIOS appliance provides one default DNS view. You can rename the
default view and change its settings, but you cannot delete it. There
must always be at least one DNS view in the appliance.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The is_default is part of the base object.</p>
<p>The is_default cannot be updated.</p>
<p>is_default cannot be written.</p>
</section>
<section id="last-queried-acl">
<h3>last_queried_acl</h3>
<dl class="wapi attribute">
<dt id="view.last_queried_acl">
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
<p><strong>Notes</strong></p>
<p>last_queried_acl is associated with the field <a href="#legacy-link-#view-use-scavenging-settings">use_scavenging_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="match-clients">
<h3>match_clients</h3>
<dl class="wapi attribute">
<dt id="view.match_clients">
match_clients</dt>
<dd></dd></dl>

<p>A list of forwarders for the match clients. This list specifies a named
ACL, or a list of IPv4/IPv6 addresses, networks, TSIG keys of clients
that are allowed or denied access to the DNS view.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="match-destinations">
<h3>match_destinations</h3>
<dl class="wapi attribute">
<dt id="view.match_destinations">
match_destinations</dt>
<dd></dd></dl>

<p>A list of forwarders for the match destinations. This list specifies a
name ACL, or a list of IPv4/IPv6 addresses, networks, TSIG keys of
clients that are allowed or denied access to the DNS view.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="max-cache-ttl">
<h3>max_cache_ttl</h3>
<dl class="wapi attribute">
<dt id="view.max_cache_ttl">
max_cache_ttl</dt>
<dd></dd></dl>

<p>The maximum number of seconds to cache ordinary (positive) answers.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>604800</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>max_cache_ttl is associated with the field <a href="#legacy-link-#view-use-max-cache-ttl">use_max_cache_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="max-ncache-ttl">
<h3>max_ncache_ttl</h3>
<dl class="wapi attribute">
<dt id="view.max_ncache_ttl">
max_ncache_ttl</dt>
<dd></dd></dl>

<p>The maximum number of seconds to cache negative (NXDOMAIN) answers.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>10800</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>max_ncache_ttl is associated with the field <a href="#legacy-link-#view-use-max-ncache-ttl">use_max_ncache_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="max-udp-size">
<h3>max_udp_size</h3>
<dl class="wapi attribute">
<dt id="view.max_udp_size">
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
<p>max_udp_size is associated with the field <a href="#legacy-link-#view-use-max-udp-size">use_max_udp_size</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="mgm-private">
<h3>mgm_private</h3>
<dl class="wapi attribute">
<dt id="view.mgm_private">
mgm_private</dt>
<dd></dd></dl>

<p>This field controls whether this object is synchronized with the
Multi-Grid Master. If this field is set to True, objects are not
synchronized.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="view.name">
name</dt>
<dd></dd></dl>

<p>Name of the DNS view.</p>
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
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="view.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the network view object associated with this DNS view.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>The default DNS view</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="notify-delay">
<h3>notify_delay</h3>
<dl class="wapi attribute">
<dt id="view.notify_delay">
notify_delay</dt>
<dd></dd></dl>

<p>The number of seconds of delay the notify messages are sent to
secondaries.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="nxdomain-log-query">
<h3>nxdomain_log_query</h3>
<dl class="wapi attribute">
<dt id="view.nxdomain_log_query">
nxdomain_log_query</dt>
<dd></dd></dl>

<p>The flag that indicates whether NXDOMAIN redirection queries are
logged. Specify “true” to enable logging, or “false” to disable it.
The default value is “false”.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>nxdomain_log_query is associated with the field <a href="#legacy-link-#view-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="nxdomain-redirect">
<h3>nxdomain_redirect</h3>
<dl class="wapi attribute">
<dt id="view.nxdomain_redirect">
nxdomain_redirect</dt>
<dd></dd></dl>

<p>Determines if NXDOMAIN redirection in a DNS view is enabled
or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>nxdomain_redirect is associated with the field <a href="#legacy-link-#view-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="nxdomain-redirect-addresses">
<h3>nxdomain_redirect_addresses</h3>
<dl class="wapi attribute">
<dt id="view.nxdomain_redirect_addresses">
nxdomain_redirect_addresses</dt>
<dd></dd></dl>

<p>The array with IPv4 addresses the appliance includes in the response it
sends in place of an NXDOMAIN response.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>nxdomain_redirect_addresses is associated with the field <a href="#legacy-link-#view-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="nxdomain-redirect-addresses-v6">
<h3>nxdomain_redirect_addresses_v6</h3>
<dl class="wapi attribute">
<dt id="view.nxdomain_redirect_addresses_v6">
nxdomain_redirect_addresses_v6</dt>
<dd></dd></dl>

<p>The array with IPv6 addresses the appliance includes in the response it
sends in place of an NXDOMAIN response.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>nxdomain_redirect_addresses_v6 is associated with the field <a href="#legacy-link-#view-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="nxdomain-redirect-ttl">
<h3>nxdomain_redirect_ttl</h3>
<dl class="wapi attribute">
<dt id="view.nxdomain_redirect_ttl">
nxdomain_redirect_ttl</dt>
<dd></dd></dl>

<p>The Time To Live (TTL) value of the synthetic DNS responses
resulted from NXDOMAIN redirection. The TTL value is a <a href="/reference/glossary/">32-bit unsigned integer</a>
that represents the TTL in seconds.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>60</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>nxdomain_redirect_ttl is associated with the field <a href="#legacy-link-#view-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="nxdomain-rulesets">
<h3>nxdomain_rulesets</h3>
<dl class="wapi attribute">
<dt id="view.nxdomain_rulesets">
nxdomain_rulesets</dt>
<dd></dd></dl>

<p>The names of the Ruleset objects assigned at the grid level for NXDOMAIN
redirection.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>nxdomain_rulesets is associated with the field <a href="#legacy-link-#view-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="recursion">
<h3>recursion</h3>
<dl class="wapi attribute">
<dt id="view.recursion">
recursion</dt>
<dd></dd></dl>

<p>Determines if recursion is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>recursion is associated with the field <a href="#legacy-link-#view-use-recursion">use_recursion</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="response-rate-limiting">
<h3>response_rate_limiting</h3>
<dl class="wapi attribute">
<dt id="view.response_rate_limiting">
response_rate_limiting</dt>
<dd></dd></dl>

<p>The response rate limiting settings for the DNS View.</p>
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
<p>response_rate_limiting is associated with the field <a href="#legacy-link-#view-use-response-rate-limiting">use_response_rate_limiting</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="root-name-server-type">
<h3>root_name_server_type</h3>
<dl class="wapi attribute">
<dt id="view.root_name_server_type">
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
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>root_name_server_type is associated with the field <a href="#legacy-link-#view-use-root-name-server">use_root_name_server</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rpz-drop-ip-rule-enabled">
<h3>rpz_drop_ip_rule_enabled</h3>
<dl class="wapi attribute">
<dt id="view.rpz_drop_ip_rule_enabled">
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
<p>rpz_drop_ip_rule_enabled is associated with the field <a href="#legacy-link-#view-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rpz-drop-ip-rule-min-prefix-length-ipv4">
<h3>rpz_drop_ip_rule_min_prefix_length_ipv4</h3>
<dl class="wapi attribute">
<dt id="view.rpz_drop_ip_rule_min_prefix_length_ipv4">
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
<p>rpz_drop_ip_rule_min_prefix_length_ipv4 is associated with the field <a href="#legacy-link-#view-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rpz-drop-ip-rule-min-prefix-length-ipv6">
<h3>rpz_drop_ip_rule_min_prefix_length_ipv6</h3>
<dl class="wapi attribute">
<dt id="view.rpz_drop_ip_rule_min_prefix_length_ipv6">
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
<p>rpz_drop_ip_rule_min_prefix_length_ipv6 is associated with the field <a href="#legacy-link-#view-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rpz-qname-wait-recurse">
<h3>rpz_qname_wait_recurse</h3>
<dl class="wapi attribute">
<dt id="view.rpz_qname_wait_recurse">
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
<p>rpz_qname_wait_recurse is associated with the field <a href="#legacy-link-#view-use-rpz-qname-wait-recurse">use_rpz_qname_wait_recurse</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="scavenging-settings">
<h3>scavenging_settings</h3>
<dl class="wapi attribute">
<dt id="view.scavenging_settings">
scavenging_settings</dt>
<dd></dd></dl>

<p>The scavenging settings.</p>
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
<p><strong>Notes</strong></p>
<p>scavenging_settings is associated with the field <a href="#legacy-link-#view-use-scavenging-settings">use_scavenging_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="sortlist">
<h3>sortlist</h3>
<dl class="wapi attribute">
<dt id="view.sortlist">
sortlist</dt>
<dd></dd></dl>

<p>A sort list that determines the order of IP addresses in responses sent
to DNS queries.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNS Sortlist</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>sortlist is associated with the field <a href="#legacy-link-#view-use-sortlist">use_sortlist</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-blacklist">
<h3>use_blacklist</h3>
<dl class="wapi attribute">
<dt id="view.use_blacklist">
use_blacklist</dt>
<dd></dd></dl>

<p>Use flag for: blacklist_action
, blacklist_log_query, blacklist_redirect_addresses, blacklist_redirect_ttl, blacklist_rulesets, enable_blacklist</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ddns-force-creation-timestamp-update">
<h3>use_ddns_force_creation_timestamp_update</h3>
<dl class="wapi attribute">
<dt id="view.use_ddns_force_creation_timestamp_update">
use_ddns_force_creation_timestamp_update</dt>
<dd></dd></dl>

<p>Use flag for: ddns_force_creation_timestamp_update</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ddns-patterns-restriction">
<h3>use_ddns_patterns_restriction</h3>
<dl class="wapi attribute">
<dt id="view.use_ddns_patterns_restriction">
use_ddns_patterns_restriction</dt>
<dd></dd></dl>

<p>Use flag for: ddns_restrict_patterns_list
, ddns_restrict_patterns</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ddns-principal-security">
<h3>use_ddns_principal_security</h3>
<dl class="wapi attribute">
<dt id="view.use_ddns_principal_security">
use_ddns_principal_security</dt>
<dd></dd></dl>

<p>Use flag for: ddns_restrict_secure
, ddns_principal_tracking, ddns_principal_group</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ddns-restrict-protected">
<h3>use_ddns_restrict_protected</h3>
<dl class="wapi attribute">
<dt id="view.use_ddns_restrict_protected">
use_ddns_restrict_protected</dt>
<dd></dd></dl>

<p>Use flag for: ddns_restrict_protected</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-ddns-restrict-static">
<h3>use_ddns_restrict_static</h3>
<dl class="wapi attribute">
<dt id="view.use_ddns_restrict_static">
use_ddns_restrict_static</dt>
<dd></dd></dl>

<p>Use flag for: ddns_restrict_static</p>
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
<dt id="view.use_dns64">
use_dns64</dt>
<dd></dd></dl>

<p>Use flag for: dns64_enabled
, dns64_groups</p>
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
<dt id="view.use_dnssec">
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
<section id="use-edns-udp-size">
<h3>use_edns_udp_size</h3>
<dl class="wapi attribute">
<dt id="view.use_edns_udp_size">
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
<section id="use-filter-aaaa">
<h3>use_filter_aaaa</h3>
<dl class="wapi attribute">
<dt id="view.use_filter_aaaa">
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
<dt id="view.use_fixed_rrset_order_fqdns">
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
<section id="use-forwarders">
<h3>use_forwarders</h3>
<dl class="wapi attribute">
<dt id="view.use_forwarders">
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
<section id="use-max-cache-ttl">
<h3>use_max_cache_ttl</h3>
<dl class="wapi attribute">
<dt id="view.use_max_cache_ttl">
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
<section id="use-max-ncache-ttl">
<h3>use_max_ncache_ttl</h3>
<dl class="wapi attribute">
<dt id="view.use_max_ncache_ttl">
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
<dt id="view.use_max_udp_size">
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
<section id="use-nxdomain-redirect">
<h3>use_nxdomain_redirect</h3>
<dl class="wapi attribute">
<dt id="view.use_nxdomain_redirect">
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
<section id="use-recursion">
<h3>use_recursion</h3>
<dl class="wapi attribute">
<dt id="view.use_recursion">
use_recursion</dt>
<dd></dd></dl>

<p>Use flag for: recursion</p>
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
<dt id="view.use_response_rate_limiting">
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
<dt id="view.use_root_name_server">
use_root_name_server</dt>
<dd></dd></dl>

<p>Use flag for: custom_root_name_servers
, root_name_server_type</p>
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
<dt id="view.use_rpz_drop_ip_rule">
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
<dt id="view.use_rpz_qname_wait_recurse">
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
<section id="use-scavenging-settings">
<h3>use_scavenging_settings</h3>
<dl class="wapi attribute">
<dt id="view.use_scavenging_settings">
use_scavenging_settings</dt>
<dd></dd></dl>

<p>Use flag for: scavenging_settings
, last_queried_acl</p>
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
<dt id="view.use_sortlist">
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
<tr class="row-even"><td><p>blacklist_action</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>blacklist_log_query</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>blacklist_redirect_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>blacklist_redirect_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>blacklist_rulesets</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>custom_root_name_servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_force_creation_timestamp_update</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_principal_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_principal_tracking</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_restrict_patterns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_restrict_patterns_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_restrict_protected</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_restrict_secure</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_restrict_static</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns64_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>dns64_groups</p></td>
<td><p>[String]</p></td>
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
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_expired_signatures_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_negative_trust_anchors</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_trusted_keys</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_validation_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>edns_udp_size</p></td>
<td><p>Unsigned int</p></td>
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
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>enable_fixed_rrset_order_fqdns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_match_recursive_only</p></td>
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
<tr class="row-odd"><td><p>filter_aaaa</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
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
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>forwarders</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_default</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>last_queried_acl</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>match_clients</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>match_destinations</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-odd"><td><p>mgm_private</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>notify_delay</p></td>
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
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>nxdomain_redirect</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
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
<tr class="row-odd"><td><p>recursion</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>response_rate_limiting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>root_name_server_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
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
<tr class="row-odd"><td><p>sortlist</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-odd"><td><p>use_ddns_force_creation_timestamp_update</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_patterns_restriction</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_principal_security</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_restrict_protected</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_restrict_static</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_dns64</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dnssec</p></td>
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
<tr class="row-odd"><td><p>use_forwarders</p></td>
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
<tr class="row-odd"><td><p>use_max_ncache_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_max_udp_size</p></td>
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
<tr class="row-even"><td><p>use_recursion</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_response_rate_limiting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_root_name_server</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_rpz_drop_ip_rule</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_rpz_qname_wait_recurse</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_scavenging_settings</p></td>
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
</tbody>
</table>
</section>
</section>
