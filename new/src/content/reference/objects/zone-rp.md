---
layout: "layouts/object.njk"
title: "zone_rp : DNS Response Policy Zone object."
objectName: "zone_rp"
objectTitle: "DNS Response Policy Zone object"
description: "DNS RPZs (Response Policy Zones), a technology developed by ISC (Internet System Consortium) for allowing reputable sources to dynamically communicate domain name reputation so you can implement policy controls for DNS lookups. You can configure RPZs and define RPZ rules to block DNS resolution for malicious or unauthorized domain names, or redirect clients to a walled garden by substituting responses. You can assign actions to RPZ rules. For example, abc.com can have an action of pass thru or substitute (domain) with the domain xyz.com. You can also configure a Grid member to act as a lead secondary that receives RPZ updates from external reputation sources and redistributes the updates to other Grid members."
sourcePath: "current/10.113.21.71/wapidoc/objects/zone_rp.html"
permalink: "/reference/objects/zone-rp/index.html"
---

## Purpose

DNS RPZs (Response Policy Zones), a technology developed by ISC (Internet System Consortium) for allowing reputable sources to dynamically communicate domain name reputation so you can implement policy controls for DNS lookups. You can configure RPZs and define RPZ rules to block DNS resolution for malicious or unauthorized domain names, or redirect clients to a walled garden by substituting responses. You can assign actions to RPZ rules. For example, abc.com can have an action of pass thru or substitute (domain) with the domain xyz.com. You can also configure a Grid member to act as a lead secondary that receives RPZ updates from external reputation sources and redistributes the updates to other Grid members.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/zone_rp` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/zone_rp` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `fqdn`
- `substitute_name`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-450-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-450-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-450-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-450-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-450-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-450-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-450-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-450-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-450-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-450-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_rp?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-450-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-450-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/zone_rp"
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
<div id="tabs-450-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-450-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_rp?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-450-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-450-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/zone_rp?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-451-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-451-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-451-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-451-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-451-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-451-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-451-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-451-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-451-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-451-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "fqdn": "<fqdn>",   "substitute_name": "<substitute_name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_rp"
```

</div>
<div id="tabs-451-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-451-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "fqdn": "<fqdn>",
  "substitute_name": "<substitute_name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/zone_rp",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-451-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-451-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "fqdn": "<fqdn>",   "substitute_name": "<substitute_name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_rp"
```

</div>
<div id="tabs-451-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-451-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "fqdn": "<fqdn>",
  "substitute_name": "<substitute_name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/zone_rp"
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
    "_ref": "zone_rp/<object-reference>",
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

<section id="zone-rp-dns-response-policy-zone-object">

<p>DNS RPZs (Response Policy Zones), a technology developed by ISC (Internet
System Consortium) for allowing reputable sources to dynamically communicate
domain name reputation so you can implement policy controls for DNS lookups.
You can configure RPZs and define RPZ rules to block DNS resolution for
malicious or unauthorized domain names, or redirect clients to a walled garden
by substituting responses. You can assign actions to RPZ rules. For example,
abc.com can have an action of pass thru or substitute (domain) with the domain
xyz.com. You can also configure a Grid member to act as a lead secondary that
receives RPZ updates from external reputation sources and redistributes the
updates to other Grid members.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<dl>
<dt>References to zone_rp are <a href="/getting-started/overview/">object references</a>.</dt><dd><p>The <em>name</em> part of a DNS Response Policy Zone object reference has
the following components:</p>
<blockquote><ul>
<li><p>FQDN of the zone</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: zone_rp/ZG5zLmJpbmRfY25h:some.name.com/myview</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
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
<tr class="row-odd"><td><p>substitute_name</p></td>
<td><p>See the field description for more information</p></td>
</tr>
</tbody>
</table>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="zone_rp.address">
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
<dt id="zone_rp.comment">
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
<dt id="zone_rp.disable">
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
<dt id="zone_rp.display_domain">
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
<section id="dns-soa-email">
<h3>dns_soa_email</h3>
<dl class="wapi attribute">
<dt id="zone_rp.dns_soa_email">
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
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="zone_rp.extattrs">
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
<dt id="zone_rp.external_primaries">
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
<dt id="zone_rp.external_secondaries">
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
<section id="fireeye-rule-mapping">
<h3>fireeye_rule_mapping</h3>
<dl class="wapi attribute">
<dt id="zone_rp.fireeye_rule_mapping">
fireeye_rule_mapping</dt>
<dd></dd></dl>

