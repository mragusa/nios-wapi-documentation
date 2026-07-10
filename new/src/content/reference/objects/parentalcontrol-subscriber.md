---
layout: "layouts/object.njk"
title: "parentalcontrol:subscriber : The parental control subscriber object."
objectName: "parentalcontrol:subscriber"
objectTitle: "The parental control subscriber object"
description: "The parental control subscriber properties contains user defined RADIUS subscriber information which will be used by DNS/RPZ for reporting and logging violations."
sourcePath: "current/10.113.21.71/wapidoc/objects/parentalcontrol.subscriber.html"
permalink: "/reference/objects/parentalcontrol-subscriber/index.html"
---

## Purpose

The parental control subscriber properties contains user defined RADIUS subscriber information which will be used by DNS/RPZ for reporting and logging violations.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/parentalcontrol:subscriber` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/parentalcontrol:subscriber` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-273-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-273-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-273-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-273-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-273-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-273-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-273-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-273-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-273-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-273-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscriber?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-273-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-273-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/parentalcontrol:subscriber"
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
<div id="tabs-273-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-273-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:subscriber?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-273-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-273-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/parentalcontrol:subscriber?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "parentalcontrol:subscriber/<object-reference>",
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

<section id="parentalcontrol-subscriber-the-parental-control-subscriber-object">

<p>The parental control subscriber properties contains user defined RADIUS
subscriber information which will be used by DNS/RPZ for reporting
and logging violations.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to parentalcontrol:subscriber are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the parentalcontrol:subscriber object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of AVP used as a subscriber.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>parentalcontrol:subscriber/
b25lLmltY19zdWJzY3JpYmVyX3NlY3VyZV9wcm9wZXJ0aWVzJDA:IMSI</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>alt_subscriber_id, local_id, subscriber_id</strong>.</p>
<section id="alt-subscriber-id">
<h3>alt_subscriber_id</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.alt_subscriber_id">
alt_subscriber_id</dt>
<dd></dd></dl>

<p>The name of AVP to be used as an alternate
subscriber ID for fixed lines.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The alt_subscriber_id is part of the base object.</p>
</section>
<section id="alt-subscriber-id-regexp">
<h3>alt_subscriber_id_regexp</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.alt_subscriber_id_regexp">
alt_subscriber_id_regexp</dt>
<dd></dd></dl>

<p>A character string to control aspects of rewriting of the fields.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="alt-subscriber-id-subexpression">
<h3>alt_subscriber_id_subexpression</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.alt_subscriber_id_subexpression">
alt_subscriber_id_subexpression</dt>
<dd></dd></dl>

<p>The subexpression indicates which subexpression to extract.
If zero, then the text matching the entire regular expression
is extracted. If non-zero, then the regex must contain
at least that many sub-expression groups. It takes values from 0 to 8.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ancillaries">
<h3>ancillaries</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.ancillaries">
ancillaries</dt>
<dd></dd></dl>

<p>The list of ordered AVP Ancillary Fields.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="cat-acctname">
<h3>cat_acctname</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.cat_acctname">
cat_acctname</dt>
<dd></dd></dl>

<p>Category content account name using the categorization service.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="cat-password">
<h3>cat_password</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.cat_password">
cat_password</dt>
<dd></dd></dl>

<p>Category content account password to access the categorization service.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>CSg&#64;vBz!rx7A</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="cat-update-frequency">
<h3>cat_update_frequency</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.cat_update_frequency">
cat_update_frequency</dt>
<dd></dd></dl>

<p>Category content updates every number of hours.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>24</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="category-url">
<h3>category_url</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.category_url">
category_url</dt>
<dd></dd></dl>

<p>Category content vendor url to download category data from and upload
feedback to, configure for parental control.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>https://dl.zvelo.com/</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-mgmt-only-nas">
<h3>enable_mgmt_only_nas</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.enable_mgmt_only_nas">
enable_mgmt_only_nas</dt>
<dd></dd></dl>

<p>Determines if NAS RADIUS traffic is accepted over MGMT only.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="enable-parental-control">
<h3>enable_parental_control</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.enable_parental_control">
enable_parental_control</dt>
<dd></dd></dl>

<p>Determines if parental control is enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="interim-accounting-interval">
<h3>interim_accounting_interval</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.interim_accounting_interval">
interim_accounting_interval</dt>
<dd></dd></dl>

<p>The time for collector to be fully populated.</p>
<p>Valid values are from 1 to 65535.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>720</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ip-anchors">
<h3>ip_anchors</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.ip_anchors">
ip_anchors</dt>
<dd></dd></dl>

<p>The ordered list of IP Anchors AVPs. The list content cannot be
changed, but the order of elements.</p>
<p><strong>Type</strong></p>
<p>String array.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>[‘Framed-IPv6-Address’, ‘Framed-IPv6-Prefix’, ‘Delegated-IPv6-Prefix’]</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ip-space-disc-regexp">
<h3>ip_space_disc_regexp</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.ip_space_disc_regexp">
ip_space_disc_regexp</dt>
<dd></dd></dl>

