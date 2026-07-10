---
layout: "layouts/object.njk"
title: "parentalcontrol:subscriberrecord : Parental control subscriber record object."
objectName: "parentalcontrol:subscriberrecord"
objectTitle: "Parental control subscriber record object"
description: "This object represents a set of parental control properties for subscriber record."
sourcePath: "current/10.113.21.71/wapidoc/objects/parentalcontrol.subscriberrecord.html"
permalink: "/reference/objects/parentalcontrol-subscriberrecord/index.html"
---

## Purpose

This object represents a set of parental control properties for subscriber record.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/parentalcontrol:subscriberrecord` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/parentalcontrol:subscriberrecord` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `ip_addr`
- `ipsd`
- `localid`
- `prefix`
- `site`
- `subscriber_id`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-274-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-274-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-274-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-274-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-274-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-274-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-274-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-274-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-274-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-274-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscriberrecord?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-274-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-274-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/parentalcontrol:subscriberrecord"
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
<div id="tabs-274-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-274-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscriberrecord?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-274-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-274-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/parentalcontrol:subscriberrecord?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-275-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-275-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-275-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-275-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-275-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-275-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-275-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-275-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-275-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-275-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "ip_addr": "<ip_addr>",   "ipsd": "<ipsd>",   "localid": "<localid>",   "prefix": "<prefix>",   "site": "<site>",   "subscriber_id": "<subscriber_id>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscriberrecord"
```

</div>
<div id="tabs-275-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-275-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "ip_addr": "<ip_addr>",
  "ipsd": "<ipsd>",
  "localid": "<localid>",
  "prefix": "<prefix>",
  "site": "<site>",
  "subscriber_id": "<subscriber_id>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/parentalcontrol:subscriberrecord",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-275-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-275-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "ip_addr": "<ip_addr>",   "ipsd": "<ipsd>",   "localid": "<localid>",   "prefix": "<prefix>",   "site": "<site>",   "subscriber_id": "<subscriber_id>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscriberrecord"
```

</div>
<div id="tabs-275-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-275-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "ip_addr": "<ip_addr>",
  "ipsd": "<ipsd>",
  "localid": "<localid>",
  "prefix": "<prefix>",
  "site": "<site>",
  "subscriber_id": "<subscriber_id>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/parentalcontrol:subscriberrecord"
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
    "_ref": "parentalcontrol:subscriberrecord/<object-reference>",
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

<section id="parentalcontrol-subscriberrecord-parental-control-subscriber-record-object">

<p>This object represents a set of parental control properties for
subscriber record.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to parentalcontrol:subscriberrecord are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>IP/Prefix/LocalId/IPSD</em> part of the subscriberrecord object
reference has the following components:</p>
<blockquote><ul>
<li><p>IP: IP Address of the subscriberrecord.</p></li>
<li><p>Prefix: Prefix length for IP Address of the subscriberrecord.</p></li>
<li><p>LocalId: Local Id of the subscriberrecord.</p></li>
<li><p>IPSD: IP Address Space Discriminator of the subscriberrecord.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><dl>
<dt>“parentalcontrol:subscriberrecord/</dt><dd><dl>
<dt>MTAuMTAuMTAuMTAkMzIkYTBiMGMwZDBlMGYwJEJMUg:10.10.10.10/32/</dt><dd><p>a0b0c0d0e0f0/BLR”</p>
</dd>
</dl>
</dd>
</dl>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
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
<p>The basic version of the object contains the field(s): <strong>accounting_session_id, ip_addr, ipsd, localid, prefix, site, subscriber_id</strong>.</p>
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
<tr class="row-even"><td><p>ip_addr</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>ipsd</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>localid</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>prefix</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>site</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>subscriber_id</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="accounting-session-id">
<h3>accounting_session_id</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.accounting_session_id">
accounting_session_id</dt>
<dd></dd></dl>

<p>accounting_session_id</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The accounting_session_id is part of the base object.</p>
</section>
<section id="alt-ip-addr">
<h3>alt_ip_addr</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.alt_ip_addr">
alt_ip_addr</dt>
<dd></dd></dl>

<p>alt_ip_addr</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ans0">
<h3>ans0</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.ans0">
ans0</dt>
<dd></dd></dl>

