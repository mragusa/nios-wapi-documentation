---
layout: "layouts/object.njk"
title: "msserver:adsites:site : Active Directory Site object."
objectName: "msserver:adsites:site"
objectTitle: "Active Directory Site object"
description: "This object provides information about the Active Directory Site."
sourcePath: "current/10.113.21.71/wapidoc/objects/msserver.adsites.site.html"
permalink: "/reference/objects/msserver-adsites-site/index.html"
---

## Purpose

This object provides information about the Active Directory Site.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/msserver:adsites:site` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/msserver:adsites:site` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `domain`
- `name`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-225-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-225-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-225-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-225-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-225-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-225-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-225-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-225-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-225-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-225-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:adsites:site?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-225-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-225-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/msserver:adsites:site"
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
<div id="tabs-225-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-225-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:adsites:site?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-225-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-225-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/msserver:adsites:site?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-226-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-226-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-226-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-226-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-226-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-226-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-226-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-226-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-226-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-226-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "domain": "<domain>",   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:adsites:site"
```

</div>
<div id="tabs-226-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-226-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "domain": "<domain>",
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/msserver:adsites:site",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-226-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-226-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "domain": "<domain>",   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/msserver:adsites:site"
```

</div>
<div id="tabs-226-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-226-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "domain": "<domain>",
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/msserver:adsites:site"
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
    "_ref": "msserver:adsites:site/<object-reference>",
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

<section id="msserver-adsites-site-active-directory-site-object">

<p>This object provides information about the Active Directory Site.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to msserver:adsites:site are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of an Active Directory Site properties object reference
has the following components:</p>
<blockquote><ul>
<li><p>Name of the Active Directory Site properties object</p></li>
<li><p>Name of the Active Directory Domain to which the Site belongs</p></li>
</ul>
</blockquote>
<p>Example: msserver:adsites:site/ZG5zLmJpbmRfY25h:somesite/somedomain</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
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
<p>The basic version of the object contains the field(s): <strong>domain, name</strong>.</p>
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
<tr class="row-even"><td><p>domain</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="domain">
<h3>domain</h3>
<dl class="wapi attribute">
<dt id="msserver:adsites:site.domain">
domain</dt>
<dd></dd></dl>

<p>The reference to the Active Directory Domain to which
the site belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The domain is part of the base object.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="msserver:adsites:site.name">
name</dt>
<dd></dd></dl>

<p>The name of the site properties object for the Active Directory
Sites.</p>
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
<section id="networks">
<h3>networks</h3>
<dl class="wapi attribute">
<dt id="msserver:adsites:site.networks">
networks</dt>
<dd></dd></dl>

<p>The list of networks to which the device interfaces belong.</p>
<p><strong>Type</strong></p>
<p>An array of the following objects: <a href="#legacy-link-">network</a>, <a href="#legacy-link-">networkcontainer</a>, <a href="#legacy-link-">ipv6network</a>, <a href="#legacy-link-">ipv6networkcontainer</a>.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="move-subnets">
<h3>move_subnets</h3>
<p>This function is used to move subnets to the site for the
Active Directory Sites.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>networks</strong> ( An array of the following objects: <a href="#legacy-link-">network</a>, <a href="#legacy-link-">networkcontainer</a>, <a href="#legacy-link-">ipv6network</a>, <a href="#legacy-link-">ipv6networkcontainer</a>. ). This parameter is mandatory.
The list of networks associated to this site.</p>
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
<tr class="row-even"><td><p>domain</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>networks</p></td>
<td><p>obj</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
