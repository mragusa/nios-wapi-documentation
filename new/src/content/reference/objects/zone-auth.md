---
layout: "layouts/object.njk"
title: "zone_auth : DNS Authoritative Zone object."
objectName: "zone_auth"
objectTitle: "DNS Authoritative Zone object"
description: "An authoritative zone is a zone for which the local (primary or secondary) server references its own data when responding to queries. The local server is authoritative for the data in this zone and responds to queries for this data without referencing another server."
sourcePath: "current/10.113.21.71/wapidoc/objects/zone_auth.html"
permalink: "/reference/objects/zone-auth/index.html"
---

## Purpose

An authoritative zone is a zone for which the local (primary or secondary) server references its own data when responding to queries. The local server is authoritative for the data in this zone and responds to queries for this data without referencing another server.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/zone_auth` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/zone_auth` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `fqdn`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-443-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-443-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-443-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-443-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-443-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-443-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-443-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-443-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-443-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-443-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_auth?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-443-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-443-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/zone_auth"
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
<div id="tabs-443-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-443-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_auth?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-443-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-443-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/zone_auth?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-444-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-444-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-444-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-444-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-444-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-444-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-444-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-444-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-444-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-444-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "fqdn": "<fqdn>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_auth"
```

</div>
<div id="tabs-444-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-444-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "fqdn": "<fqdn>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/zone_auth",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-444-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-444-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "fqdn": "<fqdn>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_auth"
```

</div>
<div id="tabs-444-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-444-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "fqdn": "<fqdn>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/zone_auth"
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
    "_ref": "zone_auth/<object-reference>",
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

<section id="zone-auth-dns-authoritative-zone-object">

<p>An authoritative zone is a zone for which the local (primary or secondary)
server references its own data when responding to queries. The local server
is authoritative for the data in this zone and responds to queries for this
data without referencing another server.</p>
<p>If operating in a Cloud API environment and if the zone is in a delegated
network view, grid_primary is a required field.</p>
<p>There are two types of authoritative zones:</p>
<ul>
<li><p>Forwarding-mapping: An authoritative forward-mapping zone is an area of
domain name space for which one or more name servers have the
responsibility to respond authoritatively to name-to-address queries.</p></li>
<li><p>Reverse-mapping: A reverse-mapping zone is an area or network space for
which one or more name servers have the responsibility to respond to
address-to-name queries.</p></li>
</ul>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to zone_auth are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a DNS Auth Zone object reference has the following
components:</p>
<blockquote><ul>
<li><p>FQDN of the zone</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: zone_auth/ZG5zLmhvc3QkLl9kZWZhd3QuaDE:zone.com/default</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
</ul>
<p>In addition the object does not support the following operations when managed on Cloud Platform members:</p>
<ul>
<li><p>Function calls</p></li>
</ul>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>fqdn, view</strong>.</p>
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
<tr class="row-even"><td><p>fqdn</p></td>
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
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="zone_auth.address">
address</dt>
<dd></dd></dl>

<p>The IP address of the server that is serving this zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p>
</section>
<section id="allow-active-dir">
<h3>allow_active_dir</h3>
<dl class="wapi attribute">
<dt id="zone_auth.allow_active_dir">
allow_active_dir</dt>
<dd></dd></dl>

<p>This field allows the zone to receive GSS-TSIG
authenticated DDNS updates from DHCP clients and
servers in an AD domain.</p>
<p>Note that addresses specified in this field ignore
the permission set in the struct which will be
set to ‘ALLOW’.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Address ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>allow_active_dir is associated with the field <a href="#legacy-link-#zone-auth-use-allow-active-dir">use_allow_active_dir</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="allow-fixed-rrset-order">
<h3>allow_fixed_rrset_order</h3>
<dl class="wapi attribute">
<dt id="zone_auth.allow_fixed_rrset_order">
allow_fixed_rrset_order</dt>
<dd></dd></dl>

<p>The flag that allows to enable or disable fixed RRset
ordering for authoritative forward-mapping zones.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="allow-gss-tsig-for-underscore-zone">
<h3>allow_gss_tsig_for_underscore_zone</h3>
<dl class="wapi attribute">
<dt id="zone_auth.allow_gss_tsig_for_underscore_zone">
allow_gss_tsig_for_underscore_zone</dt>
<dd></dd></dl>

<p>The flag that allows DHCP clients to perform GSS-TSIG signed
updates for underscore zones.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="allow-gss-tsig-zone-updates">
<h3>allow_gss_tsig_zone_updates</h3>
<dl class="wapi attribute">
<dt id="zone_auth.allow_gss_tsig_zone_updates">
allow_gss_tsig_zone_updates</dt>
<dd></dd></dl>

<p>The flag that enables or disables the zone for GSS-TSIG
updates.</p>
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
<dt id="zone_auth.allow_query">
allow_query</dt>
<dd></dd></dl>

<p>Determines whether DNS queries are allowed from a
named ACL, or from a list of IPv4/IPv6 addresses,
networks, and TSIG keys for the hosts.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>allow_query is associated with the field <a href="#legacy-link-#zone-auth-use-allow-query">use_allow_query</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="allow-transfer">
<h3>allow_transfer</h3>
<dl class="wapi attribute">
<dt id="zone_auth.allow_transfer">
allow_transfer</dt>
<dd></dd></dl>

<p>Determines whether zone transfers are allowed from
a named ACL, or from a list of IPv4/IPv6 addresses,
networks, and TSIG keys for the hosts.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>allow_transfer is associated with the field <a href="#legacy-link-#zone-auth-use-allow-transfer">use_allow_transfer</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="allow-update">
<h3>allow_update</h3>
<dl class="wapi attribute">
<dt id="zone_auth.allow_update">
allow_update</dt>
<dd></dd></dl>

<p>Determines whether dynamic DNS updates are allowed
from a named ACL, or from a list of IPv4/IPv6
addresses, networks, and TSIG keys for the hosts.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>allow_update is associated with the field <a href="#legacy-link-#zone-auth-use-allow-update">use_allow_update</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="allow-update-forwarding">
<h3>allow_update_forwarding</h3>
<dl class="wapi attribute">
<dt id="zone_auth.allow_update_forwarding">
allow_update_forwarding</dt>
<dd></dd></dl>

<p>The list with IP addresses, networks or TSIG keys for clients,
from which forwarded dynamic updates are allowed.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>allow_update_forwarding is associated with the field <a href="#legacy-link-#zone-auth-use-allow-update-forwarding">use_allow_update_forwarding</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="aws-rte53-zone-info">
<h3>aws_rte53_zone_info</h3>
<dl class="wapi attribute">
<dt id="zone_auth.aws_rte53_zone_info">
aws_rte53_zone_info</dt>
<dd></dd></dl>

