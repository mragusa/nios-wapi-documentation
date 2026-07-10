---
layout: "layouts/object.njk"
title: "msserver:dns : Microsoft Server DNS properties object."
objectName: "msserver:dns"
objectTitle: "Microsoft Server DNS properties object"
description: "This object represents a subset of the Microsoft Server DNS properties."
sourcePath: "current/10.113.21.71/wapidoc/objects/msserver.dns.html"
permalink: "/reference/objects/msserver-dns/index.html"
---

## Purpose

This object represents a subset of the Microsoft Server DNS properties.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/msserver:dns` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/msserver:dns` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-229-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-229-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-229-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-229-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-229-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-229-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-229-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-229-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-229-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-229-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:dns?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-229-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-229-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/msserver:dns"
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
<div id="tabs-229-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-229-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:dns?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-229-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-229-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/msserver:dns?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-230-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-230-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-230-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-230-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-230-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-230-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-230-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-230-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-230-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-230-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{}' \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:dns"
```

</div>
<div id="tabs-230-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-230-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/msserver:dns",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-230-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-230-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{}'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:dns"
```

</div>
<div id="tabs-230-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-230-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/msserver:dns"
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
    "_ref": "msserver:dns/<object-reference>",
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

<section id="msserver-dns-microsoft-server-dns-properties-object">

<p>This object represents a subset of the Microsoft Server DNS properties.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to msserver:dns are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a Microsoft Server DNS properties object reference has the
following components:</p>
<blockquote><ul>
<li><p>The address of the Microsoft Server to which the DNS properties apply.</p></li>
</ul>
</blockquote>
<p>Example: msserver:dns/ZG5zLm5ldHdvcmtfdmlldyQxMTk:1.0.0.1</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>address</strong>.</p>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="msserver:dns.address">
address</dt>
<dd></dd></dl>

<p>The address or FQDN of the DNS Microsoft Server.</p>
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
<p>The address is part of the base object.</p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p>
</section>
<section id="enable-dns-reports-sync">
<h3>enable_dns_reports_sync</h3>
<dl class="wapi attribute">
<dt id="msserver:dns.enable_dns_reports_sync">
enable_dns_reports_sync</dt>
<dd></dd></dl>

<p>Determines if synchronization of DNS reporting data from the
Microsoft server is enabled or not.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>enable_dns_reports_sync is associated with the field <a href="#legacy-link-#msserver-dns-use-enable-dns-reports-sync">use_enable_dns_reports_sync</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="login-name">
<h3>login_name</h3>
<dl class="wapi attribute">
<dt id="msserver:dns.login_name">
login_name</dt>
<dd></dd></dl>

<p>The login name of the DNS Microsoft Server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>login_name is associated with the field <a href="#legacy-link-#msserver-dns-use-login">use_login</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="login-password">
<h3>login_password</h3>
<dl class="wapi attribute">
<dt id="msserver:dns.login_password">
login_password</dt>
<dd></dd></dl>

<p>The login password of the DNS Microsoft Server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>login_password is associated with the field <a href="#legacy-link-#msserver-dns-use-login">use_login</a> (see <a href="/reference/glossary/">use flag</a>).</p>
<p>login_password is not readable.</p>
</section>
<section id="synchronization-interval">
<h3>synchronization_interval</h3>
<dl class="wapi attribute">
<dt id="msserver:dns.synchronization_interval">
synchronization_interval</dt>
<dd></dd></dl>

<p>The minimum number of minutes between two synchronizations.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>2</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>synchronization_interval is associated with the field <a href="#legacy-link-#msserver-dns-use-synchronization-interval">use_synchronization_interval</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="use-enable-dns-reports-sync">
<h3>use_enable_dns_reports_sync</h3>
<dl class="wapi attribute">
<dt id="msserver:dns.use_enable_dns_reports_sync">
use_enable_dns_reports_sync</dt>
<dd></dd></dl>

<p>Use flag for: enable_dns_reports_sync</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-login">
<h3>use_login</h3>
<dl class="wapi attribute">
<dt id="msserver:dns.use_login">
use_login</dt>
<dd></dd></dl>

<p>Use flag for: login_name
, login_password</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-synchronization-interval">
<h3>use_synchronization_interval</h3>
<dl class="wapi attribute">
<dt id="msserver:dns.use_synchronization_interval">
use_synchronization_interval</dt>
<dd></dd></dl>

<p>Use flag for: synchronization_interval</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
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
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dns_reports_sync</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>login_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>login_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>synchronization_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_dns_reports_sync</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_login</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_synchronization_interval</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
