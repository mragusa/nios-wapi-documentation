---
layout: "layouts/object.njk"
title: "search : Search object."
objectName: "search"
objectTitle: "Search object"
description: "The search object is used to perform global searches for multiple object types in the database. This object contains only search parameters and returns objects that match the search criteria. The returned objects are base objects for the respective object types."
sourcePath: "current/10.113.21.71/wapidoc/objects/search.html"
permalink: "/reference/objects/search/index.html"
---

## Purpose

The search object is used to perform global searches for multiple object types in the database. This object contains only search parameters and returns objects that match the search criteria. The returned objects are base objects for the respective object types.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/search` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/search` | Not supported for this object. |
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
<button id="tabs-380-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-380-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-380-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-380-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-380-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-380-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-380-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-380-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-380-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-380-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/search?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-380-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-380-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/search"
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
<div id="tabs-380-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-380-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/search?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-380-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-380-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/search?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "search/<object-reference>",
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

<section id="search-search-object">

<p>The <strong>search</strong> object is used to perform global searches for multiple object
types in the database. This object contains only search parameters and
returns objects that match the search criteria. The returned objects are
base objects for the respective object types.</p>
<p>Search is the only allowed operation for <strong>search</strong> objects.</p>
<p>NOTE:
Only one of the following can be used each time: ‘address’, ‘mac_address’,
‘duid’ or ‘fqdn’.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p><strong>search</strong> objects are search only and will not be returned.
They can not be referenced.</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link-#">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="search.address">
address</dt>
<dd></dd></dl>

<p>IP address is used as the search criterion.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>address is a search-only field.</p>
</section>
<section id="duid">
<h3>duid</h3>
<dl class="wapi attribute">
<dt id="search.duid">
duid</dt>
<dd></dd></dl>

<p>DUID is used as the search criterion.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>duid is a search-only field.</p>
</section>
<section id="fqdn">
<h3>fqdn</h3>
<dl class="wapi attribute">
<dt id="search.fqdn">
fqdn</dt>
<dd></dd></dl>

<p>FQDN is used as the search criterion. Note that the following special characters
‘{}’, ‘[]’, ‘()’, and ‘+’ are not supported in the regular expression
for an FQDN pattern search.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>fqdn is a search-only field.</p>
</section>
<section id="mac-address">
<h3>mac_address</h3>
<dl class="wapi attribute">
<dt id="search.mac_address">
mac_address</dt>
<dd></dd></dl>

<p>MAC address is used as the search criterion.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>mac_address is a search-only field.</p>
</section>
<section id="objtype">
<h3>objtype</h3>
<dl class="wapi attribute">
<dt id="search.objtype">
objtype</dt>
<dd></dd></dl>

