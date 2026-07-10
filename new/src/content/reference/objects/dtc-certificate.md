---
layout: "layouts/object.njk"
title: "dtc:certificate : DTC Certificate object."
objectName: "dtc:certificate"
objectTitle: "DTC Certificate object"
description: "These are DTC health monitor certificates."
sourcePath: "current/10.113.21.71/wapidoc/objects/dtc.certificate.html"
permalink: "/reference/objects/dtc-certificate/index.html"
---

## Purpose

These are DTC health monitor certificates.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/dtc:certificate` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/dtc:certificate` | Not supported for this object. |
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
<button id="tabs-76-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-76-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-76-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-76-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-76-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-76-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-76-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-76-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-76-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-76-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:certificate?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-76-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-76-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dtc:certificate"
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
<div id="tabs-76-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-76-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:certificate?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-76-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-76-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dtc:certificate?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "dtc:certificate/<object-reference>",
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

<section id="dtc-certificate-dtc-certificate-object">

<p>These are DTC health monitor certificates.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to dtc:certificate are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the DTC Certificate object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of DTC Certificate</p></li>
</ul>
</blockquote>
<p>Example: dtc:certificate/ZG5zLm5ldHdvcmtfdmlldyQxMTk:DTCcert1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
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
<section id="certificate">
<h3>certificate</h3>
<dl class="wapi attribute">
<dt id="dtc:certificate.certificate">
certificate</dt>
<dd></dd></dl>

<p>Reference to underlying X509Certificate.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The certificate cannot be updated.</p>
<p>certificate cannot be written.</p>
</section>
<section id="in-use">
<h3>in_use</h3>
<dl class="wapi attribute">
<dt id="dtc:certificate.in_use">
in_use</dt>
<dd></dd></dl>

<p>Determines whether the certificate is in use or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The in_use cannot be updated.</p>
<p>in_use cannot be written.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="certificate-issuer">
<h3>certificate.issuer</h3>
<dl class="wapi attribute">
<dt id="dtc:certificate.certificate.issuer">
certificate.issuer</dt>
<dd></dd></dl>

<p>The issuer of the certificate to search for.</p>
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
<p>certificate.issuer is a search-only field.</p>
</section>
<section id="certificate-serial">
<h3>certificate.serial</h3>
<dl class="wapi attribute">
<dt id="dtc:certificate.certificate.serial">
certificate.serial</dt>
<dd></dd></dl>

<p>The serial number of the certificate to search for.</p>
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
<p>certificate.serial is a search-only field.</p>
</section>
<section id="certificate-subject">
<h3>certificate.subject</h3>
<dl class="wapi attribute">
<dt id="dtc:certificate.certificate.subject">
certificate.subject</dt>
<dd></dd></dl>

<p>The Distinguished Name of the certificate to search for.</p>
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
<p>certificate.subject is a search-only field.</p>
</section>
<section id="certificate-valid-not-after">
<h3>certificate.valid_not_after</h3>
<dl class="wapi attribute">
<dt id="dtc:certificate.certificate.valid_not_after">
certificate.valid_not_after</dt>
<dd></dd></dl>

<p>The expiry date of the certificate to search for.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>certificate.valid_not_after is a search-only field.</p>
</section>
<section id="certificate-valid-not-before">
<h3>certificate.valid_not_before</h3>
<dl class="wapi attribute">
<dt id="dtc:certificate.certificate.valid_not_before">
certificate.valid_not_before</dt>
<dd></dd></dl>

<p>The validity start date of the certificate to search for.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>certificate.valid_not_before is a search-only field.</p>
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
<tr class="row-even"><td><p>certificate</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>in_use</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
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
<tr class="row-even"><td><p>certificate.issuer</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>certificate.serial</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>certificate.subject</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>certificate.valid_not_after</p></td>
<td><p>Timestamp</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>certificate.valid_not_before</p></td>
<td><p>Timestamp</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
</tbody>
</table>
</section>
</section>
