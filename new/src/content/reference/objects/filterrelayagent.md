---
layout: "layouts/object.njk"
title: "filterrelayagent : The filter relay agent object."
objectName: "filterrelayagent"
objectTitle: "The filter relay agent object"
description: "The Infoblox appliance can screen address requests through relay agent filters (DHCP option 82) that assist the agents in forwarding address assignments across the proper circuit. When a relay agent receives the DHCPDISCOVER message, it can add one or two agent IDs in the DHCP option 82 suboption fields to the message. If the agent ID strings match those defined in a relay agent filter applied to a DHCP address range, the Infoblox appliance either assigns addresses from that range or denies the request (based on previously configured parameters; that is, the Grant lease and Deny lease parameters)."
sourcePath: "current/10.113.21.71/wapidoc/objects/filterrelayagent.html"
permalink: "/reference/objects/filterrelayagent/index.html"
---

## Purpose

The Infoblox appliance can screen address requests through relay agent filters (DHCP option 82) that assist the agents in forwarding address assignments across the proper circuit. When a relay agent receives the DHCPDISCOVER message, it can add one or two agent IDs in the DHCP option 82 suboption fields to the message. If the agent ID strings match those defined in a relay agent filter applied to a DHCP address range, the Infoblox appliance either assigns addresses from that range or denies the request (based on previously configured parameters; that is, the Grant lease and Deny lease parameters).

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/filterrelayagent` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/filterrelayagent` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `circuit_id_name`
- `circuit_id_substring_length`
- `circuit_id_substring_offset`
- `is_circuit_id`
- `is_circuit_id_substring`
- `is_remote_id`
- `is_remote_id_substring`
- `name`
- `remote_id_name`
- `remote_id_substring_length`
- `remote_id_substring_offset`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-127-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-127-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-127-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-127-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-127-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-127-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-127-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-127-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-127-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-127-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/filterrelayagent?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-127-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-127-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/filterrelayagent"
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
<div id="tabs-127-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-127-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/filterrelayagent?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-127-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-127-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/filterrelayagent?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-128-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-128-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-128-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-128-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-128-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-128-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-128-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-128-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-128-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-128-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "circuit_id_name": "<circuit_id_name>",   "circuit_id_substring_length": "<circuit_id_substring_length>",   "circuit_id_substring_offset": "<circuit_id_substring_offset>",   "is_circuit_id": "<is_circuit_id>",   "is_circuit_id_substring": "<is_circuit_id_substring>",   "is_remote_id": "<is_remote_id>",   "is_remote_id_substring": "<is_remote_id_substring>",   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/filterrelayagent"
```

</div>
<div id="tabs-128-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-128-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "circuit_id_name": "<circuit_id_name>",
  "circuit_id_substring_length": "<circuit_id_substring_length>",
  "circuit_id_substring_offset": "<circuit_id_substring_offset>",
  "is_circuit_id": "<is_circuit_id>",
  "is_circuit_id_substring": "<is_circuit_id_substring>",
  "is_remote_id": "<is_remote_id>",
  "is_remote_id_substring": "<is_remote_id_substring>",
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/filterrelayagent",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-128-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-128-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "circuit_id_name": "<circuit_id_name>",   "circuit_id_substring_length": "<circuit_id_substring_length>",   "circuit_id_substring_offset": "<circuit_id_substring_offset>",   "is_circuit_id": "<is_circuit_id>",   "is_circuit_id_substring": "<is_circuit_id_substring>",   "is_remote_id": "<is_remote_id>",   "is_remote_id_substring": "<is_remote_id_substring>",   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/filterrelayagent"
```

</div>
<div id="tabs-128-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-128-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "circuit_id_name": "<circuit_id_name>",
  "circuit_id_substring_length": "<circuit_id_substring_length>",
  "circuit_id_substring_offset": "<circuit_id_substring_offset>",
  "is_circuit_id": "<is_circuit_id>",
  "is_circuit_id_substring": "<is_circuit_id_substring>",
  "is_remote_id": "<is_remote_id>",
  "is_remote_id_substring": "<is_remote_id_substring>",
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/filterrelayagent"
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
    "_ref": "filterrelayagent/<object-reference>",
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

<section id="filterrelayagent-the-filter-relay-agent-object">

<p>The Infoblox appliance can screen address requests through relay agent
filters (DHCP option 82) that assist the agents in forwarding address
assignments across the proper circuit. When a relay agent receives
the DHCPDISCOVER message, it can add one or two agent IDs in the DHCP
option 82 suboption fields to the message. If the agent ID strings
match those defined in a relay agent filter applied to a DHCP address
range, the Infoblox appliance either assigns addresses from that range
or denies the request (based on previously configured parameters; that
is, the Grant lease and Deny lease parameters).</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to filterrelayagent are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the filterrelayagent object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of a DHCP relay agent filter object.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>filterrelayagent/ZG5zLmRoY3Bfb3B0aW9uXzgyX2ZpbHRlciRCbG94:Blox</p>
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
<p>The basic version of the object contains the field(s): <strong>comment, name</strong>.</p>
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
<tr class="row-even"><td><p>circuit_id_name</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>circuit_id_substring_length</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>circuit_id_substring_offset</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>is_circuit_id</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>is_circuit_id_substring</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>is_remote_id</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>is_remote_id_substring</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td></td>
</tr>
<tr class="row-even"><td><p>remote_id_name</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-odd"><td><p>remote_id_substring_length</p></td>
<td><p>See the field description for more information</p></td>
</tr>
<tr class="row-even"><td><p>remote_id_substring_offset</p></td>
<td><p>See the field description for more information</p></td>
</tr>
</tbody>
</table>
<section id="circuit-id-name">
<h3>circuit_id_name</h3>
<dl class="wapi attribute">
<dt id="filterrelayagent.circuit_id_name">
circuit_id_name</dt>
<dd></dd></dl>

