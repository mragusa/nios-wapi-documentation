---
layout: "layouts/object.njk"
title: "zone_stub : DNS Stub Zone object."
objectName: "zone_stub"
objectTitle: "DNS Stub Zone object"
description: "A stub zone contains records that identify the authoritative name servers in the zone. It does not contain resource records for resolving IP addresses to hosts in the zone. Instead, it contains the following records:"
sourcePath: "current/10.113.21.71/wapidoc/objects/zone_stub.html"
permalink: "/reference/objects/zone-stub/index.html"
---

## Purpose

A stub zone contains records that identify the authoritative name servers in the zone. It does not contain resource records for resolving IP addresses to hosts in the zone. Instead, it contains the following records:

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/zone_stub` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/zone_stub` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `fqdn`
- `stub_from`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-452-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-452-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-452-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-452-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-452-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-452-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-452-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-452-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-452-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-452-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_stub?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-452-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-452-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/zone_stub"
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
<div id="tabs-452-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-452-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_stub?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-452-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-452-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/zone_stub?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-453-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-453-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-453-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-453-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-453-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-453-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-453-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-453-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-453-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-453-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "fqdn": "<fqdn>",   "stub_from": "<stub_from>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_stub"
```

</div>
<div id="tabs-453-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-453-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "fqdn": "<fqdn>",
  "stub_from": "<stub_from>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/zone_stub",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-453-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-453-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "fqdn": "<fqdn>",   "stub_from": "<stub_from>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_stub"
```

</div>
<div id="tabs-453-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-453-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "fqdn": "<fqdn>",
  "stub_from": "<stub_from>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/zone_stub"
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
    "_ref": "zone_stub/<object-reference>",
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

<section id="zone-stub-dns-stub-zone-object">

<p>A stub zone contains records that identify the authoritative name servers
in the zone. It does not contain resource records for resolving IP
addresses to hosts in the zone. Instead, it contains the following records:</p>
<p>SOA (Start of Authority) record of the zone</p>
<p>NS (name server) records at the apex of the stub zone</p>
<p>A (Address) records that map the name servers to their IP addresses</p>
<p>Stub zones, like secondary zones, obtain their records from other name
servers. Their records are read only; therefore, administrators do not
manually add, remove, or modify the records.</p>
<p>Stub zone records are also periodically refreshed, just like secondary zone
records. However, secondary name servers contain a complete copy of the
zone data on the primary server. Therefore, zone transfers from a primary
server to a secondary server, or between secondary servers, can increase
CPU usage and consume excessive bandwidth. A name server hosting a stub
zone maintains a much smaller set of records; therefore, updates are less
CPU intensive and consume less bandwidth.
When a name server hosting a stub zone receives a query for a domain name
that it determines is in the stub zone, the name server uses the records
in the stub zone to locate the correct name server to query, eliminating
the need to query the root server.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to zone_stub are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a DNS Stub Zone object reference has the following
components:</p>
<blockquote><ul>
<li><p>FQDN of the zone</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: zone_stub/ZG5zLmhvc3QkLZhd3QuaDE:zone.com/default</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>fqdn, stub_from, view</strong>.</p>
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
<tr class="row-odd"><td><p>stub_from</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="zone_stub.address">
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
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="zone_stub.comment">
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
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="zone_stub.disable">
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
<dt id="zone_stub.disable_forwarding">
disable_forwarding</dt>
<dd></dd></dl>

<p>Determines if the name servers that host the zone should not
forward queries that end with the domain name of the zone to
any configured forwarders.</p>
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
<dt id="zone_stub.display_domain">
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
<dt id="zone_stub.dns_fqdn">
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
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="zone_stub.extattrs">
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
<section id="external-ns-group">
<h3>external_ns_group</h3>
<dl class="wapi attribute">
<dt id="zone_stub.external_ns_group">
external_ns_group</dt>
<dd></dd></dl>

<p>A forward stub server name server group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="fqdn">
<h3>fqdn</h3>
<dl class="wapi attribute">
<dt id="zone_stub.fqdn">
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
<section id="locked">
<h3>locked</h3>
<dl class="wapi attribute">
<dt id="zone_stub.locked">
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
<dt id="zone_stub.locked_by">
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
<dt id="zone_stub.mask_prefix">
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
<section id="mgm-private">
<h3>mgm_private</h3>
<dl class="wapi attribute">
<dt id="zone_stub.mgm_private">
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
<dt id="zone_stub.mgm_private_overridable">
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
<dt id="zone_stub.ms_ad_integrated">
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
<section id="ms-ddns-mode">
<h3>ms_ddns_mode</h3>
<dl class="wapi attribute">
<dt id="zone_stub.ms_ddns_mode">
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
<dt id="zone_stub.ms_managed">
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
<section id="ms-read-only">
<h3>ms_read_only</h3>
<dl class="wapi attribute">
<dt id="zone_stub.ms_read_only">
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
<section id="ms-sync-master-name">
<h3>ms_sync_master_name</h3>
<dl class="wapi attribute">
<dt id="zone_stub.ms_sync_master_name">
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
<section id="ns-group">
<h3>ns_group</h3>
<dl class="wapi attribute">
<dt id="zone_stub.ns_group">
ns_group</dt>
<dd></dd></dl>

