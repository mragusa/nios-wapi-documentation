---
layout: "layouts/object.njk"
title: "zone_delegated : DNS Delegated Zone object."
objectName: "zone_delegated"
objectTitle: "DNS Delegated Zone object"
description: "Instead of a local name server, remote name servers (which the local server knows) maintain delegated zone data. When the local name server receives a query for a delegated zone, it either responds with the NS record for the delegated zone server (if recursion is disabled on the local server) or it queries the delegated zone server on behalf of the resolver (if recursion is enabled)."
sourcePath: "current/10.113.21.71/wapidoc/objects/zone_delegated.html"
permalink: "/reference/objects/zone-delegated/index.html"
---

## Purpose

Instead of a local name server, remote name servers (which the local server knows) maintain delegated zone data. When the local name server receives a query for a delegated zone, it either responds with the NS record for the delegated zone server (if recursion is disabled on the local server) or it queries the delegated zone server on behalf of the resolver (if recursion is enabled).

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/zone_delegated` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/zone_delegated` | Create an object when required fields are supplied. |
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
<button id="tabs-446-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-446-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-446-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-446-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-446-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-446-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-446-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-446-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-446-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-446-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_delegated?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-446-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-446-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/zone_delegated"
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
<div id="tabs-446-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-446-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_delegated?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-446-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-446-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/zone_delegated?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-447-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-447-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-447-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-447-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-447-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-447-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-447-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-447-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-447-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-447-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "fqdn": "<fqdn>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_delegated"
```

</div>
<div id="tabs-447-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-447-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "fqdn": "<fqdn>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/zone_delegated",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-447-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-447-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "fqdn": "<fqdn>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_delegated"
```

</div>
<div id="tabs-447-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-447-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "fqdn": "<fqdn>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/zone_delegated"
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
    "_ref": "zone_delegated/<object-reference>",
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

<section id="zone-delegated-dns-delegated-zone-object">

<p>Instead of a local name server, remote name servers (which the local server
knows) maintain delegated zone data. When the local name server receives a
query for a delegated zone, it either responds with the NS record for the
delegated zone server (if recursion is disabled on the local server) or it
queries the delegated zone server on behalf of the resolver (if recursion
is enabled).</p>
<p>You can delegate a zone to one or more remote name servers, which are
typically the authoritative primary and secondary servers for the zone.
If recursion is enabled on the local name server, it queries multiple
delegated name servers based on their round-trip times.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to zone_delegated are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a DNS Delegated Zone object reference has the following
components:</p>
<blockquote><ul>
<li><p>FQDN of the zone</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: zone_delegated/ZG5zLmhvc3QkLZhd3QuaDE:zone.com/default</p>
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
<p>The basic version of the object contains the field(s): <strong>delegate_to, fqdn, ns_group, view</strong>.</p>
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
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="zone_delegated.address">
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
<dt id="zone_delegated.comment">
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
<section id="delegate-to">
<h3>delegate_to</h3>
<dl class="wapi attribute">
<dt id="zone_delegated.delegate_to">
delegate_to</dt>
<dd></dd></dl>

<p>This provides information for the remote name server
that maintains data for the delegated zone. The
Infoblox appliance redirects queries for data for the
delegated zone to this remote name server.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">External Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The delegate_to is part of the base object.</p>
</section>
<section id="delegated-ttl">
<h3>delegated_ttl</h3>
<dl class="wapi attribute">
<dt id="zone_delegated.delegated_ttl">
delegated_ttl</dt>
<dd></dd></dl>

<p>You can specify the Time to Live (TTL) values of auto-generated
NS and glue records for a delegated zone. This value is the
number of seconds that data is cached.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>delegated_ttl is associated with the field <a href="#legacy-link-#zone-delegated-use-delegated-ttl">use_delegated_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="zone_delegated.disable">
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
<section id="display-domain">
<h3>display_domain</h3>
<dl class="wapi attribute">
<dt id="zone_delegated.display_domain">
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
<dt id="zone_delegated.dns_fqdn">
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
<section id="enable-rfc2317-exclusion">
<h3>enable_rfc2317_exclusion</h3>
<dl class="wapi attribute">
<dt id="zone_delegated.enable_rfc2317_exclusion">
enable_rfc2317_exclusion</dt>
<dd></dd></dl>

<p>This flag controls whether automatic generation of RFC 2317
CNAMEs for delegated reverse zones overwrite existing PTR
records. The default behavior is to overwrite all the existing
records in the range; this corresponds to
“allow_ptr_creation_in_parent” set to False. However, when
this flag is set to True the existing PTR records are not
overwritten.</p>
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
<dt id="zone_delegated.extattrs">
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
<section id="fqdn">
<h3>fqdn</h3>
<dl class="wapi attribute">
<dt id="zone_delegated.fqdn">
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
<dt id="zone_delegated.locked">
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
<dt id="zone_delegated.locked_by">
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
<dt id="zone_delegated.mask_prefix">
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
<dt id="zone_delegated.mgm_private">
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
<dt id="zone_delegated.mgm_private_overridable">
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
<dt id="zone_delegated.ms_ad_integrated">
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
<dt id="zone_delegated.ms_ddns_mode">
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
<dt id="zone_delegated.ms_managed">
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
<dt id="zone_delegated.ms_read_only">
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
<dt id="zone_delegated.ms_sync_master_name">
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
<dt id="zone_delegated.ns_group">
ns_group</dt>
<dd></dd></dl>

<p>The delegation NS group bound with delegated zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ns_group is part of the base object.</p>
</section>
<section id="parent">
<h3>parent</h3>
<dl class="wapi attribute">
<dt id="zone_delegated.parent">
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
<dt id="zone_delegated.prefix">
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
<section id="use-delegated-ttl">
<h3>use_delegated_ttl</h3>
<dl class="wapi attribute">
<dt id="zone_delegated.use_delegated_ttl">
use_delegated_ttl</dt>
<dd></dd></dl>

<p>Use flag for: delegated_ttl</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="using-srg-associations">
<h3>using_srg_associations</h3>
<dl class="wapi attribute">
<dt id="zone_delegated.using_srg_associations">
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
<dt id="zone_delegated.view">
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
<dt id="zone_delegated.zone_format">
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
<p>This function is used to lock or unlock zone to prevent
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
<tr class="row-even"><td><p>delegate_to</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>delegated_ttl</p></td>
<td><p>Unsigned int</p></td>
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
<tr class="row-odd"><td><p>display_domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dns_fqdn</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_rfc2317_exclusion</p></td>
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
<tr class="row-odd"><td><p>fqdn</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>locked</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>locked_by</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mask_prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>mgm_private_overridable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_ad_integrated</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>ms_read_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_sync_master_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ns_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>use_delegated_ttl</p></td>
<td><p>Bool</p></td>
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