<p>Rules to map fireeye alerts.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Fireeye Rule Mapping</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="fqdn">
<h3>fqdn</h3>
<dl class="wapi attribute">
<dt id="zone_rp.fqdn">
fqdn</dt>
<dd></dd></dl>

<p>The name of this DNS zone in <a href="/reference/glossary/">FQDN</a>
format.</p>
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
<dt id="zone_rp.grid_primary">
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
<section id="grid-secondaries">
<h3>grid_secondaries</h3>
<dl class="wapi attribute">
<dt id="zone_rp.grid_secondaries">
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
<section id="locked">
<h3>locked</h3>
<dl class="wapi attribute">
<dt id="zone_rp.locked">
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
<dt id="zone_rp.locked_by">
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
<section id="log-rpz">
<h3>log_rpz</h3>
<dl class="wapi attribute">
<dt id="zone_rp.log_rpz">
log_rpz</dt>
<dd></dd></dl>

<p>Determines whether RPZ logging enabled or not at zone level.
When this is set to False, the logging is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>log_rpz is associated with the field <a href="#legacy-link-#zone-rp-use-log-rpz">use_log_rpz</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="mask-prefix">
<h3>mask_prefix</h3>
<dl class="wapi attribute">
<dt id="zone_rp.mask_prefix">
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
<dt id="zone_rp.member_soa_mnames">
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
<dt id="zone_rp.member_soa_serials">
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
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="zone_rp.network_view">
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
<section id="ns-group">
<h3>ns_group</h3>
<dl class="wapi attribute">
<dt id="zone_rp.ns_group">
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
<dt id="zone_rp.parent">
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
<dt id="zone_rp.prefix">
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
<dt id="zone_rp.primary_type">
primary_type</dt>
<dd></dd></dl>

<p>The type of the primary server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>External</p></li>
<li><p>Grid</p></li>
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
<dt id="zone_rp.record_name_policy">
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
<p>record_name_policy is associated with the field <a href="#legacy-link-#zone-rp-use-record-name-policy">use_record_name_policy</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rpz-drop-ip-rule-enabled">
<h3>rpz_drop_ip_rule_enabled</h3>
<dl class="wapi attribute">
<dt id="zone_rp.rpz_drop_ip_rule_enabled">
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
<p>rpz_drop_ip_rule_enabled is associated with the field <a href="#legacy-link-#zone-rp-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rpz-drop-ip-rule-min-prefix-length-ipv4">
<h3>rpz_drop_ip_rule_min_prefix_length_ipv4</h3>
<dl class="wapi attribute">
<dt id="zone_rp.rpz_drop_ip_rule_min_prefix_length_ipv4">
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
<p>rpz_drop_ip_rule_min_prefix_length_ipv4 is associated with the field <a href="#legacy-link-#zone-rp-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rpz-drop-ip-rule-min-prefix-length-ipv6">
<h3>rpz_drop_ip_rule_min_prefix_length_ipv6</h3>
<dl class="wapi attribute">
<dt id="zone_rp.rpz_drop_ip_rule_min_prefix_length_ipv6">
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
<p>rpz_drop_ip_rule_min_prefix_length_ipv6 is associated with the field <a href="#legacy-link-#zone-rp-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="rpz-last-updated-time">
<h3>rpz_last_updated_time</h3>
<dl class="wapi attribute">
<dt id="zone_rp.rpz_last_updated_time">
rpz_last_updated_time</dt>
<dd></dd></dl>