<p>A character string to control aspects of rewriting of the fields.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ip-space-disc-subexpression">
<h3>ip_space_disc_subexpression</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.ip_space_disc_subexpression">
ip_space_disc_subexpression</dt>
<dd></dd></dl>

<p>The subexpression indicates which subexpression to extract.
If zero, then the text matching the entire regular expression
is extracted. If non-zero, then the regex must contain
at least that many sub-expression groups. It takes values from 0 to 8.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ip-space-discriminator">
<h3>ip_space_discriminator</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.ip_space_discriminator">
ip_space_discriminator</dt>
<dd></dd></dl>

<p>The name of AVP to be used as IP address discriminator.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="local-id">
<h3>local_id</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.local_id">
local_id</dt>
<dd></dd></dl>

<p>The name of AVP to be used as local ID.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The local_id is part of the base object.</p>
</section>
<section id="local-id-regexp">
<h3>local_id_regexp</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.local_id_regexp">
local_id_regexp</dt>
<dd></dd></dl>

<p>A character string to control aspects of rewriting of the fields.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="local-id-subexpression">
<h3>local_id_subexpression</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.local_id_subexpression">
local_id_subexpression</dt>
<dd></dd></dl>

<p>The subexpression indicates which subexpression to extract.
If zero, then the text matching the entire regular expression
is extracted. If non-zero, then the regex must contain
at least that many sub-expression groups. It takes values from 0 to 8.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="log-guest-lookups">
<h3>log_guest_lookups</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.log_guest_lookups">
log_guest_lookups</dt>
<dd></dd></dl>

<dl>
<dt>CEF log all guest lookups, will produce two logs in</dt><dd><p>case of a violation.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="nas-context-info">
<h3>nas_context_info</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.nas_context_info">
nas_context_info</dt>
<dd></dd></dl>

<p>NAS contextual information AVP.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>NAS-PORT</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="pc-zone-name">
<h3>pc_zone_name</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.pc_zone_name">
pc_zone_name</dt>
<dd></dd></dl>

<p>The SOA to store parental control records.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="proxy-password">
<h3>proxy_password</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.proxy_password">
proxy_password</dt>
<dd></dd></dl>

<p>Proxy server password used for authentication.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="proxy-url">
<h3>proxy_url</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.proxy_url">
proxy_url</dt>
<dd></dd></dl>

<p>Proxy url to download category data from and upload
feedback to, configure for parental control. The default value
‘None’ is no longer valid as it match url regex pattern
“^http|https://”. The new default value does not get saved in
database, but rather used for comparision with object created
in unit test cases.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>http://dummyproxy.com:4444</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="proxy-username">
<h3>proxy_username</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.proxy_username">
proxy_username</dt>
<dd></dd></dl>

<p>Proxy server username used for authentication.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="subscriber-id">
<h3>subscriber_id</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.subscriber_id">
subscriber_id</dt>
<dd></dd></dl>

<p>The name of AVP to be used as a subscriber.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>Calling-Station-Id</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The subscriber_id is part of the base object.</p>
</section>
<section id="subscriber-id-regexp">
<h3>subscriber_id_regexp</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.subscriber_id_regexp">
subscriber_id_regexp</dt>
<dd></dd></dl>

<p>A character string to control aspects of rewriting of the fields.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="subscriber-id-subexpression">
<h3>subscriber_id_subexpression</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.subscriber_id_subexpression">
subscriber_id_subexpression</dt>
<dd></dd></dl>

<p>The subexpression indicates which subexpression to extract.
If zero, then the text matching the entire regular expression
is extracted. If non-zero, then the regex must contain
at least that many sub-expression groups. It takes values from 0 to 8.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>0</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="zvelo-update-failure-in-days">
<h3>zvelo_update_failure_in_days</h3>
<dl class="wapi attribute">
<dt id="parentalcontrol:subscriber.zvelo_update_failure_in_days">
zvelo_update_failure_in_days</dt>
<dd></dd></dl>

<p>Number of days since zvelo DB failed to update.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The zvelo_update_failure_in_days cannot be updated.</p>
<p>zvelo_update_failure_in_days cannot be written.</p>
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
<tr class="row-even"><td><p>alt_subscriber_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>alt_subscriber_id_regexp</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>alt_subscriber_id_subexpression</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ancillaries</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cat_acctname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cat_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cat_update_frequency</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>category_url</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_mgmt_only_nas</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_parental_control</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>interim_accounting_interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ip_anchors</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ip_space_disc_regexp</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ip_space_disc_subexpression</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ip_space_discriminator</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>local_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>local_id_regexp</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>local_id_subexpression</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>log_guest_lookups</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nas_context_info</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>pc_zone_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>proxy_password</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>proxy_url</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>proxy_username</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>subscriber_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>subscriber_id_regexp</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>subscriber_id_subexpression</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>zvelo_update_failure_in_days</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