<p>Additional information for Route53 zone.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">‘Aws Rte53 Zone Info</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The aws_rte53_zone_info cannot be updated.</p>
<p>aws_rte53_zone_info cannot be written.</p>
</section>
<section id="cloud-info">
<h3>cloud_info</h3>
<dl class="wapi attribute">
<dt id="zone_auth.cloud_info">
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
<dt id="zone_auth.comment">
comment</dt>
<dd></dd></dl>

<p>Comment for the zone; maximum 256 characters.</p>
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
</section>
<section id="copy-xfer-to-notify">
<h3>copy_xfer_to_notify</h3>
<dl class="wapi attribute">
<dt id="zone_auth.copy_xfer_to_notify">
copy_xfer_to_notify</dt>
<dd></dd></dl>

<p>If this flag is set to True then copy allowed IPs from
Allow Transfer to Also Notify.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>copy_xfer_to_notify is associated with the field <a href="#legacy-link-#zone-auth-use-copy-xfer-to-notify">use_copy_xfer_to_notify</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="create-ptr-for-bulk-hosts">
<h3>create_ptr_for_bulk_hosts</h3>
<dl class="wapi attribute">
<dt id="zone_auth.create_ptr_for_bulk_hosts">
create_ptr_for_bulk_hosts</dt>
<dd></dd></dl>

<p>Determines if PTR records are created for hosts automatically,
if necessary, when the zone data is imported. This field is
meaningful only when import_from is set.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>create_ptr_for_bulk_hosts is not readable.</p>
</section>
<section id="create-ptr-for-hosts">
<h3>create_ptr_for_hosts</h3>
<dl class="wapi attribute">
<dt id="zone_auth.create_ptr_for_hosts">
create_ptr_for_hosts</dt>
<dd></dd></dl>

<p>Determines if PTR records are created for hosts automatically,
if necessary, when the zone data is imported. This field is
meaningful only when import_from is set.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>create_ptr_for_hosts is not readable.</p>
</section>
<section id="create-underscore-zones">
<h3>create_underscore_zones</h3>
<dl class="wapi attribute">
<dt id="zone_auth.create_underscore_zones">
create_underscore_zones</dt>
<dd></dd></dl>

<p>Determines whether automatic creation of subzones is enabled
or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ddns-force-creation-timestamp-update">
<h3>ddns_force_creation_timestamp_update</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ddns_force_creation_timestamp_update">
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
<p>ddns_force_creation_timestamp_update is associated with the field <a href="#legacy-link-#zone-auth-use-ddns-force-creation-timestamp-update">use_ddns_force_creation_timestamp_update</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-principal-group">
<h3>ddns_principal_group</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ddns_principal_group">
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
<p>ddns_principal_group is associated with the field <a href="#legacy-link-#zone-auth-use-ddns-principal-security">use_ddns_principal_security</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-principal-tracking">
<h3>ddns_principal_tracking</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ddns_principal_tracking">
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
<p>ddns_principal_tracking is associated with the field <a href="#legacy-link-#zone-auth-use-ddns-principal-security">use_ddns_principal_security</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-restrict-patterns">
<h3>ddns_restrict_patterns</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ddns_restrict_patterns">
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
<p>ddns_restrict_patterns is associated with the field <a href="#legacy-link-#zone-auth-use-ddns-patterns-restriction">use_ddns_patterns_restriction</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-restrict-patterns-list">
<h3>ddns_restrict_patterns_list</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ddns_restrict_patterns_list">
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
<p>ddns_restrict_patterns_list is associated with the field <a href="#legacy-link-#zone-auth-use-ddns-patterns-restriction">use_ddns_patterns_restriction</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-restrict-protected">
<h3>ddns_restrict_protected</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ddns_restrict_protected">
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
<p>ddns_restrict_protected is associated with the field <a href="#legacy-link-#zone-auth-use-ddns-restrict-protected">use_ddns_restrict_protected</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-restrict-secure">
<h3>ddns_restrict_secure</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ddns_restrict_secure">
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
<p>ddns_restrict_secure is associated with the field <a href="#legacy-link-#zone-auth-use-ddns-principal-security">use_ddns_principal_security</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ddns-restrict-static">
<h3>ddns_restrict_static</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ddns_restrict_static">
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
<p>ddns_restrict_static is associated with the field <a href="#legacy-link-#zone-auth-use-ddns-restrict-static">use_ddns_restrict_static</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="zone_auth.disable">
disable</dt>
<dd></dd></dl>

<p>Determines whether a zone is disabled or
not. When this is set to False, the zone is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="disable-forwarding">
<h3>disable_forwarding</h3>
<dl class="wapi attribute">
<dt id="zone_auth.disable_forwarding">
disable_forwarding</dt>
<dd></dd></dl>

<p>Determines whether the name servers that host the zone should
forward queries (ended with the domain name of the zone) to any
configured forwarders.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="display-domain">
<h3>display_domain</h3>
<dl class="wapi attribute">
<dt id="zone_auth.display_domain">
display_domain</dt>
<dd></dd></dl>

<p>The displayed name of the DNS zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The display_domain cannot be updated.</p>
<p>display_domain cannot be written.</p>
</section>
<section id="dns-fqdn">
<h3>dns_fqdn</h3>
<dl class="wapi attribute">
<dt id="zone_auth.dns_fqdn">
dns_fqdn</dt>
<dd></dd></dl>

<p>The name of this DNS zone in punycode format.
For a reverse zone, this is in “address/cidr” format. For other
zones, this is in <a href="/reference/glossary/">FQDN</a> format in punycode format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dns_fqdn cannot be updated.</p>
<p>dns_fqdn cannot be written.</p>
</section>
<section id="dns-integrity-enable">
<h3>dns_integrity_enable</h3>
<dl class="wapi attribute">
<dt id="zone_auth.dns_integrity_enable">
dns_integrity_enable</dt>
<dd></dd></dl>

<p>If this is set to True, DNS integrity check is enabled for this zone.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-integrity-frequency">
<h3>dns_integrity_frequency</h3>
<dl class="wapi attribute">
<dt id="zone_auth.dns_integrity_frequency">
dns_integrity_frequency</dt>
<dd></dd></dl>