<p>The timestamp of the last update for zone data.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The rpz_last_updated_time cannot be updated.</p>
<p>rpz_last_updated_time cannot be written.</p>
</section>
<section id="rpz-policy">
<h3>rpz_policy</h3>
<dl class="wapi attribute">
<dt id="zone_rp.rpz_policy">
rpz_policy</dt>
<dd></dd></dl>

<p>The response policy zone override policy.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DISABLED</p></li>
<li><p>GIVEN</p></li>
<li><p>NODATA</p></li>
<li><p>NXDOMAIN</p></li>
<li><p>PASSTHRU</p></li>
<li><p>SUBSTITUTE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>GIVEN</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="rpz-priority">
<h3>rpz_priority</h3>
<dl class="wapi attribute">
<dt id="zone_rp.rpz_priority">
rpz_priority</dt>
<dd></dd></dl>

<p>The priority of this response policy zone.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The rpz_priority cannot be updated.</p>
<p>rpz_priority cannot be written.</p>
</section>
<section id="rpz-priority-end">
<h3>rpz_priority_end</h3>
<dl class="wapi attribute">
<dt id="zone_rp.rpz_priority_end">
rpz_priority_end</dt>
<dd></dd></dl>

<p>This number is for UI to identify the end of qualified
zone list.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The rpz_priority_end cannot be updated.</p>
<p>rpz_priority_end cannot be written.</p>
</section>
<section id="rpz-severity">
<h3>rpz_severity</h3>
<dl class="wapi attribute">
<dt id="zone_rp.rpz_severity">
rpz_severity</dt>
<dd></dd></dl>

<p>The severity of this response policy zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CRITICAL</p></li>
<li><p>INFORMATIONAL</p></li>
<li><p>MAJOR</p></li>
<li><p>WARNING</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>MAJOR</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="rpz-type">
<h3>rpz_type</h3>
<dl class="wapi attribute">
<dt id="zone_rp.rpz_type">
rpz_type</dt>
<dd></dd></dl>

<p>The type of rpz zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>FEED</p></li>
<li><p>FIREEYE</p></li>
<li><p>LOCAL</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>LOCAL</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The rpz_type cannot be updated.</p>
</section>
<section id="set-soa-serial-number">
<h3>set_soa_serial_number</h3>
<dl class="wapi attribute">
<dt id="zone_rp.set_soa_serial_number">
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
<dt id="zone_rp.soa_default_ttl">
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
<p>soa_default_ttl is associated with the field <a href="#legacy-link-#zone-rp-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="soa-email">
<h3>soa_email</h3>
<dl class="wapi attribute">
<dt id="zone_rp.soa_email">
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
<p>soa_email is associated with the field <a href="#legacy-link-#zone-rp-use-soa-email">use_soa_email</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="soa-expire">
<h3>soa_expire</h3>
<dl class="wapi attribute">
<dt id="zone_rp.soa_expire">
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
<p>soa_expire is associated with the field <a href="#legacy-link-#zone-rp-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="soa-negative-ttl">
<h3>soa_negative_ttl</h3>
<dl class="wapi attribute">
<dt id="zone_rp.soa_negative_ttl">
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
<p>soa_negative_ttl is associated with the field <a href="#legacy-link-#zone-rp-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="soa-refresh">
<h3>soa_refresh</h3>
<dl class="wapi attribute">
<dt id="zone_rp.soa_refresh">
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
<p>soa_refresh is associated with the field <a href="#legacy-link-#zone-rp-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="soa-retry">
<h3>soa_retry</h3>
<dl class="wapi attribute">
<dt id="zone_rp.soa_retry">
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
<p>soa_retry is associated with the field <a href="#legacy-link-#zone-rp-use-grid-zone-timer">use_grid_zone_timer</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="soa-serial-number">
<h3>soa_serial_number</h3>
<dl class="wapi attribute">
<dt id="zone_rp.soa_serial_number">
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
<section id="substitute-name">
<h3>substitute_name</h3>
<dl class="wapi attribute">
<dt id="zone_rp.substitute_name">
substitute_name</dt>
<dd></dd></dl>

