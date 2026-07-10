---
layout: "layouts/object.njk"
title: "bfdtemplate : BFD template object."
objectName: "bfdtemplate"
objectTitle: "BFD template object"
description: "The Bidirectional Forwarding Detection (BFD) template contains a configuration of advanced BFD settings such as authentication and timer intervals."
sourcePath: "current/10.113.21.71/wapidoc/objects/bfdtemplate.html"
permalink: "/reference/objects/bfdtemplate/index.html"
---

## Purpose

The Bidirectional Forwarding Detection (BFD) template contains a configuration of advanced BFD settings such as authentication and timer intervals.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/bfdtemplate` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/bfdtemplate` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-29-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-29-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-29-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-29-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-29-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-29-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-29-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-29-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-29-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-29-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/bfdtemplate?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-29-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-29-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/bfdtemplate"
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
<div id="tabs-29-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-29-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/bfdtemplate?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-29-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-29-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/bfdtemplate?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-30-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-30-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-30-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-30-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-30-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-30-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-30-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-30-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-30-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-30-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/bfdtemplate"
```

</div>
<div id="tabs-30-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-30-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/bfdtemplate",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-30-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-30-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/bfdtemplate"
```

</div>
<div id="tabs-30-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-30-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/bfdtemplate"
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
    "_ref": "bfdtemplate/<object-reference>",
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

<section id="bfdtemplate-bfd-template-object">

<p>The Bidirectional Forwarding Detection (BFD) template contains a
configuration of advanced BFD settings such as authentication
and timer intervals.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to bfdtemplate are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a BFD template object reference has
the following components:</p>
<blockquote><ul>
<li><p>Name of the BFD template</p></li>
</ul>
</blockquote>
<p>Example: bfdtemplate/ZG5zLmJpbmRfY25h:templatename</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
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
<p>The basic version of the object contains the field(s): <strong>name</strong>.</p>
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
</tbody>
</table>
<section id="authentication-key">
<h3>authentication_key</h3>
<dl class="wapi attribute">
<dt id="bfdtemplate.authentication_key">
authentication_key</dt>
<dd></dd></dl>

<p>The authentication key for BFD protocol message-digest authentication.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>authentication_key is not readable.</p>
</section>
<section id="authentication-key-id">
<h3>authentication_key_id</h3>
<dl class="wapi attribute">
<dt id="bfdtemplate.authentication_key_id">
authentication_key_id</dt>
<dd></dd></dl>

<p>The authentication key identifier for BFD protocol authentication.
Valid values are between 1 and 255.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="authentication-type">
<h3>authentication_type</h3>
<dl class="wapi attribute">
<dt id="bfdtemplate.authentication_type">
authentication_type</dt>
<dd></dd></dl>

<p>The authentication type for BFD protocol.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>MD5</p></li>
<li><p>METICULOUS-MD5</p></li>
<li><p>METICULOUS-SHA1</p></li>
<li><p>NONE</p></li>
<li><p>SHA1</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>NONE</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="detection-multiplier">
<h3>detection_multiplier</h3>
<dl class="wapi attribute">
<dt id="bfdtemplate.detection_multiplier">
detection_multiplier</dt>
<dd></dd></dl>

<p>The detection time multiplier value for BFD protocol.
The negotiated transmit interval, multiplied by this value,
provides the detection time for the receiving system in
asynchronous BFD mode.
Valid values are between 3 and 50.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>3</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="min-rx-interval">
<h3>min_rx_interval</h3>
<dl class="wapi attribute">
<dt id="bfdtemplate.min_rx_interval">
min_rx_interval</dt>
<dd></dd></dl>

<p>The minimum receive time (in seconds) for BFD protocol.
Valid values are between 50 and 9999.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>100</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="min-tx-interval">
<h3>min_tx_interval</h3>
<dl class="wapi attribute">
<dt id="bfdtemplate.min_tx_interval">
min_tx_interval</dt>
<dd></dd></dl>

<p>The minimum transmission time (in seconds) for BFD protocol.
Valid values are between 50 and 9999.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>100</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="bfdtemplate.name">
name</dt>
<dd></dd></dl>

<p>The name of the BFD template object.</p>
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
<tr class="row-even"><td><p>authentication_key</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>authentication_key_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>authentication_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>detection_multiplier</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>min_rx_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>min_tx_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
</section>
</section>