<p>The frequency, in seconds, of DNS integrity checks for this zone.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>3600</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-integrity-member">
<h3>dns_integrity_member</h3>
<dl class="wapi attribute">
<dt id="zone_auth.dns_integrity_member">
dns_integrity_member</dt>
<dd></dd></dl>

<p>The Grid member that performs DNS integrity checks for this zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-integrity-verbose-logging">
<h3>dns_integrity_verbose_logging</h3>
<dl class="wapi attribute">
<dt id="zone_auth.dns_integrity_verbose_logging">
dns_integrity_verbose_logging</dt>
<dd></dd></dl>

<p>If this is set to True, more information is logged for DNS integrity
checks for this zone.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dns-soa-email">
<h3>dns_soa_email</h3>
<dl class="wapi attribute">
<dt id="zone_auth.dns_soa_email">
dns_soa_email</dt>
<dd></dd></dl>

<p>The SOA email for the zone in punycode format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dns_soa_email cannot be updated.</p>
<p>dns_soa_email cannot be written.</p>
</section>
<section id="dnssec-key-params">
<h3>dnssec_key_params</h3>
<dl class="wapi attribute">
<dt id="zone_auth.dnssec_key_params">
dnssec_key_params</dt>
<dd></dd></dl>

<p>This structure contains the DNSSEC key parameters for
this zone.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNSSEC Key parameters</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_ksk_auto_rollover&#39;: False,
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
<p><strong>Notes</strong></p>
<p>dnssec_key_params is associated with the field <a href="#legacy-link-#zone-auth-use-dnssec-key-params">use_dnssec_key_params</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="dnssec-keys">
<h3>dnssec_keys</h3>
<dl class="wapi attribute">
<dt id="zone_auth.dnssec_keys">
dnssec_keys</dt>
<dd></dd></dl>

<p>A list of DNSSEC keys for the zone.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">DNSSEC Key</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dnssec-ksk-rollover-date">
<h3>dnssec_ksk_rollover_date</h3>
<dl class="wapi attribute">
<dt id="zone_auth.dnssec_ksk_rollover_date">
dnssec_ksk_rollover_date</dt>
<dd></dd></dl>

<p>The rollover date for the Key Signing Key.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The dnssec_ksk_rollover_date cannot be updated.</p>
<p>dnssec_ksk_rollover_date cannot be written.</p>
</section>
<section id="dnssec-zsk-rollover-date">
<h3>dnssec_zsk_rollover_date</h3>
<dl class="wapi attribute">
<dt id="zone_auth.dnssec_zsk_rollover_date">
dnssec_zsk_rollover_date</dt>
<dd></dd></dl>

<p>The rollover date for the Zone Signing Key.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The dnssec_zsk_rollover_date cannot be updated.</p>
<p>dnssec_zsk_rollover_date cannot be written.</p>
</section>
<section id="do-host-abstraction">
<h3>do_host_abstraction</h3>
<dl class="wapi attribute">
<dt id="zone_auth.do_host_abstraction">
do_host_abstraction</dt>
<dd></dd></dl>

<p>Determines if hosts and bulk hosts are automatically
created when the zone data is imported. This field is meaningful
only when import_from is set.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>do_host_abstraction is not readable.</p>
</section>
<section id="effective-check-names-policy">
<h3>effective_check_names_policy</h3>
<dl class="wapi attribute">
<dt id="zone_auth.effective_check_names_policy">
effective_check_names_policy</dt>
<dd></dd></dl>

<p>The value of the check names policy, which indicates the action
the appliance takes when it encounters host names that do not
comply with the Strict Hostname Checking policy. This value
applies only if the host name restriction policy is set to
“Strict Hostname Checking”.</p>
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
<section id="effective-record-name-policy">
<h3>effective_record_name_policy</h3>
<dl class="wapi attribute">
<dt id="zone_auth.effective_record_name_policy">
effective_record_name_policy</dt>
<dd></dd></dl>

<p>The selected hostname policy for records under this zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The effective_record_name_policy cannot be updated.</p>
<p>effective_record_name_policy cannot be written.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="zone_auth.extattrs">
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
<section id="external-primaries">
<h3>external_primaries</h3>
<dl class="wapi attribute">
<dt id="zone_auth.external_primaries">
external_primaries</dt>
<dd></dd></dl>

<p>The list of external primary servers.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">External Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="external-secondaries">
<h3>external_secondaries</h3>
<dl class="wapi attribute">
<dt id="zone_auth.external_secondaries">
external_secondaries</dt>
<dd></dd></dl>

<p>The list of external secondary servers.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">External Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="fqdn">
<h3>fqdn</h3>
<dl class="wapi attribute">
<dt id="zone_auth.fqdn">
fqdn</dt>
<dd></dd></dl>

<p>The name of this DNS zone. For a reverse zone, this is in
“address/cidr” format. For other zones, this is in <a href="/reference/glossary/">FQDN</a>
format.
This value can be in unicode format.</p>
<p>Note that for a reverse zone, the corresponding zone_format value
should be set.</p>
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
</ul>
<p><strong>Notes</strong></p>
<p>The fqdn is part of the base object.</p>
<p>The fqdn cannot be updated.</p>
</section>
<section id="grid-primary">
<h3>grid_primary</h3>
<dl class="wapi attribute">
<dt id="zone_auth.grid_primary">
grid_primary</dt>
<dd></dd></dl>

<p>The grid primary servers for this zone.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Member Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="grid-primary-shared-with-ms-parent-delegation">
<h3>grid_primary_shared_with_ms_parent_delegation</h3>
<dl class="wapi attribute">
<dt id="zone_auth.grid_primary_shared_with_ms_parent_delegation">
grid_primary_shared_with_ms_parent_delegation</dt>
<dd></dd></dl>

<p>Determines if the server is duplicated with parent delegation.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The grid_primary_shared_with_ms_parent_delegation cannot be updated.</p>
<p>grid_primary_shared_with_ms_parent_delegation cannot be written.</p>
</section>
<section id="grid-secondaries">
<h3>grid_secondaries</h3>
<dl class="wapi attribute">
<dt id="zone_auth.grid_secondaries">
grid_secondaries</dt>
<dd></dd></dl>

<p>The list with Grid members that
are secondary servers for this zone.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Member Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="import-from">
<h3>import_from</h3>
<dl class="wapi attribute">
<dt id="zone_auth.import_from">
import_from</dt>
<dd></dd></dl>

