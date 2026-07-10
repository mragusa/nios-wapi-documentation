---
layout: "layouts/object.njk"
title: "network_discovery : Network discovery object."
objectName: "network_discovery"
objectTitle: "Network discovery object"
description: "This object can be used to control the network discovery process."
sourcePath: "current/10.113.21.71/wapidoc/objects/network_discovery.html"
permalink: "/reference/objects/network-discovery/index.html"
---

## Purpose

This object can be used to control the network discovery process.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/network_discovery` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/network_discovery` | Not supported for this object. |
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
<button id="tabs-242-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-242-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-242-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-242-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-242-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-242-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-242-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-242-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-242-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-242-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/network_discovery?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-242-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-242-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/network_discovery"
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
<div id="tabs-242-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-242-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/network_discovery?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-242-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-242-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/network_discovery?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "network_discovery/<object-reference>",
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

<section id="network-discovery-network-discovery-object">

<p>This object can be used to control the network discovery process.</p>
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
</section>
<section id="fields">
<h2>Fields</h2>
<p>The object does not support any fields.</p>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="clear-discovery-data">
<h3>clear_discovery_data</h3>
<dl>
<dt>Reset the discovery data on all discovered or converted</dt><dd><p>objects.</p>
</dd>
</dl>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>ip_address</strong> ( String. )
IP address to be cleared. This parameter is mandatory if scope is
‘IP_ADDRESS’.</p>
<p><strong>network</strong> ( String. )
Network containing IP objects to be cleared. This parameter is
mandatory if scope is ‘NETWORK’ or ‘IP_ADDRESS’.</p>
<p><strong>network_view</strong> ( String. )
Network view name containing IP objects to be cleared. This
parameter is optional (‘default’ network view is used by default).</p>
<p><strong>scope</strong> ( String. Valid values are: “GLOBAL”, “TENANT”, “NETWORK”, “IP_ADDRESS”, “VDISCOVERY_TASK” ). This parameter is mandatory.
Discovery data scope to clear.</p>
<p><strong>tenant</strong> ( String. )
Tenant containing the IP objects to be cleared. This parameter is
mandatory if scope is ‘TENANT’.</p>
<p><strong>usage</strong> ( String. Valid values are: “UNMANAGED”, “MANAGED”, “ALL” )
Discovery data usage to clear. The value ‘ALL’ is allowed only
for the ‘VDISCOVERY_TASK’ scope.
The default value is “MANAGED”.</p>
<p><strong>vdiscovery_task</strong> ( String. )
VDiscoveryTask containing the IP objects to be cleared. This
parameter is mandatory if scope is ‘VDISCOVERY_TASK’.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>
</section>
