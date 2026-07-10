---
layout: "layouts/object.njk"
title: "networkuser : Network User object."
objectName: "networkuser"
objectTitle: "Network User object"
description: "The DHCP Network User object provides information about Active Directory users such as user session for a specific IP address, domain, login and logout timestamps."
sourcePath: "current/10.113.21.71/wapidoc/objects/networkuser.html"
permalink: "/reference/objects/networkuser/index.html"
---

## Purpose

The DHCP Network User object provides information about Active Directory users such as user session for a specific IP address, domain, login and logout timestamps.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/networkuser` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/networkuser` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `address`
- `domainname`
- `first_seen_time`
- `guid`
- `logon_id`
- `name`
- `network_view`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-247-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-247-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-247-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-247-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-247-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-247-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-247-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-247-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-247-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-247-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/networkuser?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-247-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-247-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/networkuser"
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
<div id="tabs-247-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-247-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/networkuser?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-247-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-247-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/networkuser?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-248-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-248-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-248-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-248-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-248-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-248-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-248-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-248-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-248-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-248-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "address": "<address>",   "domainname": "<domainname>",   "first_seen_time": "<first_seen_time>",   "guid": "<guid>",   "logon_id": "<logon_id>",   "name": "<name>",   "network_view": "<network_view>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/networkuser"
```

</div>
<div id="tabs-248-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-248-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "address": "<address>",
  "domainname": "<domainname>",
  "first_seen_time": "<first_seen_time>",
  "guid": "<guid>",
  "logon_id": "<logon_id>",
  "name": "<name>",
  "network_view": "<network_view>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/networkuser",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-248-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-248-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "address": "<address>",   "domainname": "<domainname>",   "first_seen_time": "<first_seen_time>",   "guid": "<guid>",   "logon_id": "<logon_id>",   "name": "<name>",   "network_view": "<network_view>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/networkuser"
```

</div>
<div id="tabs-248-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-248-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "address": "<address>",
  "domainname": "<domainname>",
  "first_seen_time": "<first_seen_time>",
  "guid": "<guid>",
  "logon_id": "<logon_id>",
  "name": "<name>",
  "network_view": "<network_view>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/networkuser"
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
    "_ref": "networkuser/<object-reference>",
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

<section id="networkuser-network-user-object">

<p>The DHCP Network User object provides information about Active Directory users
such as user session for a specific IP address, domain, login and logout
timestamps.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to networkuser are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of a Network User reference has the following
components:</p>
<blockquote><ul>
<li><p>Name of Network User</p></li>
<li><p>Name of the network view</p></li>
</ul>
</blockquote>
<p>Example:  networkuser/ZG5zLm5ldHdvcmtfdmlldyQxMTk:NetworkUser1/external</p>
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
<p>The basic version of the object contains the field(s): <strong>address, domainname, name, network_view, user_status</strong>.</p>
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
<tr class="row-even"><td><p>address</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>domainname</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>first_seen_time</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>guid</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>logon_id</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="networkuser.address">
address</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> or <a href="/reference/glossary/">IPv6 Address</a> of the Network User.</p>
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
<p>The address is part of the base object.</p>
</section>
<section id="address-object">
<h3>address_object</h3>
<dl class="wapi attribute">
<dt id="networkuser.address_object">
address_object</dt>
<dd></dd></dl>

<p>The reference of the IPAM IPv4Address or IPv6Address object
describing the address of the Network User.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The address_object cannot be updated.</p>
<p>address_object cannot be written.</p>
</section>
<section id="data-source">
<h3>data_source</h3>
<dl class="wapi attribute">
<dt id="networkuser.data_source">
data_source</dt>
<dd></dd></dl>

<p>The Network User data source.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The data_source cannot be updated.</p>
<p>data_source cannot be written.</p>
</section>
<section id="data-source-ip">
<h3>data_source_ip</h3>
<dl class="wapi attribute">
<dt id="networkuser.data_source_ip">
data_source_ip</dt>
<dd></dd></dl>

<p>The Network User data source <a href="/reference/glossary/">IPv4 Address</a>
or <a href="/reference/glossary/">IPv6 Address</a> or <a href="/reference/glossary/">FQDN</a> address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The data_source_ip cannot be updated.</p>
<p>data_source_ip cannot be written.</p>
</section>
<section id="domainname">
<h3>domainname</h3>
<dl class="wapi attribute">
<dt id="networkuser.domainname">
domainname</dt>
<dd></dd></dl>

<p>The domain name of the Network User.</p>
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
<p>The domainname is part of the base object.</p>
</section>
<section id="first-seen-time">
<h3>first_seen_time</h3>
<dl class="wapi attribute">
<dt id="networkuser.first_seen_time">
first_seen_time</dt>
<dd></dd></dl>

<p>The first seen timestamp of the Network User.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="guid">
<h3>guid</h3>
<dl class="wapi attribute">
<dt id="networkuser.guid">
guid</dt>
<dd></dd></dl>

<p>The group identifier of the Network User.</p>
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
</section>
<section id="last-seen-time">
<h3>last_seen_time</h3>
<dl class="wapi attribute">
<dt id="networkuser.last_seen_time">
last_seen_time</dt>
<dd></dd></dl>

<p>The last seen timestamp of the Network User.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="last-updated-time">
<h3>last_updated_time</h3>
<dl class="wapi attribute">
<dt id="networkuser.last_updated_time">
last_updated_time</dt>
<dd></dd></dl>

<p>The last updated timestamp of the Network User.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="logon-id">
<h3>logon_id</h3>
<dl class="wapi attribute">
<dt id="networkuser.logon_id">
logon_id</dt>
<dd></dd></dl>

<p>The logon identifier of the Network User.</p>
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
</section>
<section id="logout-time">
<h3>logout_time</h3>
<dl class="wapi attribute">
<dt id="networkuser.logout_time">
logout_time</dt>
<dd></dd></dl>

<p>The logout timestamp of the Network User.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="networkuser.name">
name</dt>
<dd></dd></dl>

<p>The name of the Network User.</p>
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
<section id="network">
<h3>network</h3>
<dl class="wapi attribute">
<dt id="networkuser.network">
network</dt>
<dd></dd></dl>

<p>The reference to the network to which the Network User belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The network cannot be updated.</p>
<p>network cannot be written.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="networkuser.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the network view in which this Network User resides.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network_view is part of the base object.</p>
</section>
<section id="user-status">
<h3>user_status</h3>
<dl class="wapi attribute">
<dt id="networkuser.user_status">
user_status</dt>
<dd></dd></dl>

<p>The status of the Network User.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ACTIVE</p></li>
<li><p>LOGOUT</p></li>
<li><p>TIMEOUT</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The user_status is part of the base object.</p>
<p>The user_status cannot be updated.</p>
<p>user_status cannot be written.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="parent">
<h3>parent</h3>
<dl class="wapi attribute">
<dt id="networkuser.parent">
parent</dt>
<dd></dd></dl>

<p>The reference to the parent object to which the Network User belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>parent is a search-only field.</p>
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
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>address_object</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>data_source</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>data_source_ip</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>domainname</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>first_seen_time</p></td>
<td><p>Timestamp</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>guid</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>last_seen_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_updated_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>logon_id</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>logout_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>user_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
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
<tr class="row-even"><td><p>parent</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