<p>The IP address of the Infoblox appliance from which zone data is
imported. Setting this address to ‘255.255.255.255’ and
do_host_abstraction to ‘true’ will create Host records from A
records in this zone without importing zone data.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>import_from is associated with the field <a href="#legacy-link-#zone-auth-use-import-from">use_import_from</a> (see <a href="/reference/glossary/">use flag</a>).</p>
<p>import_from is not readable.</p>
</section>
<section id="is-dnssec-enabled">
<h3>is_dnssec_enabled</h3>
<dl class="wapi attribute">
<dt id="zone_auth.is_dnssec_enabled">
is_dnssec_enabled</dt>
<dd></dd></dl>

<p>This flag is set to True if DNSSEC is enabled for the zone.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The is_dnssec_enabled cannot be updated.</p>
<p>is_dnssec_enabled cannot be written.</p>
</section>
<section id="is-dnssec-signed">
<h3>is_dnssec_signed</h3>
<dl class="wapi attribute">
<dt id="zone_auth.is_dnssec_signed">
is_dnssec_signed</dt>
<dd></dd></dl>

<p>Determines if the zone is DNSSEC signed.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The is_dnssec_signed cannot be updated.</p>
<p>is_dnssec_signed cannot be written.</p>
</section>
<section id="is-multimaster">
<h3>is_multimaster</h3>
<dl class="wapi attribute">
<dt id="zone_auth.is_multimaster">
is_multimaster</dt>
<dd></dd></dl>

<p>Determines if multi-master DNS is enabled for the zone.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The is_multimaster cannot be updated.</p>
<p>is_multimaster cannot be written.</p>
</section>
<section id="last-queried">
<h3>last_queried</h3>
<dl class="wapi attribute">
<dt id="zone_auth.last_queried">
last_queried</dt>
<dd></dd></dl>

<p>The time the zone was last queried on.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_queried cannot be updated.</p>
<p>last_queried cannot be written.</p>
</section>
<section id="last-queried-acl">
<h3>last_queried_acl</h3>
<dl class="wapi attribute">
<dt id="zone_auth.last_queried_acl">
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
<p>last_queried_acl is associated with the field <a href="#legacy-link-#zone-auth-use-scavenging-settings">use_scavenging_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="locked">
<h3>locked</h3>
<dl class="wapi attribute">
<dt id="zone_auth.locked">
locked</dt>
<dd></dd></dl>

<p>If you enable this flag, other administrators cannot make
conflicting changes. This is for administration
purposes only. The zone will continue to serve DNS data even
when it is locked.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="locked-by">
<h3>locked_by</h3>
<dl class="wapi attribute">
<dt id="zone_auth.locked_by">
locked_by</dt>
<dd></dd></dl>

<p>The name of a superuser or the administrator who locked this zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The locked_by cannot be updated.</p>
<p>locked_by cannot be written.</p>
</section>
<section id="mask-prefix">
<h3>mask_prefix</h3>
<dl class="wapi attribute">
<dt id="zone_auth.mask_prefix">
mask_prefix</dt>
<dd></dd></dl>

<p>IPv4 Netmask or IPv6 prefix for this zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The mask_prefix cannot be updated.</p>
<p>mask_prefix cannot be written.</p>
</section>
<section id="member-soa-mnames">
<h3>member_soa_mnames</h3>
<dl class="wapi attribute">
<dt id="zone_auth.member_soa_mnames">
member_soa_mnames</dt>
<dd></dd></dl>

<p>The list of per-member SOA MNAME information.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Per-master SOA MNAME Information</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="member-soa-serials">
<h3>member_soa_serials</h3>
<dl class="wapi attribute">
<dt id="zone_auth.member_soa_serials">
member_soa_serials</dt>
<dd></dd></dl>

<p>The list of per-member SOA serial information.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Per-master SOA Serial Information</a> struct array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The member_soa_serials cannot be updated.</p>
<p>member_soa_serials cannot be written.</p>
</section>
<section id="mgm-private">
<h3>mgm_private</h3>
<dl class="wapi attribute">
<dt id="zone_auth.mgm_private">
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
<section id="mgm-private-overridable">
<h3>mgm_private_overridable</h3>
<dl class="wapi attribute">
<dt id="zone_auth.mgm_private_overridable">
mgm_private_overridable</dt>
<dd></dd></dl>

<p>This field is assumed to be True unless filled by any conforming
objects, such as Network, IPv6 Network, Network Container, IPv6 Network
Container, and Network View. This value is set to False if mgm_private
is set to True in the parent object.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The mgm_private_overridable cannot be updated.</p>
<p>mgm_private_overridable cannot be written.</p>
</section>
<section id="ms-ad-integrated">
<h3>ms_ad_integrated</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ms_ad_integrated">
ms_ad_integrated</dt>
<dd></dd></dl>

<p>The flag that determines whether Active Directory is
integrated or not. This field is valid only when ms_managed
is “STUB”, “AUTH_PRIMARY”, or “AUTH_BOTH”.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-allow-transfer">
<h3>ms_allow_transfer</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ms_allow_transfer">
ms_allow_transfer</dt>
<dd></dd></dl>

<p>The list of DNS clients that are allowed to perform
zone transfers from a Microsoft DNS server.</p>
<p>This setting applies only to zones with Microsoft DNS
servers that are either primary or secondary servers.
This setting does not inherit any value from the Grid
or from any member that defines an allow_transfer
value. This setting does not apply to any grid member.
Use the allow_transfer field to control which DNS
clients are allowed to perform zone transfers
on Grid members.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Address ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-allow-transfer-mode">
<h3>ms_allow_transfer_mode</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ms_allow_transfer_mode">
ms_allow_transfer_mode</dt>
<dd></dd></dl>

<p>Determines which DNS clients are allowed to perform zone
transfers from a Microsoft DNS server.</p>
<p>Valid values are:</p>
<p>“ADDRESS_AC”, to use ms_allow_transfer field for
specifying IP addresses, networks and Transaction Signature
(TSIG) keys for clients that are allowed to do zone transfers.</p>
<p>“ANY”, to allow any client.</p>
<p>“ANY_NS”, to allow only the nameservers listed in
this zone.</p>
<p>“NONE”, to deny all zone transfer requests.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ADDRESS_AC</p></li>
<li><p>ANY</p></li>
<li><p>ANY_NS</p></li>
<li><p>NONE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-dc-ns-record-creation">
<h3>ms_dc_ns_record_creation</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ms_dc_ns_record_creation">
ms_dc_ns_record_creation</dt>
<dd></dd></dl>

