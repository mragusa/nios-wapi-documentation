---
layout: "layouts/object.njk"
title: "fedipamop : Federated IPAM operations object."
objectName: "fedipamop"
objectTitle: "Federated IPAM operations object"
description: "Represents holder for Federated IPAM related functions."
sourcePath: "current/10.113.21.71/wapidoc/objects/fedipamop.html"
permalink: "/reference/objects/fedipamop/index.html"
---

## Purpose

Represents holder for Federated IPAM related functions.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/fedipamop` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/fedipamop` | Not supported for this object. |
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
<button id="tabs-117-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-117-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-117-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-117-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-117-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-117-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-117-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-117-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-117-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-117-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/fedipamop?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-117-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-117-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/fedipamop"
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
<div id="tabs-117-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-117-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/fedipamop?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-117-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-117-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/fedipamop?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "fedipamop/<object-reference>",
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

<section id="fedipamop-federated-ipam-operations-object">

<p>Represents holder for Federated IPAM related functions.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>This object cannot be retrieved from the appliance, hence it does not
support references.</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Read (retrieve)</p></li>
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
<p>The object does not support any fields.</p>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="get-ancestor-federated-realms">
<h3>get_ancestor_federated_realms</h3>
<p>This function is used to get federated realms associated with ancestors of a given network/network-container</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>address</strong> ( String. )
The ipv4/ipv6 network address.</p>
<p><strong>cidr</strong> ( Unsigned integer. )
The netmask of the network in WAPI:gls: format.</p>
<p><strong>network_view</strong> ( String. )
The network view name in which this network resides.</p>
<p><strong>object_type</strong> ( String. )
The object types the following object types are valid:network,ipv6network,networkcontainer, ipv6networkcontainer</p>
<p><strong>Output fields</strong></p>
<p><strong>federated_realm_id</strong> ( String array. )
federated realm ids</p>
</section>
</section>
</section>
