---
layout: "layouts/object.njk"
title: "record:rpz:naptr : Response Policy Zone Substitute NAPTR Record Rule object."
objectName: "record:rpz:naptr"
objectTitle: "Response Policy Zone Substitute NAPTR Record Rule object"
description: "An RPZ Substitute (NAPTR Record) Rule object represents the substitution rule for DNS Naming Authority Pointer (NAPTR) records. This rule specifies a regular expression-based rewrite rule that, when applied to an existing string, produces a new domain name or URI."
sourcePath: "current/10.113.21.71/wapidoc/objects/record.rpz.naptr.html"
permalink: "/reference/objects/record-rpz-naptr/index.html"
---

## Purpose

An RPZ Substitute (NAPTR Record) Rule object represents the substitution rule for DNS Naming Authority Pointer (NAPTR) records. This rule specifies a regular expression-based rewrite rule that, when applied to an existing string, produces a new domain name or URI.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/record:rpz:naptr` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/record:rpz:naptr` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `order`
- `preference`
- `replacement`
- `rp_zone`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-343-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-343-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-343-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-343-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-343-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-343-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-343-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-343-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-343-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-343-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:rpz:naptr?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-343-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-343-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/record:rpz:naptr"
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
<div id="tabs-343-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-343-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:rpz:naptr?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-343-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-343-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/record:rpz:naptr?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-344-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-344-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-344-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-344-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-344-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-344-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-344-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-344-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-344-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-344-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "order": "<order>",   "preference": "<preference>",   "replacement": "<replacement>",   "rp_zone": "<rp_zone>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:rpz:naptr"
```

</div>
<div id="tabs-344-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-344-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>",
  "order": "<order>",
  "preference": "<preference>",
  "replacement": "<replacement>",
  "rp_zone": "<rp_zone>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/record:rpz:naptr",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-344-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-344-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "order": "<order>",   "preference": "<preference>",   "replacement": "<replacement>",   "rp_zone": "<rp_zone>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:rpz:naptr"
```

</div>
<div id="tabs-344-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-344-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>",
  "order": "<order>",
  "preference": "<preference>",
  "replacement": "<replacement>",
  "rp_zone": "<rp_zone>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/record:rpz:naptr"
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
    "_ref": "record:rpz:naptr/<object-reference>",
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

<section id="record-rpz-naptr-response-policy-zone-substitute-naptr-record-rule-object">

<p>An RPZ Substitute (NAPTR Record) Rule object represents the substitution rule
for DNS Naming Authority Pointer (NAPTR) records. This rule specifies a
regular expression-based rewrite rule that, when applied to an existing
string, produces a new domain name or URI.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to record:rpz:naptr are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Substitute (PTR Record) Rule object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the record</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: record:rpz:naptr/ZG5zLmhvc3RjkuMC4xLg:some.name.com/default</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Permissions</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>name, order, preference, regexp, replacement, services, view</strong>.</p>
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
<tr class="row-odd"><td><p>order</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>preference</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>replacement</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>rp_zone</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.comment">
comment</dt>
<dd></dd></dl>

<p>The comment for the record; maximum 256 characters.</p>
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
<dt id="record:rpz:naptr.disable">
disable</dt>
<dd></dd></dl>

<p>Determines if the record is disabled or not.
False means that the record is enabled.</p>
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
<dt id="record:rpz:naptr.extattrs">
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
<section id="flags">
<h3>flags</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.flags">
flags</dt>
<dd></dd></dl>

<p>The flags used to control the interpretation of the fields for a Substitute
(NAPTR Record) Rule object. Supported values for the flags field are
“U”, “S”, “P” and “A”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>An empty string</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
<section id="last-queried">
<h3>last_queried</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.last_queried">
last_queried</dt>
<dd></dd></dl>

<p>The time of the last DNS query in <a href="/reference/glossary/">Epoch seconds</a> format.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The last_queried cannot be updated.</p>
<p>last_queried cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.name">
name</dt>
<dd></dd></dl>

<p>The name for a record in <a href="/reference/glossary/">FQDN</a> format.
This value cannot be in unicode format.</p>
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
<section id="order">
<h3>order</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.order">
order</dt>
<dd></dd></dl>

<p>The order parameter of the Substitute (NAPTR Record) Rule records.
This parameter specifies the order in
which the NAPTR rules are applied when multiple rules are present.
Valid values are from 0 to 65535 (inclusive), in <a href="/reference/glossary/">32-bit unsigned integer</a> format.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The order is part of the base object.</p>
</section>
<section id="preference">
<h3>preference</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.preference">
preference</dt>
<dd></dd></dl>

<p>The preference of the Substitute (NAPTR Record) Rule record. The preference
field determines the order NAPTR records are processed when multiple records
with the same order parameter are present. Valid values are from 0 to 65535
(inclusive), in <a href="/reference/glossary/">32-bit unsigned integer</a> format.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The preference is part of the base object.</p>
</section>
<section id="regexp">
<h3>regexp</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.regexp">
regexp</dt>
<dd></dd></dl>

<p>The regular expression-based rewriting rule of the Substitute (NAPTR Record)
Rule record. This should be
a POSIX compliant regular expression, including the substitution rule and
flags. Refer to RFC 2915 for the field syntax details.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>An empty string</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The regexp is part of the base object.</p>
</section>
<section id="replacement">
<h3>replacement</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.replacement">
replacement</dt>
<dd></dd></dl>

<p>The replacement field of the Substitute (NAPTR Record) Rule object.
For nonterminal NAPTR records, this field specifies the next domain name
to look up. This value can be in unicode format.</p>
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
<p>The replacement is part of the base object.</p>
</section>
<section id="rp-zone">
<h3>rp_zone</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.rp_zone">
rp_zone</dt>
<dd></dd></dl>

<p>The name of a response policy zone in which the record resides.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="services">
<h3>services</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.services">
services</dt>
<dd></dd></dl>

<p>The services field of the Substitute (NAPTR Record) Rule object; maximum 128
characters. The services field contains protocol and service identifiers,
such as “http+E2U” or “SIPS+D2T”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>An empty string</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The services is part of the base object.</p>
</section>
<section id="ttl">
<h3>ttl</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.ttl">
ttl</dt>
<dd></dd></dl>

<p>The Time To Live (TTL) value for record. A <a href="/reference/glossary/">32-bit unsigned integer</a> that represents
the duration, in seconds, for which the record is valid (cached). Zero
indicates that the record should not be cached.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>ttl is associated with the field <a href="#legacy-link-#record-rpz-naptr-use-ttl">use_ttl</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-ttl">
<h3>use_ttl</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.use_ttl">
use_ttl</dt>
<dd></dd></dl>

<p>Use flag for: ttl</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="view">
<h3>view</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.view">
view</dt>
<dd></dd></dl>

<p>The name of the DNS View in which the record resides. Example: “external”.</p>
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
<section id="zone">
<h3>zone</h3>
<dl class="wapi attribute">
<dt id="record:rpz:naptr.zone">
zone</dt>
<dd></dd></dl>

<p>The name of the zone in which the record resides. Example: “zone.com”.
If a view is not specified when searching by zone, the default view is used.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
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
<tr class="row-odd"><td><p>flags</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>last_queried</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>order</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>preference</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>regexp</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>replacement</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>rp_zone</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>services</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ttl</p></td>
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
<tr class="row-odd"><td><p>zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