<p>ans0</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ans1">
<h3>ans1</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.ans1">
ans1</dt>
<dd></dd></dl>

<p>ans1</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ans2">
<h3>ans2</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.ans2">
ans2</dt>
<dd></dd></dl>

<p>ans2</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ans3">
<h3>ans3</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.ans3">
ans3</dt>
<dd></dd></dl>

<p>ans3</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ans4">
<h3>ans4</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.ans4">
ans4</dt>
<dd></dd></dl>

<p>ans4</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="black-list">
<h3>black_list</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.black_list">
black_list</dt>
<dd></dd></dl>

<p>black_list</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="bwflag">
<h3>bwflag</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.bwflag">
bwflag</dt>
<dd></dd></dl>

<p>bwflag</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="dynamic-category-policy">
<h3>dynamic_category_policy</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.dynamic_category_policy">
dynamic_category_policy</dt>
<dd></dd></dl>

<p>dynamic_category_policy</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="flags">
<h3>flags</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.flags">
flags</dt>
<dd></dd></dl>

<p>flags</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ip-addr">
<h3>ip_addr</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.ip_addr">
ip_addr</dt>
<dd></dd></dl>

<p>ip_addr</p>
<p><strong>Type</strong></p>
<p>String.</p>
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
<p>The ip_addr is part of the base object.</p>
</section>
<section id="ipsd">
<h3>ipsd</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.ipsd">
ipsd</dt>
<dd></dd></dl>

<p>ipsd</p>
<p><strong>Type</strong></p>
<p>String.</p>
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
<p>The ipsd is part of the base object.</p>
</section>
<section id="localid">
<h3>localid</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.localid">
localid</dt>
<dd></dd></dl>

<p>localid</p>
<p><strong>Type</strong></p>
<p>String.</p>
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
<p>The localid is part of the base object.</p>
</section>
<section id="nas-contextual">
<h3>nas_contextual</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.nas_contextual">
nas_contextual</dt>
<dd></dd></dl>

<p>nas_contextual</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="op-code">
<h3>op_code</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.op_code">
op_code</dt>
<dd></dd></dl>

<p>op_code</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="parental-control-policy">
<h3>parental_control_policy</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.parental_control_policy">
parental_control_policy</dt>
<dd></dd></dl>

<p>parental_control_policy</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="prefix">
<h3>prefix</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.prefix">
prefix</dt>
<dd></dd></dl>

<p>prefix</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The prefix is part of the base object.</p>
</section>
<section id="proxy-all">
<h3>proxy_all</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.proxy_all">
proxy_all</dt>
<dd></dd></dl>

<p>proxy_all</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="site">
<h3>site</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.site">
site</dt>
<dd></dd></dl>

<p>site</p>
<p><strong>Type</strong></p>
<p>String.</p>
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
<p>The site is part of the base object.</p>
</section>
<section id="subscriber-id">
<h3>subscriber_id</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.subscriber_id">
subscriber_id</dt>
<dd></dd></dl>

<p>subscriber_id</p>
<p><strong>Type</strong></p>
<p>String.</p>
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
<p>The subscriber_id is part of the base object.</p>
</section>
<section id="subscriber-secure-policy">
<h3>subscriber_secure_policy</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.subscriber_secure_policy">
subscriber_secure_policy</dt>
<dd></dd></dl>

<p>subscriber_secure_policy</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="unknown-category-policy">
<h3>unknown_category_policy</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.unknown_category_policy">
unknown_category_policy</dt>
<dd></dd></dl>

<p>unknown_category_policy</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="white-list">
<h3>white_list</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.white_list">
white_list</dt>
<dd></dd></dl>

<p>white_list</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="wpc-category-policy">
<h3>wpc_category_policy</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriberrecord.wpc_category_policy">
wpc_category_policy</dt>
<dd></dd></dl>

<p>wpc_category_policy</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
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
<tr class="row-even"><td><p>accounting_session_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>alt_ip_addr</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ans0</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ans1</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ans2</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ans3</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ans4</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>black_list</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>bwflag</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dynamic_category_policy</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>flags</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ip_addr</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>ipsd</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>localid</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>nas_contextual</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>op_code</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>parental_control_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>prefix</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>proxy_all</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>site</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>subscriber_id</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>subscriber_secure_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>unknown_category_policy</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>white_list</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>wpc_category_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