<p>The list of domain controllers that are allowed to create NS
records for authoritative zones.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">An Infoblox Active Directory Domain Controller object</a> struct array.</p>
<blockquote><p>The field also supports automatic selection of the
domain controllers list based on the specified Auth Zone or MS
Server. You can specify the source object in the following ways:</p>
<p>Using the IP addresses of all MS Servers belonging to the same
Active Directory domain as the MS Server which is specified by
reference or address:</p>
<ul>
<li><p>func:getdcnsrecordcreationlist:SERVERS_IN_DOMAIN,&lt;reference&gt;</p></li>
<li><p>func:getdcnsrecordcreationlist:SERVERS_IN_DOMAIN,&lt;address&gt;</p></li>
</ul>
<p>Using the list from an existing Active Directory zone which is
specified by reference or fqdn/view (optional, if the view
is not specified, the default view will be used):</p>
<ul>
<li><p>func:getdcnsrecordcreationlist:ZONE,&lt;reference&gt;</p></li>
<li><p>func:getdcnsrecordcreationlist:ZONE,&lt;fqdn&gt;[,&lt;view&gt;]</p></li>
</ul>
<p>NOTE: Automatic selection is supported only for JSON and XML
requests.</p>
<p>Examples:</p>
<ul>
<li><p>func:getdcnsrecordcreationlist:SERVERS_IN_DOMAIN,msserver/ZG54dfgsrDEFfsfsLzA:10.0.0.1</p></li>
<li><p>func:getdcnsrecordcreationlist:SERVERS_IN_DOMAIN,10.0.0.1</p></li>
<li><p>func:getdcnsrecordcreationlist:ZONE,auth_zone/ZG54dfgsrDEFfsfsLzA:zone.com/default</p></li>
<li><p>func:getdcnsrecordcreationlist:ZONE,zone.com,external</p></li>
</ul>
</blockquote>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-ddns-mode">
<h3>ms_ddns_mode</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ms_ddns_mode">
ms_ddns_mode</dt>
<dd></dd></dl>

<p>Determines whether an Active Directory-integrated zone with a
Microsoft DNS server as primary allows dynamic updates. Valid
values are:</p>
<p>“SECURE” if the zone allows secure updates only.</p>
<p>“NONE” if the zone forbids dynamic updates.</p>
<p>“ANY” if the zone accepts both secure and nonsecure updates.</p>
<p>This field is valid only if ms_managed is either “AUTH_PRIMARY”
or “AUTH_BOTH”. If the flag ms_ad_integrated is false, the
value “SECURE” is not allowed.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ANY</p></li>
<li><p>NONE</p></li>
<li><p>SECURE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-managed">
<h3>ms_managed</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ms_managed">
ms_managed</dt>
<dd></dd></dl>

<p>The flag that indicates whether the zone is assigned to a
Microsoft DNS server. This flag returns the authoritative
name server type of the Microsoft DNS server. Valid values are:</p>
<p>“NONE” if the zone is not assigned to any Microsoft DNS server.</p>
<p>“STUB” if the zone is assigned to a Microsoft DNS server as a
stub zone.</p>
<p>“AUTH_PRIMARY” if only the primary server of the zone is a
Microsoft DNS server.</p>
<p>“AUTH_SECONDARY” if only the secondary server of the zone is a
Microsoft DNS server.</p>
<p>“AUTH_BOTH” if both the primary and secondary servers of the zone
are Microsoft DNS servers.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AUTH_BOTH</p></li>
<li><p>AUTH_PRIMARY</p></li>
<li><p>AUTH_SECONDARY</p></li>
<li><p>NONE</p></li>
<li><p>STUB</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ms_managed cannot be updated.</p>
<p>ms_managed cannot be written.</p>
</section>
<section id="ms-primaries">
<h3>ms_primaries</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ms_primaries">
ms_primaries</dt>
<dd></dd></dl>

<p>The list with the Microsoft DNS servers that are
primary servers for the zone. Although a zone
typically has just one primary name server, you
can specify up to ten independent servers for a
single zone.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Msserver Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-read-only">
<h3>ms_read_only</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ms_read_only">
ms_read_only</dt>
<dd></dd></dl>

<p>Determines if a Grid member manages the zone served by a
Microsoft DNS server in read-only mode. This flag is true
when a Grid member manages the zone in read-only mode, false
otherwise.</p>
<p>When the zone has the ms_read_only flag set to True, no
changes can be made to this zone.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ms_read_only cannot be updated.</p>
<p>ms_read_only cannot be written.</p>
</section>
<section id="ms-secondaries">
<h3>ms_secondaries</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ms_secondaries">
ms_secondaries</dt>
<dd></dd></dl>

<p>The list with the Microsoft DNS servers that are
secondary servers for the zone.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Msserver Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-sync-disabled">
<h3>ms_sync_disabled</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ms_sync_disabled">
ms_sync_disabled</dt>
<dd></dd></dl>

<p>This flag controls whether this zone is synchronized with
Microsoft DNS servers.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ms-sync-master-name">
<h3>ms_sync_master_name</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ms_sync_master_name">
ms_sync_master_name</dt>
<dd></dd></dl>

<p>The name of MS synchronization master for this zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ms_sync_master_name cannot be updated.</p>
<p>ms_sync_master_name cannot be written.</p>
</section>
<section id="network-associations">
<h3>network_associations</h3>
<dl class="wapi attribute">
<dt id="zone_auth.network_associations">
network_associations</dt>
<dd></dd></dl>

<p>The list with the associated network/network container
information.</p>
<p><strong>Type</strong></p>
<p>An array of the following objects: <a href="#legacy-link-">network</a>, <a href="#legacy-link-">networkcontainer</a>, <a href="#legacy-link-">ipv6network</a>, <a href="#legacy-link-">ipv6networkcontainer</a>.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The network_associations cannot be updated.</p>
<p>network_associations cannot be written.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="zone_auth.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the network view in which this zone resides.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p>
</section>
<section id="notify-delay">
<h3>notify_delay</h3>
<dl class="wapi attribute">
<dt id="zone_auth.notify_delay">
notify_delay</dt>
<dd></dd></dl>

<p>The number of seconds in delay with which notify messages are
sent to secondaries.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>5</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>notify_delay is associated with the field <a href="#legacy-link-#zone-auth-use-notify-delay">use_notify_delay</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="ns-group">
<h3>ns_group</h3>
<dl class="wapi attribute">
<dt id="zone_auth.ns_group">
ns_group</dt>
<dd></dd></dl>

<p>The name server group that serves DNS for this zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="parent">
<h3>parent</h3>
<dl class="wapi attribute">
<dt id="zone_auth.parent">
parent</dt>
<dd></dd></dl>