<p>Type of object to search for. If not specified, all object
types will be searched.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>All</p></li>
<li><p>AllNetwork</p></li>
<li><p>AllZone</p></li>
<li><p>IPAMObjects</p></li>
<li><p>ad_auth_service</p></li>
<li><p>admingroup</p></li>
<li><p>adminrole</p></li>
<li><p>adminuser</p></li>
<li><p>allendpoints</p></li>
<li><p>allnsgroup</p></li>
<li><p>approvalworkflow</p></li>
<li><p>awsrte53taskgroup</p></li>
<li><p>awsuser</p></li>
<li><p>azurednstaskgroup</p></li>
<li><p>azureuser</p></li>
<li><p>bulkhost</p></li>
<li><p>certificate:authservice</p></li>
<li><p>ciscoise:notificationrule</p></li>
<li><p>datacollectioncluster</p></li>
<li><p>dhcpfailover</p></li>
<li><p>dhcpoptionspace</p></li>
<li><p>discovery:device</p></li>
<li><p>discovery:deviceinterface</p></li>
<li><p>discovery:memberproperties</p></li>
<li><p>dns64group</p></li>
<li><p>dtc:lbdn</p></li>
<li><p>dtc:monitor:http</p></li>
<li><p>dtc:monitor:icmp</p></li>
<li><p>dtc:monitor:pdp</p></li>
<li><p>dtc:monitor:sip</p></li>
<li><p>dtc:monitor:snmp</p></li>
<li><p>dtc:monitor:tcp</p></li>
<li><p>dtc:pool</p></li>
<li><p>dtc:server</p></li>
<li><p>dtc:topology</p></li>
<li><p>filterfingerprint</p></li>
<li><p>filtermac</p></li>
<li><p>filternac</p></li>
<li><p>filteroption</p></li>
<li><p>filterrelayagent</p></li>
<li><p>fingerprint</p></li>
<li><p>fixedaddress</p></li>
<li><p>fixedaddresstemplate</p></li>
<li><p>ftpuser</p></li>
<li><p>gcpdnstaskgroup</p></li>
<li><p>gcpuser</p></li>
<li><p>gmcschedule</p></li>
<li><p>grid:dhcpproperties</p></li>
<li><p>grid:dns</p></li>
<li><p>grid:filedistribution</p></li>
<li><p>grid:servicerestart:group</p></li>
<li><p>grid:threatinsight</p></li>
<li><p>ipv6dhcpoptionspace</p></li>
<li><p>ipv6filteroption</p></li>
<li><p>ipv6fixedaddress</p></li>
<li><p>ipv6fixedaddresstemplate</p></li>
<li><p>ipv6network</p></li>
<li><p>ipv6networkcontainer</p></li>
<li><p>ipv6networktemplate</p></li>
<li><p>ipv6range</p></li>
<li><p>ipv6rangetemplate</p></li>
<li><p>ipv6sharednetwork</p></li>
<li><p>kerberoskey</p></li>
<li><p>ldap_auth_service</p></li>
<li><p>lease</p></li>
<li><p>macfilteraddress</p></li>
<li><p>mastergrid</p></li>
<li><p>member</p></li>
<li><p>member:dhcpproperties</p></li>
<li><p>member:dns</p></li>
<li><p>member:filedistribution</p></li>
<li><p>member:threatprotection</p></li>
<li><p>mgm:allrecords</p></li>
<li><p>mgm:dhcpobjects</p></li>
<li><p>mgm:discovery_data</p></li>
<li><p>mgm:dnsview</p></li>
<li><p>mgm:exclude</p></li>
<li><p>mgm:grid</p></li>
<li><p>mgm:host</p></li>
<li><p>mgm:lease</p></li>
<li><p>mgm:member</p></li>
<li><p>mgm:network</p></li>
<li><p>mgm:networkview</p></li>
<li><p>mgm:zone</p></li>
<li><p>msserver</p></li>
<li><p>msserver:adsites:domain</p></li>
<li><p>msserver:adsites:site</p></li>
<li><p>msserver:dhcp</p></li>
<li><p>msserver:dns</p></li>
<li><p>mssuperscope</p></li>
<li><p>multiregions</p></li>
<li><p>namedacl</p></li>
<li><p>natgroup</p></li>
<li><p>network</p></li>
<li><p>networkcontainer</p></li>
<li><p>networktemplate</p></li>
<li><p>networkuser</p></li>
<li><p>networkview</p></li>
<li><p>notification:rule</p></li>
<li><p>nsgroup</p></li>
<li><p>nsgroup:delegation</p></li>
<li><p>nsgroup:forwardingmember</p></li>
<li><p>nsgroup:forwardstubserver</p></li>
<li><p>nsgroup:stubmember</p></li>
<li><p>parentalcontrol:avp</p></li>
<li><p>parentalcontrol:subscribersite</p></li>
<li><p>radius:authservice</p></li>
<li><p>range</p></li>
<li><p>rangetemplate</p></li>
<li><p>record:a</p></li>
<li><p>record:aaaa</p></li>
<li><p>record:alias</p></li>
<li><p>record:caa</p></li>
<li><p>record:cname</p></li>
<li><p>record:dhcid</p></li>
<li><p>record:dname</p></li>
<li><p>record:dnskey</p></li>
<li><p>record:ds</p></li>
<li><p>record:host</p></li>
<li><p>record:host_ipv4addr</p></li>
<li><p>record:host_ipv6addr</p></li>
<li><p>record:https</p></li>
<li><p>record:mx</p></li>
<li><p>record:naptr</p></li>
<li><p>record:ns</p></li>
<li><p>record:nsec</p></li>
<li><p>record:nsec3param</p></li>
<li><p>record:ptr</p></li>
<li><p>record:rpz:a</p></li>
<li><p>record:rpz:a:ipaddress</p></li>
<li><p>record:rpz:aaaa</p></li>
<li><p>record:rpz:aaaa:ipaddress</p></li>
<li><p>record:rpz:cname</p></li>
<li><p>record:rpz:cname:clientipaddress</p></li>
<li><p>record:rpz:cname:clientipaddressdn</p></li>
<li><p>record:rpz:cname:ipaddress</p></li>
<li><p>record:rpz:cname:ipaddressdn</p></li>
<li><p>record:rpz:https</p></li>
<li><p>record:rpz:mx</p></li>
<li><p>record:rpz:naptr</p></li>
<li><p>record:rpz:ptr</p></li>
<li><p>record:rpz:srv</p></li>
<li><p>record:rpz:svcb</p></li>
<li><p>record:rpz:txt</p></li>
<li><p>record:rrsig</p></li>
<li><p>record:srv</p></li>
<li><p>record:svcb</p></li>
<li><p>record:tlsa</p></li>
<li><p>record:txt</p></li>
<li><p>record:unknown</p></li>
<li><p>rir:organization</p></li>
<li><p>roaminghost</p></li>
<li><p>ruleset</p></li>
<li><p>saml:authservice</p></li>
<li><p>sharednetwork</p></li>
<li><p>sharedrecord:a</p></li>
<li><p>sharedrecord:aaaa</p></li>
<li><p>sharedrecord:cname</p></li>
<li><p>sharedrecord:mx</p></li>
<li><p>sharedrecord:srv</p></li>
<li><p>sharedrecord:txt</p></li>
<li><p>sharedrecordgroup</p></li>
<li><p>snmpuser</p></li>
<li><p>superhost</p></li>
<li><p>tacacsplus:authservice</p></li>
<li><p>tftpfiledir</p></li>
<li><p>threatinsight:insight_allowlist</p></li>
<li><p>threatinsight:moduleset</p></li>
<li><p>threatprotection:profile</p></li>
<li><p>upgradegroup</p></li>
<li><p>vdiscoverytask</p></li>
<li><p>view</p></li>
<li><p>vlan</p></li>
<li><p>vlanrange</p></li>
<li><p>vlanview</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>objtype is a search-only field.</p>
</section>
<section id="search-string">
<h3>search_string</h3>
<dl class="wapi attribute">
<dt id="search.search_string">
search_string</dt>
<dd></dd></dl>

<p>Pattern to search for. In most cases, using regular expression (~=)
will be the preferred method. Using equal match (=) matches only
complete, not partial, fields.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>search_string is a search-only field.</p>
</section>
</section>
<section id="search-only-fields-list">
<h2>Search-only Fields List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Search</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>address</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>duid</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>fqdn</p></td>
<td><p>String</p></td>
<td><p>: ~</p></td>
</tr>
<tr class="row-odd"><td><p>mac_address</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>objtype</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>search_string</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
</section>
</section>
