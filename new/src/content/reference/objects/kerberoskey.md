---
layout: "layouts/object.njk"
title: "kerberoskey : Kerberos key object."
objectName: "kerberoskey"
objectTitle: "Kerberos key object"
description: "GSS-TSIG (Generic Security Service Algorithm for Secret Key Transaction) is used to authenticate DDNS updates. It is a modified form of TSIG authentication that uses Kerberos v5 authentication system."
sourcePath: "current/10.113.21.71/wapidoc/objects/kerberoskey.html"
permalink: "/reference/objects/kerberoskey/index.html"
---

## Purpose

GSS-TSIG (Generic Security Service Algorithm for Secret Key Transaction) is used to authenticate DDNS updates. It is a modified form of TSIG authentication that uses Kerberos v5 authentication system.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/kerberoskey` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/kerberoskey` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-203-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-203-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-203-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-203-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-203-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-203-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-203-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-203-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-203-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-203-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/kerberoskey?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-203-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-203-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/kerberoskey"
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
<div id="tabs-203-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-203-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/kerberoskey?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-203-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-203-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/kerberoskey?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "kerberoskey/<object-reference>",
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

<section id="kerberoskey-kerberos-key-object">

<p>GSS-TSIG (Generic Security Service Algorithm for Secret Key Transaction)
is used to authenticate DDNS updates. It is a modified form of TSIG
authentication that uses Kerberos v5 authentication system.</p>
<p>You can configure the appliance to accept GSS-TSIG signed DDNS updates
from a single client or multiple clients that belong to different AD
domains in which each domain have a unique GSS-TSIG key. You can also
configure the appliance to support one or multiple GSS-TSIG keys for each
of Grid members.</p>
<p>The Kerberos key object represents the GSS-TSIG key used to authenticate
clients for GSS-TSIG signed DDNS updates.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to kerberoskey are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the Kerberos key object reference has
following components:</p>
<blockquote><ul>
<li><p>The principal of the Kerberos key object</p></li>
<li><p>The KVNO of the Kerberos key object</p></li>
<li><p>The encryption type of the Kerberos key object</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>kerberoskey/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:
PRINCIPAL1/1/DES-CBC-CRC</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Modify (update)</p></li>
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
<p>The basic version of the object contains the field(s): <strong>domain, enctype, in_use, principal, version</strong>.</p>
<section id="domain">
<h3>domain</h3>
<dl class="wapi attribute">
<dt id="kerberoskey.domain">
domain</dt>
<dd></dd></dl>

<p>The Kerberos domain name.</p>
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
<p>The domain is part of the base object.</p>
<p>The domain cannot be updated.</p>
<p>domain cannot be written.</p>
</section>
<section id="enctype">
<h3>enctype</h3>
<dl class="wapi attribute">
<dt id="kerberoskey.enctype">
enctype</dt>
<dd></dd></dl>

<p>The Kerberos key encryption type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AES128-CTS-HMAC-SHA1-96</p></li>
<li><p>AES256-CTS-HMAC-SHA1-96</p></li>
<li><p>ARCFOUR-HMAC-MD5</p></li>
<li><p>DES-CBC-CRC</p></li>
<li><p>DES-CBC-MD5</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The enctype is part of the base object.</p>
<p>The enctype cannot be updated.</p>
<p>enctype cannot be written.</p>
</section>
<section id="in-use">
<h3>in_use</h3>
<dl class="wapi attribute">
<dt id="kerberoskey.in_use">
in_use</dt>
<dd></dd></dl>

<p>Determines whether the Kerberos key is assigned to the Grid or Grid
member.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The in_use is part of the base object.</p>
<p>The in_use cannot be updated.</p>
<p>in_use cannot be written.</p>
</section>
<section id="members">
<h3>members</h3>
<dl class="wapi attribute">
<dt id="kerberoskey.members">
members</dt>
<dd></dd></dl>

<p>The list of hostnames and services of Grid members where the key is
assigned or Grid/DHCP4 or Grid/DHCP6 or Grid/DNS.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The members cannot be updated.</p>
<p>members cannot be written.</p>
</section>
<section id="principal">
<h3>principal</h3>
<dl class="wapi attribute">
<dt id="kerberoskey.principal">
principal</dt>
<dd></dd></dl>

<p>The principal of the Kerberos key object.</p>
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
<p>The principal is part of the base object.</p>
<p>The principal cannot be updated.</p>
<p>principal cannot be written.</p>
</section>
<section id="upload-timestamp">
<h3>upload_timestamp</h3>
<dl class="wapi attribute">
<dt id="kerberoskey.upload_timestamp">
upload_timestamp</dt>
<dd></dd></dl>

<p>The timestamp of the Kerberos key upload operation.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The upload_timestamp cannot be updated.</p>
<p>upload_timestamp cannot be written.</p>
</section>
<section id="version">
<h3>version</h3>
<dl class="wapi attribute">
<dt id="kerberoskey.version">
version</dt>
<dd></dd></dl>

<p>The Kerberos key version number (KVNO).</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The version is part of the base object.</p>
<p>The version cannot be updated.</p>
<p>version cannot be written.</p>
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
<tr class="row-even"><td><p>domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>enctype</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>in_use</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>members</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>principal</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>upload_timestamp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>version</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
</tbody>
</table>
</section>
</section>
