---
layout: "layouts/object.njk"
title: "allrpzrecords : DNS All RPZ Records object."
objectName: "allrpzrecords"
objectTitle: "DNS All RPZ Records object"
description: "A synthetic object used to return record object types that belong to a Response Policy Zone."
sourcePath: "current/10.113.21.71/wapidoc/objects/allrpzrecords.html"
permalink: "/reference/objects/allrpzrecords/index.html"
---

## Purpose

A synthetic object used to return record object types that belong to a Response Policy Zone.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/allrpzrecords` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/allrpzrecords` | Not supported for this object. |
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
<button id="tabs-17-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-17-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-17-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-17-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-17-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-17-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-17-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-17-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-17-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-17-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/allrpzrecords?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-17-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-17-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/allrpzrecords"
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
<div id="tabs-17-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-17-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/allrpzrecords?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-17-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-17-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/allrpzrecords?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "allrpzrecords/<object-reference>",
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

<section id="allrpzrecords-dns-all-rpz-records-object">

<p>A synthetic object used to return record object types that belong to a
Response Policy Zone.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to allrpzrecords are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the allrpzrecords object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the record associated with the allrpzrecords object.</p></li>
</ul>
</blockquote>
<p>Example: allrpzrecords/ZG5zLm5ldHdvcmtfdmlldyQxMTk/default:</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
<li><p>Read by object reference</p></li>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>comment, name, type, view, zone</strong>.</p>
<section id="alert-type">
<h3>alert_type</h3>
<dl class="wapi attribute">
<dt id="allrpzrecords.alert_type">
alert_type</dt>
<dd></dd></dl>

<p>The alert type of the record associated with the allrpzrecords object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DOMAIN_MATCH</p></li>
<li><p>INFECTION_MATCH</p></li>
<li><p>MALWARE_CALLBACK</p></li>
<li><p>MALWARE_OBJECT</p></li>
<li><p>WEB_INFECTION</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The alert_type cannot be updated.</p>
<p>alert_type cannot be written.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="allrpzrecords.comment">
comment</dt>
<dd></dd></dl>

<p>The descriptive comment of the record associated with the allrpzrecords
object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The comment is part of the base object.</p>
<p>The comment cannot be updated.</p>
<p>comment cannot be written.</p>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="allrpzrecords.disable">
disable</dt>
<dd></dd></dl>

<p>The disable flag of the record associated with the allrpzrecords object
(if present).</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The disable cannot be updated.</p>
<p>disable cannot be written.</p>
</section>
<section id="expiration-time">
<h3>expiration_time</h3>
<dl class="wapi attribute">
<dt id="allrpzrecords.expiration_time">
expiration_time</dt>
<dd></dd></dl>

<p>The expiration time of the record associated with the allrpzrecords
object.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The expiration_time cannot be updated.</p>
<p>expiration_time cannot be written.</p>
</section>
<section id="last-updated">
<h3>last_updated</h3>
<dl class="wapi attribute">
<dt id="allrpzrecords.last_updated">
last_updated</dt>
<dd></dd></dl>

<p>The time when the record associated with the allrpzrecords object
was last updated.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_updated cannot be updated.</p>
<p>last_updated cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="allrpzrecords.name">
name</dt>
<dd></dd></dl>

<p>The name of the record associated with the allrpzrecords object.
Note that this value might be different than the value of the name
field for the associated record.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p>
</section>
<section id="record">
<h3>record</h3>
<dl class="wapi attribute">
<dt id="allrpzrecords.record">
record</dt>
<dd></dd></dl>

<p>The record object associated with the allrpzrecords object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The record cannot be updated.</p>
<p>record cannot be written.</p>
</section>
<section id="rpz-rule">
<h3>rpz_rule</h3>
<dl class="wapi attribute">
<dt id="allrpzrecords.rpz_rule">
rpz_rule</dt>
<dd></dd></dl>

<p>The RPZ rule type of the record associated with the allrpzrecrods
object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>BlockNoDataClientIpaddr</p></li>
<li><p>BlockNoDataDomain</p></li>
<li><p>BlockNoDataIpaddr</p></li>
<li><p>BlockNxdomainClientIpaddr</p></li>
<li><p>BlockNxdomainDomain</p></li>
<li><p>BlockNxdomainIpaddr</p></li>
<li><p>PassthruClientIpaddr</p></li>
<li><p>PassthruDomain</p></li>
<li><p>PassthruIpaddr</p></li>
<li><p>SubstituteAAAARecord</p></li>
<li><p>SubstituteARecord</p></li>
<li><p>SubstituteCName</p></li>
<li><p>SubstituteClientIPAddressCname</p></li>
<li><p>SubstituteHTTPSRecord</p></li>
<li><p>SubstituteIPAddressCname</p></li>
<li><p>SubstituteIPv4AddressRecord</p></li>
<li><p>SubstituteIPv6AddressRecord</p></li>
<li><p>SubstituteMXRecord</p></li>
<li><p>SubstituteNAPTRRecord</p></li>
<li><p>SubstitutePTRRecord</p></li>
<li><p>SubstituteSRVRecord</p></li>
<li><p>SubstituteSVCBRecord</p></li>
<li><p>SubstituteTXTRecord</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The rpz_rule cannot be updated.</p>
<p>rpz_rule cannot be written.</p>
</section>
<section id="ttl">
<h3>ttl</h3>
<dl class="wapi attribute">
<dt id="allrpzrecords.ttl">
ttl</dt>
<dd></dd></dl>

<p>The TTL value of the record associated with the allrpzrecords object
(if present).</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ttl cannot be updated.</p>
<p>ttl cannot be written.</p>
</section>
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="allrpzrecords.type">
type</dt>
<dd></dd></dl>

<p>The type of record associated with the allrpzrecords object.
This is a descriptive string that identifies the record to which
this allrpzrecords object refers.
(Examples: ‘record:rpz:a’, ‘record:rpz:mx’, etc.)</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>record:rpz:a</p></li>
<li><p>record:rpz:a:ipaddress</p></li>
<li><p>record:rpz:aaaa</p></li>
<li><p>record:rpz:aaaa:ipaddress</p></li>
<li><p>record:rpz:cname</p></li>
<li><p>record:rpz:cname:clientipaddress</p></li>
<li><p>record:rpz:cname:ipaddress</p></li>
<li><p>record:rpz:cname:ipaddressdn</p></li>
<li><p>record:rpz:https</p></li>
<li><p>record:rpz:mx</p></li>
<li><p>record:rpz:naptr</p></li>
<li><p>record:rpz:ptr</p></li>
<li><p>record:rpz:srv</p></li>
<li><p>record:rpz:svcb</p></li>
<li><p>record:rpz:txt</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The type is part of the base object.</p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p>
</section>
<section id="view">
<h3>view</h3>
<dl class="wapi attribute">
<dt id="allrpzrecords.view">
view</dt>
<dd></dd></dl>

<p>The DNS view name of the record associated with the allrpzrecords
object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The view is part of the base object.</p>
<p>The view cannot be updated.</p>
<p>view cannot be written.</p>
</section>
<section id="zone">
<h3>zone</h3>
<dl class="wapi attribute">
<dt id="allrpzrecords.zone">
zone</dt>
<dd></dd></dl>

<p>The Response Policy Zone name of the record associated with the
allrpzrecords object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The zone is part of the base object.</p>
<p>The zone cannot be updated.</p>
<p>zone cannot be written.</p>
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
<tr class="row-even"><td><p>alert_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>expiration_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_updated</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>record</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_rule</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