<p>The parent zone of this zone.</p>
<p>Note that when searching for reverse zones, the “in-addr.arpa”
notation should be used.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The parent cannot be updated.</p>
<p>parent cannot be written.</p>
</section>
<section id="prefix">
<h3>prefix</h3>
<dl class="wapi attribute">
<dt id="zone_auth.prefix">
prefix</dt>
<dd></dd></dl>

<p>The RFC2317 prefix value of this DNS zone.</p>
<p>Use this field only when the netmask is greater than 24 bits; that
is, for a mask between 25 and 31 bits. Enter a prefix, such as the
name of the allocated address block. The prefix can be alphanumeric
characters, such as 128/26 , 128-189 , or sub-B.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="primary-type">
<h3>primary_type</h3>
<dl class="wapi attribute">
<dt id="zone_auth.primary_type">
primary_type</dt>
<dd></dd></dl>

<p>The type of the primary server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>External</p></li>
<li><p>Grid</p></li>
<li><p>Microsoft</p></li>
<li><p>None</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The primary_type cannot be updated.</p>
<p>primary_type cannot be written.</p>
</section>
<section id="record-name-policy">
<h3>record_name_policy</h3>
<dl class="wapi attribute">
<dt id="zone_auth.record_name_policy">
record_name_policy</dt>
<dd></dd></dl>

<p>The hostname policy for records under this zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>record_name_policy is associated with the field <a href="#legacy-link-#zone-auth-use-record-name-policy">use_record_name_policy</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="records-monitored">
<h3>records_monitored</h3>
<dl class="wapi attribute">
<dt id="zone_auth.records_monitored">
records_monitored</dt>
<dd></dd></dl>

<p>Determines if this zone is also monitoring resource records.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The records_monitored cannot be updated.</p>
<p>records_monitored cannot be written.</p>
</section>
<section id="restart-if-needed">
<h3>restart_if_needed</h3>
<dl class="wapi attribute">
<dt id="zone_auth.restart_if_needed">
restart_if_needed</dt>
<dd></dd></dl>

<p>Restarts the member service.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>restart_if_needed is not readable.</p>
</section>
<section id="rr-not-queried-enabled-time">
<h3>rr_not_queried_enabled_time</h3>
<dl class="wapi attribute">
<dt id="zone_auth.rr_not_queried_enabled_time">
rr_not_queried_enabled_time</dt>
<dd></dd></dl>

<p>The time data collection for Not Queried Resource Record
was enabled for this zone.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The rr_not_queried_enabled_time cannot be updated.</p>
<p>rr_not_queried_enabled_time cannot be written.</p>
</section>
<section id="scavenging-settings">
<h3>scavenging_settings</h3>
<dl class="wapi attribute">
<dt id="zone_auth.scavenging_settings">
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
<p>scavenging_settings is associated with the field <a href="#legacy-link-#zone-auth-use-scavenging-settings">use_scavenging_settings</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="set-soa-serial-number">
<h3>set_soa_serial_number</h3>
<dl class="wapi attribute">
<dt id="zone_auth.set_soa_serial_number">
set_soa_serial_number</dt>
<dd></dd></dl>

<p>The serial number in the SOA record incrementally changes every
time the record is modified. The Infoblox appliance allows you
to change the serial number (in the SOA record) for the primary
server so it is higher than the secondary server, thereby
ensuring zone transfers come from the primary server (as they
should). To change the serial number you need to set a new value
at “soa_serial_number” and pass “set_soa_serial_number” as True.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>set_soa_serial_number is not readable.</p>
</section>
<section id="soa-default-ttl">
<h3>soa_default_ttl</h3>
<dl class="wapi attribute">
<dt id="zone_auth.soa_default_ttl">
soa_default_ttl</dt>
<dd></dd></dl>

<p>The Time to Live (TTL) value of the SOA record of this zone.
This value is the number of seconds that data is cached.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>soa_default_ttl is associated with the field <a href="#legacy-link-#zone-auth-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="soa-email">
<h3>soa_email</h3>
<dl class="wapi attribute">
<dt id="zone_auth.soa_email">
soa_email</dt>
<dd></dd></dl>

<p>The SOA email value for this zone.
This value can be in unicode format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>soa_email is associated with the field <a href="#legacy-link-#zone-auth-use-soa-email">use_soa_email</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="soa-expire">
<h3>soa_expire</h3>
<dl class="wapi attribute">
<dt id="zone_auth.soa_expire">
soa_expire</dt>
<dd></dd></dl>

<p>This setting defines the amount of time, in seconds, after which
the secondary server stops giving out answers about the zone
because the zone data is too old to be useful. The default is
one week.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>soa_expire is associated with the field <a href="#legacy-link-#zone-auth-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="soa-negative-ttl">
<h3>soa_negative_ttl</h3>
<dl class="wapi attribute">
<dt id="zone_auth.soa_negative_ttl">
soa_negative_ttl</dt>
<dd></dd></dl>

<p>The negative Time to Live (TTL) value of the SOA of the zone
indicates how long a secondary server can cache data for “Does
Not Respond” responses.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>soa_negative_ttl is associated with the field <a href="#legacy-link-#zone-auth-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="soa-refresh">
<h3>soa_refresh</h3>
<dl class="wapi attribute">
<dt id="zone_auth.soa_refresh">
soa_refresh</dt>
<dd></dd></dl>

<p>This indicates the interval at which a secondary server sends a
message to the primary server for a zone to check that its data
is current, and retrieve fresh data if it is not.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>soa_refresh is associated with the field <a href="#legacy-link-#zone-auth-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="soa-retry">
<h3>soa_retry</h3>
<dl class="wapi attribute">
<dt id="zone_auth.soa_retry">
soa_retry</dt>
<dd></dd></dl>

<p>This indicates how long a secondary server must wait before
attempting to recontact the primary server after a connection
failure between the two servers occurs.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>soa_retry is associated with the field <a href="#legacy-link-#zone-auth-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="soa-serial-number">
<h3>soa_serial_number</h3>
<dl class="wapi attribute">
<dt id="zone_auth.soa_serial_number">
soa_serial_number</dt>
<dd></dd></dl>

<p>The serial number in the SOA record incrementally changes every
time the record is modified. The Infoblox appliance allows you
to change the serial number (in the SOA record) for the primary
server so it is higher than the secondary server, thereby
ensuring zone transfers come from the primary server (as they
should). To change the serial number you need to set a new value
at “soa_serial_number” and pass “set_soa_serial_number” as True.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="srgs">
<h3>srgs</h3>
<dl class="wapi attribute">
<dt id="zone_auth.srgs">
srgs</dt>
<dd></dd></dl>

