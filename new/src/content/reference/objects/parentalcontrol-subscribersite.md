---
layout: "layouts/object.njk"
title: "parentalcontrol:subscribersite : Subscriber site parental control properties object."
objectName: "parentalcontrol:subscribersite"
objectTitle: "Subscriber site parental control properties object"
description: "This object represents a set of parental control properties for subscriber site."
sourcePath: "current/10.113.21.71/wapidoc/objects/parentalcontrol.subscribersite.html"
permalink: "/reference/objects/parentalcontrol-subscribersite/index.html"
---

## Purpose

This object represents a set of parental control properties for subscriber site.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/parentalcontrol:subscribersite` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/parentalcontrol:subscribersite` | Create an object when required fields are supplied. |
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
<button id="tabs-276-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-276-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-276-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-276-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-276-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-276-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-276-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-276-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-276-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-276-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscribersite?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-276-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-276-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/parentalcontrol:subscribersite"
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
<div id="tabs-276-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-276-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscribersite?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-276-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-276-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/parentalcontrol:subscribersite?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-277-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-277-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-277-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-277-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-277-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-277-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-277-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-277-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-277-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-277-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscribersite"
```

</div>
<div id="tabs-277-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-277-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/parentalcontrol:subscribersite",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-277-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-277-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscribersite"
```

</div>
<div id="tabs-277-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-277-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/parentalcontrol:subscribersite"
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
    "_ref": "parentalcontrol:subscribersite/<object-reference>",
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

<section id="parentalcontrol-subscribersite-subscriber-site-parental-control-properties-object">

<p>This object represents a set of parental control properties for
subscriber site.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to parentalcontrol:subscribersite are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the parentalcontrol:subscribersite object reference
has the following components:</p>
<blockquote><ul>
<li><p>The name of the site.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>parentalcontrol:subscribersite/ZG5zLm5ldHdvcmtfdmlldyQxMTk:wintermute</p>
</dd>
</dl>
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
<p>The basic version of the object contains the field(s): <strong>block_size, dca_sub_bw_list, dca_sub_query_count, enable_gcp_precedence_over_allowed_list, enable_global_allow_list_rpz, enable_global_content_policy, enable_rpz_filtering_bypass, first_port, global_allow_list_rpz, name, stop_anycast, strict_nat</strong>.</p>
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
<section id="abss">
<h3>abss</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.abss">
abss</dt>
<dd></dd></dl>

<p>The list of ABS for the site.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Parental control additional blocking server(ABS)</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="api-members">
<h3>api_members</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.api_members">
api_members</dt>
<dd></dd></dl>

<p>The list of API members for the site.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Site member parental control settings</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="api-port">
<h3>api_port</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.api_port">
api_port</dt>
<dd></dd></dl>

<p>The port number for gRPC API server.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The api_port cannot be updated.</p>
<p>api_port cannot be written.</p>
</section>
<section id="block-size">
<h3>block_size</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.block_size">
block_size</dt>
<dd></dd></dl>

<p>The size of the Deterministic NAT block-size.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The block_size is part of the base object.</p>
</section>
<section id="blocking-ipv4-vip1">
<h3>blocking_ipv4_vip1</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.blocking_ipv4_vip1">
blocking_ipv4_vip1</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> of the blocking server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="blocking-ipv4-vip2">
<h3>blocking_ipv4_vip2</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.blocking_ipv4_vip2">
blocking_ipv4_vip2</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> of the blocking server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="blocking-ipv6-vip1">
<h3>blocking_ipv6_vip1</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.blocking_ipv6_vip1">
blocking_ipv6_vip1</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv6 Address</a> of the blocking server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="blocking-ipv6-vip2">
<h3>blocking_ipv6_vip2</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.blocking_ipv6_vip2">
blocking_ipv6_vip2</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv6 Address</a> of the blocking server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.comment">
comment</dt>
<dd></dd></dl>

<p>The human readable comment for the site.</p>
<p><strong>Type</strong></p>
<p>String.</p>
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
<section id="dca-sub-bw-list">
<h3>dca_sub_bw_list</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.dca_sub_bw_list">
dca_sub_bw_list</dt>
<dd></dd></dl>

<p>Enable/disable the DCA subscriber B/W list support.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dca_sub_bw_list is part of the base object.</p>
</section>
<section id="dca-sub-query-count">
<h3>dca_sub_query_count</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.dca_sub_query_count">
dca_sub_query_count</dt>
<dd></dd></dl>

<p>Enable/disable the DCA subscriber query count.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The dca_sub_query_count is part of the base object.</p>
</section>
<section id="enable-gcp-precedence-over-allowed-list">
<h3>enable_gcp_precedence_over_allowed_list</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.enable_gcp_precedence_over_allowed_list">
enable_gcp_precedence_over_allowed_list</dt>
<dd></dd></dl>