<p>The circuit_id_name of a DHCP relay agent filter object.
This filter identifies the circuit between the remote host and
the relay agent. For example, the identifier can be the
ingress interface number of the circuit access unit, perhaps
concatenated with the unit ID number and slot number. Also, the
circuit ID can be an ATM virtual circuit ID or cable data virtual
circuit ID.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>You must specify circuit_id_name when is_circuit_id is set to “MATCHES_VALUE”.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="circuit-id-substring-length">
<h3>circuit_id_substring_length</h3>
<dl class="wapi attribute">
<dt id="filterrelayagent.circuit_id_substring_length">
circuit_id_substring_length</dt>
<dd></dd></dl>

<p>The circuit ID substring length.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>You must specify the circuit ID substring length when is_circuit_id_substring is set to true.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="circuit-id-substring-offset">
<h3>circuit_id_substring_offset</h3>
<dl class="wapi attribute">
<dt id="filterrelayagent.circuit_id_substring_offset">
circuit_id_substring_offset</dt>
<dd></dd></dl>

<p>The circuit ID substring offset.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>You must specify the circuit ID substring offset when is_circuit_id_substring is set to true.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="filterrelayagent.comment">
comment</dt>
<dd></dd></dl>

<p>A descriptive comment of a DHCP relay agent filter object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The comment is part of the base object.</p>
</section>
<section id="extattrs">
<h3>extattrs</h3>
<dl class="wapi attribute">
<dt id="filterrelayagent.extattrs">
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
<section id="is-circuit-id">
<h3>is_circuit_id</h3>
<dl class="wapi attribute">
<dt id="filterrelayagent.is_circuit_id">
is_circuit_id</dt>
<dd></dd></dl>

<p>The circuit ID matching rule of a DHCP relay agent filter object.
The circuit_id value takes effect only if the value is “MATCHES_VALUE”.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ANY</p></li>
<li><p>MATCHES_VALUE</p></li>
<li><p>NOT_SET</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>You must specify a value for is_circuit_id or is_remote_id if the value is not set to “ANY”.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="is-circuit-id-substring">
<h3>is_circuit_id_substring</h3>
<dl class="wapi attribute">
<dt id="filterrelayagent.is_circuit_id_substring">
is_circuit_id_substring</dt>
<dd></dd></dl>

<p>Determines if the substring of circuit ID, instead of the full
circuit ID, is matched.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>You must specify is_circuit_id_substring when is_circuit_id is set to “MATCHES_VALUE”.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="is-remote-id">
<h3>is_remote_id</h3>
<dl class="wapi attribute">
<dt id="filterrelayagent.is_remote_id">
is_remote_id</dt>
<dd></dd></dl>

<p>The remote ID matching rule of a DHCP relay agent filter object.
The remote_id value takes effect only if the value is Matches_Value.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ANY</p></li>
<li><p>MATCHES_VALUE</p></li>
<li><p>NOT_SET</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>You must specify a value for is_circuit_id or is_remote_id if the value is not set to “ANY”.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="is-remote-id-substring">
<h3>is_remote_id_substring</h3>
<dl class="wapi attribute">
<dt id="filterrelayagent.is_remote_id_substring">
is_remote_id_substring</dt>
<dd></dd></dl>

<p>Determines if the substring of remote ID, instead of the full
remote ID, is matched.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>You must specify is_remote_id_substring when is_remote_id is set to “MATCHES_VALUE”.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="filterrelayagent.name">
name</dt>
<dd></dd></dl>

<p>The name of a DHCP relay agent filter object.</p>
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
<section id="remote-id-name">
<h3>remote_id_name</h3>
<dl class="wapi attribute">
<dt id="filterrelayagent.remote_id_name">
remote_id_name</dt>
<dd></dd></dl>

<p>The remote ID name attribute of a relay agent filter object.
This filter identifies the remote host. The remote ID name can
represent many different things such as the caller ID telephone
number for a dial-up connection, a user name for logging in to
the ISP, a modem ID, etc. When the remote ID name is defined on
the relay agent, the DHCP server will have a trusted relationship
to identify the remote host. The remote ID name is considered as
a trusted identifier.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>You must specify the remote id name when is_remote_id is set to “MATCHES_VALUE”.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="remote-id-substring-length">
<h3>remote_id_substring_length</h3>
<dl class="wapi attribute">
<dt id="filterrelayagent.remote_id_substring_length">
remote_id_substring_length</dt>
<dd></dd></dl>

<p>The remote ID substring length.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>You must specify the the remote ID substring length when is_remote_id_substring is set to true.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="remote-id-substring-offset">
<h3>remote_id_substring_offset</h3>
<dl class="wapi attribute">
<dt id="filterrelayagent.remote_id_substring_offset">
remote_id_substring_offset</dt>
<dd></dd></dl>

<p>The remote ID substring offset.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>You must specify the the remote ID substring offset when is_remote_id_substring is set to true.</p>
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
<tr class="row-even"><td><p>circuit_id_name</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>circuit_id_substring_length</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>circuit_id_substring_offset</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>is_circuit_id</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_circuit_id_substring</p></td>
<td><p>Bool</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>is_remote_id</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_remote_id_substring</p></td>
<td><p>Bool</p></td>
<td><p>Y*</p></td>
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
<tr class="row-even"><td><p>remote_id_name</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>remote_id_substring_length</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>remote_id_substring_offset</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
</section>