<p>The associated shared record groups of a DNS zone.</p>
<p>If a shared record group is associated with a zone, then
all shared records in a shared record group will be shared
in the zone.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="update-forwarding">
<h3>update_forwarding</h3>
<dl class="wapi attribute">
<dt id="zone_auth.update_forwarding">
update_forwarding</dt>
<dd></dd></dl>

<p>Use this field to allow or deny dynamic DNS
updates that are forwarded from specific IPv4/IPv6
addresses, networks, or a named ACL. You can also
provide TSIG keys for clients that are allowed or
denied to perform zone updates. This setting
overrides the member-level setting.</p>
<p><strong>Type</strong></p>
<p>One of the following: <a href="/reference/structs/">Address ac</a> struct, <a href="/reference/structs/">TSIG ac</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-allow-active-dir">
<h3>use_allow_active_dir</h3>
<dl class="wapi attribute">
<dt id="zone_auth.use_allow_active_dir">
use_allow_active_dir</dt>
<dd></dd></dl>

<p>Use flag for: allow_active_dir</p>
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
<dt id="zone_auth.use_allow_query">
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
<dt id="zone_auth.use_allow_transfer">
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
<section id="use-allow-update">
<h3>use_allow_update</h3>
<dl class="wapi attribute">
<dt id="zone_auth.use_allow_update">
use_allow_update</dt>
<dd></dd></dl>

<p>Use flag for: allow_update</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-allow-update-forwarding">
<h3>use_allow_update_forwarding</h3>
<dl class="wapi attribute">
<dt id="zone_auth.use_allow_update_forwarding">
use_allow_update_forwarding</dt>
<dd></dd></dl>

<p>Use flag for: allow_update_forwarding</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-check-names-policy">
<h3>use_check_names_policy</h3>
<dl class="wapi attribute">
<dt id="zone_auth.use_check_names_policy">
use_check_names_policy</dt>
<dd></dd></dl>

<p>Apply policy to dynamic updates and inbound zone transfers (This
value applies only if the host name restriction policy is set to
“Strict Hostname Checking”.)</p>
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
<dt id="zone_auth.use_copy_xfer_to_notify">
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
<section id="use-ddns-force-creation-timestamp-update">
<h3>use_ddns_force_creation_timestamp_update</h3>
<dl class="wapi attribute">
<dt id="zone_auth.use_ddns_force_creation_timestamp_update">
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
<dt id="zone_auth.use_ddns_patterns_restriction">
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
<dt id="zone_auth.use_ddns_principal_security">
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
<dt id="zone_auth.use_ddns_restrict_protected">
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
<dt id="zone_auth.use_ddns_restrict_static">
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
<section id="use-dnssec-key-params">
<h3>use_dnssec_key_params</h3>
<dl class="wapi attribute">
<dt id="zone_auth.use_dnssec_key_params">
use_dnssec_key_params</dt>
<dd></dd></dl>

<p>Use flag for: dnssec_key_params</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-external-primary">
<h3>use_external_primary</h3>
<dl class="wapi attribute">
<dt id="zone_auth.use_external_primary">
use_external_primary</dt>
<dd></dd></dl>

<p>This flag controls whether the zone is using an external
primary.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-grid-zone-timer">
<h3>use_grid_zone_timer</h3>
<dl class="wapi attribute">
<dt id="zone_auth.use_grid_zone_timer">
use_grid_zone_timer</dt>
<dd></dd></dl>

<p>Use flag for: soa_default_ttl
, soa_expire, soa_negative_ttl, soa_refresh, soa_retry</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-import-from">
<h3>use_import_from</h3>
<dl class="wapi attribute">
<dt id="zone_auth.use_import_from">
use_import_from</dt>
<dd></dd></dl>

<p>Use flag for: import_from</p>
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
<dt id="zone_auth.use_notify_delay">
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
<section id="use-record-name-policy">
<h3>use_record_name_policy</h3>
<dl class="wapi attribute">
<dt id="zone_auth.use_record_name_policy">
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
<section id="use-scavenging-settings">
<h3>use_scavenging_settings</h3>
<dl class="wapi attribute">
<dt id="zone_auth.use_scavenging_settings">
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
<section id="use-soa-email">
<h3>use_soa_email</h3>
<dl class="wapi attribute">
<dt id="zone_auth.use_soa_email">
use_soa_email</dt>
<dd></dd></dl>

<p>Use flag for: soa_email</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>None</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="using-srg-associations">
<h3>using_srg_associations</h3>
<dl class="wapi attribute">
<dt id="zone_auth.using_srg_associations">
using_srg_associations</dt>
<dd></dd></dl>

<p>This is true if the zone is associated with a shared
record group.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The using_srg_associations cannot be updated.</p>
<p>using_srg_associations cannot be written.</p>
</section>
<section id="view">
<h3>view</h3>
<dl class="wapi attribute">
<dt id="zone_auth.view">
view</dt>
<dd></dd></dl>

<p>The name of the DNS view in which the zone resides.
Example “external”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>The default DNS view</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The view is part of the base object.</p>
</section>
<section id="zone-format">
<h3>zone_format</h3>
<dl class="wapi attribute">
<dt id="zone_auth.zone_format">
zone_format</dt>
<dd></dd></dl>

<p>Determines the format of this zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FORWARD</p></li>
<li><p>IPV4</p></li>
<li><p>IPV6</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>FORWARD</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The zone_format cannot be updated.</p>
</section>
<section id="zone-not-queried-enabled-time">
<h3>zone_not_queried_enabled_time</h3>
<dl class="wapi attribute">
<dt id="zone_auth.zone_not_queried_enabled_time">
zone_not_queried_enabled_time</dt>
<dd></dd></dl>