<p>The canonical name of redirect target in substitute policy of
response policy zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The field is required only when rpz_policy is set to SUBSTITUTE.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-external-primary">
<h3>use_external_primary</h3>
<dl class="wapi attribute">
<dt id="zone_rp.use_external_primary">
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
<dt id="zone_rp.use_grid_zone_timer">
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
<section id="use-log-rpz">
<h3>use_log_rpz</h3>
<dl class="wapi attribute">
<dt id="zone_rp.use_log_rpz">
use_log_rpz</dt>
<dd></dd></dl>

<p>Use flag for: log_rpz</p>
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
<dt id="zone_rp.use_record_name_policy">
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
<section id="use-rpz-drop-ip-rule">
<h3>use_rpz_drop_ip_rule</h3>
<dl class="wapi attribute">
<dt id="zone_rp.use_rpz_drop_ip_rule">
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
<section id="use-soa-email">
<h3>use_soa_email</h3>
<dl class="wapi attribute">
<dt id="zone_rp.use_soa_email">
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
<section id="view">
<h3>view</h3>
<dl class="wapi attribute">
<dt id="zone_rp.view">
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
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="copy-rpz-records">
<h3>copy_rpz_records</h3>
<p>Copy RPZ records (rules) between DNS views.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>clear_destination_first</strong> ( Bool. )
Remove all records in the destination zone before copying the records.
The default value is “False”.</p>
<p><strong>dest_view</strong> ( String. ). This parameter is mandatory.
The destination DNS view.</p>
<p><strong>dest_zone</strong> ( String. ). This parameter is mandatory.
The destination DNS zone.</p>
<p><strong>replace_existing_records</strong> ( Bool. )
Replace any existing records with the copied records
if duplicate records are not allowed.
The default value is “False”.</p>
<p><strong>select_records</strong> ( String. Valid values are: “PassthruIpaddr”, “PassthruDomain”, “BlockNxdomainIpaddr”, “BlockNxdomainDomain”, “BlockNoDataIpaddr”, “BlockNoDataDomain”, “SubstituteARecord”, “SubstituteAAAARecord”, “SubstituteCName”, “SubstituteHTTPSRecord”, “SubstituteMXRecord”, “SubstituteNAPTRRecord”, “SubstitutePTRRecord”, “SubstituteSRVRecord”, “SubstituteSVCBRecord”, “SubstituteTXTRecord”, “SubstituteIPv4AddressRecord”, “SubstituteIPv6AddressRecord”, “SubstituteIPAddressCname”, “PassthruClientIpaddr”, “BlockNxdomainClientIpaddr”, “BlockNoDataClientIpaddr”, “SubstituteClientIPAddressCname” )
Contains types of records that should be copied.
Omit this parameter to copy all records.
The default value is “None”.</p>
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
<tr class="row-odd"><td><p>display_domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>external_primaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>external_secondaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>fireeye_rule_mapping</p></td>
<td><p>struct</p></td>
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
<tr class="row-odd"><td><p>grid_secondaries</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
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
<tr class="row-even"><td><p>log_rpz</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>network_view</p></td>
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
<tr class="row-even"><td><p>primary_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>record_name_policy</p></td>
<td><p>String</p></td>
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
<tr class="row-odd"><td><p>rpz_last_updated_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_priority</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_priority_end</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_severity</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_type</p></td>
<td><p>String</p></td>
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
<tr class="row-odd"><td><p>substitute_name</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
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
<tr class="row-even"><td><p>use_log_rpz</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_record_name_policy</p></td>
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
<tr class="row-odd"><td><p>use_soa_email</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
</section>
