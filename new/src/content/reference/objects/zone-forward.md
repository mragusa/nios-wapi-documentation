---
layout: "layouts/object.njk"
title: "zone_forward : DNS Forward Zone object."
objectName: "zone_forward"
objectTitle: "DNS Forward Zone object"
description: "When you want to forward queries for data in a particular zone, define the zone as a forward zone and specify one or more name servers that can resolve queries for the zone. For example, define a forward zone so that the NIOS appliance forwards queries about a partners internal site to a name server, which the partner hosts, configured just for other partners to access."
sourcePath: "current/10.113.21.71/wapidoc/objects/zone_forward.html"
permalink: "/reference/objects/zone-forward/index.html"
---

## Purpose

When you want to forward queries for data in a particular zone, define the zone as a forward zone and specify one or more name servers that can resolve queries for the zone. For example, define a forward zone so that the NIOS appliance forwards queries about a partners internal site to a name server, which the partner hosts, configured just for other partners to access.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/zone_forward` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/zone_forward` | Create an object when required fields are supplied. |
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
<button id="tabs-448-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-448-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-448-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-448-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-448-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-448-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-448-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-448-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-448-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-448-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_forward?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-448-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-448-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/zone_forward"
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
<div id="tabs-448-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-448-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_forward?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-448-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-448-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/zone_forward?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-449-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-449-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-449-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-449-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-449-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-449-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-449-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-449-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-449-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-449-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "fqdn": "<fqdn>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_forward"
```

</div>
<div id="tabs-449-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-449-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "fqdn": "<fqdn>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/zone_forward",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-449-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-449-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "fqdn": "<fqdn>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_forward"
```

</div>
<div id="tabs-449-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-449-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "fqdn": "<fqdn>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/zone_forward"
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
    "_ref": "zone_forward/<object-reference>",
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

<section id="zone-forward-dns-forward-zone-object">

<p>When you want to forward queries for data in a particular zone, define the
zone as a forward zone and specify one or more name servers that can
resolve queries for the zone. For example, define a forward zone so that
the NIOS appliance forwards queries about a partners internal site to a
name server, which the partner hosts, configured just for other partners
to access.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to zone_forward are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a DNS Forward Zone object reference has the following
components:</p>
<blockquote><ul>
<li><p>FQDN of the zone</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: zone_forward/ZG5zLmhvc3QkLZhd3QuaDE:zone.com/default</p>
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
<p>The basic version of the object contains the field(s): <strong>external_ns_group, forward_to, fqdn, view</strong>.</p>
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
<dt id="zone_forward.address">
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
<dt id="zone_forward.comment">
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
<dt id="zone_forward.disable">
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
<section id="disable-ns-generation">
<h3>disable_ns_generation</h3>
<dl class="wapi attribute">
<dt id="zone_forward.disable_ns_generation">
disable_ns_generation</dt>
<dd></dd></dl>

<p>Determines whether a auto-generation of NS records
in parent zone is disabled or not. When this is set
to False, the auto-generation is enabled.</p>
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
<dt id="zone_forward.display_domain">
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
<dt id="zone_forward.dns_fqdn">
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
<dt id="zone_forward.extattrs">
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
<dt id="zone_forward.external_ns_group">
external_ns_group</dt>
<dd></dd></dl>

<p>A forward stub server name server group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The external_ns_group is part of the base object.</p>
</section>
<section id="forward-to">
<h3>forward_to</h3>
<dl class="wapi attribute">
<dt id="zone_forward.forward_to">
forward_to</dt>
<dd></dd></dl>

<p>The information for the remote name servers to which
you want the Infoblox appliance to forward queries
for a specified domain name.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">External Server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The forward_to is part of the base object.</p>
</section>
<section id="forwarders-only">
<h3>forwarders_only</h3>
<dl class="wapi attribute">
<dt id="zone_forward.forwarders_only">
forwarders_only</dt>
<dd></dd></dl>

<p>Determines if the appliance sends queries to forwarders only,
and not to other internal or Internet root servers.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="forwarding-servers">
<h3>forwarding_servers</h3>
<dl class="wapi attribute">
<dt id="zone_forward.forwarding_servers">
forwarding_servers</dt>
<dd></dd></dl>

<p>The information for the Grid members to
which you want the Infoblox appliance to forward
queries for a specified domain name.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Forwarding Member Server</a> struct array.</p>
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
<dt id="zone_forward.fqdn">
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
<dt id="zone_forward.locked">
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
<dt id="zone_forward.locked_by">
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
<dt id="zone_forward.mask_prefix">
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
<dt id="zone_forward.mgm_private">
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
<dt id="zone_forward.mgm_private_overridable">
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
<dt id="zone_forward.ms_ad_integrated">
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
<dt id="zone_forward.ms_ddns_mode">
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
<dt id="zone_forward.ms_managed">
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
<dt id="zone_forward.ms_read_only">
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
<dt id="zone_forward.ms_sync_master_name">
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
<dt id="zone_forward.ns_group">
ns_group</dt>
<dd></dd></dl>

<p>A forwarding member name server group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="parent">
<h3>parent</h3>
<dl class="wapi attribute">
<dt id="zone_forward.parent">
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
<dt id="zone_forward.prefix">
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
<section id="using-srg-associations">
<h3>using_srg_associations</h3>
<dl class="wapi attribute">
<dt id="zone_forward.using_srg_associations">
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
<dt id="zone_forward.view">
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
<dt id="zone_forward.zone_format">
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
<tr class="row-odd"><td><p>disable_ns_generation</p></td>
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
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>forward_to</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>forwarders_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>forwarding_servers</p></td>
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
</tbody>
</table>
</section>
</section>