<p>A stub member name server group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="parent">
<h3>parent</h3>
<dl class="wapi attribute">
<dt id="zone_stub.parent">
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
<dt id="zone_stub.prefix">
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
<section id="soa-email">
<h3>soa_email</h3>
<dl class="wapi attribute">
<dt id="zone_stub.soa_email">
soa_email</dt>
<dd></dd></dl>

<p>The SOA email for the zone.
This value can be in unicode format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The soa_email cannot be updated.</p>
<p>soa_email cannot be written.</p>
</section>
<section id="soa-expire">
<h3>soa_expire</h3>
<dl class="wapi attribute">
<dt id="zone_stub.soa_expire">
soa_expire</dt>
<dd></dd></dl>

<p>This setting defines the amount of time, in seconds, after which
the secondary server stops giving out answers about the zone
because the zone data is too old to be useful.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The soa_expire cannot be updated.</p>
<p>soa_expire cannot be written.</p>
</section>
<section id="soa-mname">
<h3>soa_mname</h3>
<dl class="wapi attribute">
<dt id="zone_stub.soa_mname">
soa_mname</dt>
<dd></dd></dl>

<p>The SOA mname value for this zone. The Infoblox appliance allows you
to change the name of the primary server on the SOA record that is
automatically created when you initially configure a zone. Use this
method to change the name of the primary server on the SOA record.
For example, you may want to hide the primary server for a zone. If
your device is named dns1.zone.tld, and for security reasons, you
want to show a secondary server called dns2.zone.tld as the primary
server. To do so, you would go to dns1.zone.tld zone (being the true
primary) and change the primary server on the SOA to dns2.zone.tld
to hide the true identity of the real primary server.
This value can be in unicode format.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The soa_mname cannot be updated.</p>
<p>soa_mname cannot be written.</p>
</section>
<section id="soa-negative-ttl">
<h3>soa_negative_ttl</h3>
<dl class="wapi attribute">
<dt id="zone_stub.soa_negative_ttl">
soa_negative_ttl</dt>
<dd></dd></dl>

<p>The negative Time to Live (TTL) value of the SOA of the zone
indicates how long a secondary server can cache data for “Does
Not Respond” responses.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The soa_negative_ttl cannot be updated.</p>
<p>soa_negative_ttl cannot be written.</p>
</section>
<section id="soa-refresh">
<h3>soa_refresh</h3>
<dl class="wapi attribute">
<dt id="zone_stub.soa_refresh">
soa_refresh</dt>
<dd></dd></dl>

<p>This indicates the interval at which a secondary server sends a
message to the primary server for a zone to check that its data
is current, and retrieve fresh data if it is not.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The soa_refresh cannot be updated.</p>
<p>soa_refresh cannot be written.</p>
</section>
<section id="soa-retry">
<h3>soa_retry</h3>
<dl class="wapi attribute">
<dt id="zone_stub.soa_retry">
soa_retry</dt>
<dd></dd></dl>

<p>This indicates how long a secondary server must wait before
attempting to recontact the primary server after a connection
failure between the two servers occurs.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The soa_retry cannot be updated.</p>
<p>soa_retry cannot be written.</p>
</section>
<section id="soa-serial-number">
<h3>soa_serial_number</h3>
<dl class="wapi attribute">
<dt id="zone_stub.soa_serial_number">
soa_serial_number</dt>
<dd></dd></dl>

<p>The serial number in the SOA record incrementally changes every
time the record is modified. The Infoblox appliance allows you
to change the serial number (in the SOA record) for the primary
server so it is higher than the secondary server, thereby
ensuring zone transfers come from the primary server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The soa_serial_number cannot be updated.</p>
<p>soa_serial_number cannot be written.</p>
</section>
<section id="stub-from">
<h3>stub_from</h3>
<dl class="wapi attribute">
<dt id="zone_stub.stub_from">
stub_from</dt>
<dd></dd></dl>

<p>The primary servers (masters) of this stub zone.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">External Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The stub_from is part of the base object.</p>
</section>
<section id="stub-members">
<h3>stub_members</h3>
<dl class="wapi attribute">
<dt id="zone_stub.stub_members">
stub_members</dt>
<dd></dd></dl>

<p>The Grid member servers of this stub zone.</p>
<p>Note that the lead/stealth/grid_replicate/
preferred_primaries/override_preferred_primaries
fields of the struct will be ignored when
set in this field.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Member Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="stub-msservers">
<h3>stub_msservers</h3>
<dl class="wapi attribute">
<dt id="zone_stub.stub_msservers">
stub_msservers</dt>
<dd></dd></dl>

<p>The Microsoft DNS servers of this stub zone.</p>
<p>Note that the stealth field of the struct will be
ignored when set in this field.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Msserver Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="using-srg-associations">
<h3>using_srg_associations</h3>
<dl class="wapi attribute">
<dt id="zone_stub.using_srg_associations">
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
<dt id="zone_stub.view">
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
<dt id="zone_stub.zone_format">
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
</section>
<section id="function-calls">
<h2>Function Calls</h2>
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
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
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
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>external_ns_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>fqdn</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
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
<tr class="row-odd"><td><p>ms_ddns_mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_managed</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>ms_sync_master_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ns_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>parent</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_email</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_expire</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_mname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_negative_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_refresh</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>soa_retry</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>soa_serial_number</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>stub_from</p></td>
<td><p>[struct]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>stub_members</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>stub_msservers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>using_srg_associations</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>zone_format</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