<p>Enable/disable global content filter policy over allowed list.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The enable_gcp_precedence_over_allowed_list is part of the base object.</p>
</section>
<section id="enable-global-allow-list-rpz">
<h3>enable_global_allow_list_rpz</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.enable_global_allow_list_rpz">
enable_global_allow_list_rpz</dt>
<dd></dd></dl>

<p>Enable/disable global allow list RPZ setting.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The enable_global_allow_list_rpz is part of the base object.</p>
</section>
<section id="enable-global-content-policy">
<h3>enable_global_content_policy</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.enable_global_content_policy">
enable_global_content_policy</dt>
<dd></dd></dl>

<p>Enable/disable global content policy setting.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The enable_global_content_policy is part of the base object.</p>
</section>
<section id="enable-rpz-filtering-bypass">
<h3>enable_rpz_filtering_bypass</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.enable_rpz_filtering_bypass">
enable_rpz_filtering_bypass</dt>
<dd></dd></dl>

<p>Enable/disable Subscriber Secure Policy Bypass for Allowed list.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The enable_rpz_filtering_bypass is part of the base object.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.extattrs">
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
<section id="first-port">
<h3>first_port</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.first_port">
first_port</dt>
<dd></dd></dl>

<p>The start of the first Deterministic block.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1024</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The first_port is part of the base object.</p>
</section>
<section id="global-allow-list-rpz">
<h3>global_allow_list_rpz</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.global_allow_list_rpz">
global_allow_list_rpz</dt>
<dd></dd></dl>

<p>Global allow list RPZ index. Valid values are between 0 and 63.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The global_allow_list_rpz is part of the base object.</p>
</section>
<section id="global-content-policy-bit-numbers">
<h3>global_content_policy_bit_numbers</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.global_content_policy_bit_numbers">
global_content_policy_bit_numbers</dt>
<dd></dd></dl>

<p>Global content filter policy bit numbers in range of 0 to 127.</p>
<p><strong>Type</strong></p>
<p>String.</p>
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
<section id="maximum-subscribers">
<h3>maximum_subscribers</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.maximum_subscribers">
maximum_subscribers</dt>
<dd></dd></dl>

<p>The max number of subscribers for the site.
It is used to configure the cache size.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1000000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="members">
<h3>members</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.members">
members</dt>
<dd></dd></dl>

<p>The list of members for the site.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Site member parental control settings</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="msps">
<h3>msps</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.msps">
msps</dt>
<dd></dd></dl>

<p>The list of MSP for the site.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Parental control managed service provider (MSP) service</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.name">
name</dt>
<dd></dd></dl>

<p>The name of the site.</p>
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
<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
</section>
<section id="nas-gateways">
<h3>nas_gateways</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.nas_gateways">
nas_gateways</dt>
<dd></dd></dl>

<p>The list of accounting log servers.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">NAS gateway mobile security settings</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="nas-port">
<h3>nas_port</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.nas_port">
nas_port</dt>
<dd></dd></dl>

<p>The port number to reach the collector.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1813</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="proxy-rpz-passthru">
<h3>proxy_rpz_passthru</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.proxy_rpz_passthru">
proxy_rpz_passthru</dt>
<dd></dd></dl>

<p>Enforce the global proxy list.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="spms">
<h3>spms</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.spms">
spms</dt>
<dd></dd></dl>

<p>The list of SPM for the site.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Parental control policy management service (SPM)</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="stop-anycast">
<h3>stop_anycast</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.stop_anycast">
stop_anycast</dt>
<dd></dd></dl>

<p>Stop the anycast service when the subscriber service is in the interim state.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The stop_anycast is part of the base object.</p>
</section>
<section id="strict-nat">
<h3>strict_nat</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.strict_nat">
strict_nat</dt>
<dd></dd></dl>

<p>Restrict subscriber cache entries to NATed clients.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The strict_nat is part of the base object.</p>
</section>
<section id="subscriber-collection-type">
<h3>subscriber_collection_type</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscribersite.subscriber_collection_type">
subscriber_collection_type</dt>
<dd></dd></dl>

<p>Subscriber collection type either RADIUS or API.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>API</p></li>
<li><p>RADIUS</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>RADIUS</em>.</p>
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
<tr class="row-even"><td><p>abss</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>api_members</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>api_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>block_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>blocking_ipv4_vip1</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>blocking_ipv4_vip2</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>blocking_ipv6_vip1</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>blocking_ipv6_vip2</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>dca_sub_bw_list</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dca_sub_query_count</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_gcp_precedence_over_allowed_list</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_global_allow_list_rpz</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_global_content_policy</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_rpz_filtering_bypass</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>first_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>global_allow_list_rpz</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>global_content_policy_bit_numbers</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>maximum_subscribers</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>members</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>msps</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-odd"><td><p>nas_gateways</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nas_port</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>proxy_rpz_passthru</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>spms</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>stop_anycast</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>strict_nat</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>subscriber_collection_type</p></td>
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