<p>The time when “DNS Zones Last Queried” was turned on for this
zone.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The zone_not_queried_enabled_time cannot be updated.</p>
<p>zone_not_queried_enabled_time cannot be written.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="copyzonerecords">
<h3>copyzonerecords</h3>
<p>This function is used to copy records from this zone to another
authoritative zone.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>clear_destination_first</strong> ( Bool. )
Determines whether the records in destination zone are removed
before copying.
The default value is “False”.</p>
<p><strong>destination_zone</strong> ( String. ). This parameter is mandatory.
The destination DNS zone.</p>
<p><strong>replace_existing_records</strong> ( Bool. )
Determines whether the records in destination zone are replaced
by copying records.
The default value is “False”.</p>
<p><strong>select_records</strong> ( String. Valid values are: “A”, “AAAA”, “CNAME”, “MX”, “PTR”, “SRV”, “TLSA”, “TXT”, “HOST”, “BULK_HOST”, “DNAME”, “NAPTR”, “CAA”, “Unknown”, “SVCB”, “HTTPS” )
The types of records that should be copied. Omit this parameter to
copy all records.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="dnssec-export">
<h3>dnssec_export</h3>
<p>This function is used to download DNSSEC zone
DS and DNSKEY records and trust anchors for
this particular zone from the appliance.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>operation</strong> ( String. Valid values are: “EXPORT_DS”, “EXPORT_ANCHORS”, “EXPORT_DNSKEY” ). This parameter is mandatory.
Export operation.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="dnssec-get-zone-keys">
<h3>dnssec_get_zone_keys</h3>
<p>This function is used to download DNSSEC zone
keys for this particular zone from the appliance.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>key_pair_type</strong> ( String. Valid values are: “KSK”, “ZSK” ). This parameter is mandatory.
Key pair to export.</p>
<p><strong>Output fields</strong></p>
<p><strong>token</strong> ( String. )
The token used for calling the downloadcomplete function.</p>
<p><strong>url</strong> ( String. )
For local (not remote) uploads, the URL from which the requested file
is downloaded.</p>
</section>
<section id="dnssec-operation">
<h3>dnssec_operation</h3>
<p>This function performs DNSSEC operations on the zone.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>buffer</strong> ( String. )
This field contains the imported KSK or DS record. The value
must be a KSK or DS record, and it must belong
to an immediate subzone of the zone to which the record
is being imported. For more information, refer to the
“DS Resource Records” section in the Infoblox NIOS Administrator
Guide.”</p>
<p><strong>operation</strong> ( String. Valid values are: “IMPORT_DS”, “ROLLOVER_KSK”, “SIGN”, “UNSIGN”, “ROLLOVER_ZSK”, “RESIGN” ). This parameter is mandatory.
The DNSSEC operation to perform. When importing a keyset
via “IMPORT_DS” the buffer field is mandatory;
otherwise, it is ignored.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="dnssec-set-zone-keys">
<h3>dnssec_set_zone_keys</h3>
<p>This function is used to upload DNSSEC zone
keys for this particular zone.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>key_pair_type</strong> ( String. Valid values are: “KSK”, “ZSK” ). This parameter is mandatory.
Key pair to import.</p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by the uploadinit function call.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="dnssecgetkskrollover">
<h3>dnssecgetkskrollover</h3>
<p>This function is used to get the KSK rollover information.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>num_days_to_countdown</strong> ( Unsigned integer. )
The number of days since the warning has been sent and before the
rollover period expires.
The default value is “7”.</p>
<p><strong>Output fields</strong></p>
<p><strong>zones</strong> ( A/An <a href="/reference/structs/">The zone rollover information structure</a> struct array. )
The list of rollover information per zone.</p>
</section>
<section id="execute-dns-parent-check">
<h3>execute_dns_parent_check</h3>
<p>This function executes a check for DNS records from
parent domain name servers for the zone.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="lock-unlock-zone">
<h3>lock_unlock_zone</h3>
<p>This function is used to lock or unlock a zone to prevent
other administrators from making conflicting changes.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>operation</strong> ( String. Valid values are: “LOCK”, “UNLOCK” ). This parameter is mandatory.
The operation to perform.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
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
<section id="delete-arguments">
<h2>Delete arguments</h2>
<p>These fields are used only as delete arguments. They are not actual members of the object and therefore will never be returned by the server with this name unless they are nested return fields.</p>
<section id="remove-subzones">
<h3>remove_subzones</h3>
<dl class="wapi attribute">
<dt id="zone_auth.remove_subzones">
remove_subzones</dt>
<dd></dd></dl>

<p>Remove subzones delete option. Determines whether all child objects
should be removed alongside with the parent zone or child
objects should be assigned to another parental zone. By default
child objects are deleted with the parent zone.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Notes</strong></p>
<p>remove_subzones is a delete argument.</p>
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
<tr class="row-even"><td><p>address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_active_dir</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_fixed_rrset_order</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>allow_gss_tsig_for_underscore_zone</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>allow_update_forwarding</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>aws_rte53_zone_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>copy_xfer_to_notify</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>create_ptr_for_bulk_hosts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>create_ptr_for_hosts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>create_underscore_zones</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>disable_forwarding</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>display_domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_fqdn</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_integrity_enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_integrity_frequency</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_integrity_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dns_integrity_verbose_logging</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_soa_email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>dnssec_keys</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_ksk_rollover_date</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_zsk_rollover_date</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>do_host_abstraction</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>effective_check_names_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>effective_record_name_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>external_primaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>external_secondaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>fqdn</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>grid_primary</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>grid_primary_shared_with_ms_parent_delegation</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>grid_secondaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>import_from</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_dnssec_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>is_dnssec_signed</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_multimaster</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_queried</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_queried_acl</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>locked</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>locked_by</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mask_prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>member_soa_mnames</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>member_soa_serials</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mgm_private</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mgm_private_overridable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_ad_integrated</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_allow_transfer</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_allow_transfer_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_dc_ns_record_creation</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_ddns_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_managed</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_primaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_read_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_secondaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_sync_disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_sync_master_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network_associations</p></td>
<td><p>obj</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>ns_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>parent</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>primary_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>records_monitored</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>restart_if_needed</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rr_not_queried_enabled_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>set_soa_serial_number</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_default_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_expire</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_negative_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_refresh</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_retry</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_serial_number</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>srgs</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>update_forwarding</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_allow_active_dir</p></td>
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
<tr class="row-even"><td><p>use_allow_update</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_allow_update_forwarding</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_check_names_policy</p></td>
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
<tr class="row-even"><td><p>use_ddns_force_creation_timestamp_update</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_patterns_restriction</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_principal_security</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_restrict_protected</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_restrict_static</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dnssec_key_params</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_external_primary</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_grid_zone_timer</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_import_from</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_notify_delay</p></td>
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
<tr class="row-odd"><td><p>use_scavenging_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_soa_email</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>using_srg_associations</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>zone_format</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>zone_not_queried_enabled_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
<section id="delete-arguments-list">
<h2>Delete Arguments List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Argument</p></th>
<th class="head"><p>Type</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>remove_subzones</p></td>
<td><p>Bool</p></td>
</tr>
</tbody>
</table>
</section>
</section>
