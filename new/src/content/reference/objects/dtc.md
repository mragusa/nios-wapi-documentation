---
layout: "layouts/object.njk"
title: "dtc : DTC object."
objectName: "dtc"
objectTitle: "DTC object"
description: "This object can be used to control the DTC functionality of the appliance."
sourcePath: "current/10.113.21.71/wapidoc/objects/dtc.html"
permalink: "/reference/objects/dtc/index.html"
---

## Purpose

This object can be used to control the DTC functionality of the appliance.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/dtc` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/dtc` | Not supported for this object. |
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
<button id="tabs-77-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-77-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-77-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-77-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-77-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-77-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-77-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-77-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-77-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-77-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-77-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-77-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dtc"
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
<div id="tabs-77-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-77-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-77-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-77-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dtc?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "dtc/<object-reference>",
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

<section id="dtc-dtc-object">

<p>This object can be used to control the DTC functionality of the appliance.</p>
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
<section id="add-certificate">
<h3>add_certificate</h3>
<p>This function is used to upload a DTC certificate.
See the file uploading sample code in the manual
<a href="/reference/legacy-curl-samples/">here</a> and <a href="#legacy-link-">the fileop object</a> for more information.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by <a href="#legacy-link-#fileop-uploadinit">the uploadinit function call in object fileop</a>.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="dtc-get-object-grid-state">
<h3>dtc_get_object_grid_state</h3>
<p>As we need to get the information about availability status
per DTC grid members this function helps to get such data
by DTC object reference link.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>dtc_object</strong> ( String. ). This parameter is mandatory.
Displays the list of enabled/disabled grid members for specified object.</p>
<p><strong>Output fields</strong></p>
<p><strong>disabled_on</strong> ( String array. )
List of DTC grid members where specified DTC object is disabled.
The default value is “[]”.</p>
<p><strong>enabled_on</strong> ( String array. )
List of DTC grid members where specified DTC object is enabled.
The default value is “[]”.</p>
</section>
<section id="dtc-object-disable">
<h3>dtc_object_disable</h3>
<p>Handles the Disable button action separately instead of
updating the DTC object</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>delayed_disable</strong> ( Bool. ). This parameter is mandatory.
Flag for postponing disable action after some time.</p>
<p><strong>delayed_disable_time</strong> ( Unsigned integer. ). This parameter is mandatory.
Time delay in seconds which will disable for given/specified time.</p>
<p><strong>disable_health_monitoring</strong> ( Bool. ). This parameter is mandatory.
Flag for disabling health monitoring activities for
DTC object related health checks during the disable action</p>
<p><strong>disable_on</strong> ( String array. ). This parameter is mandatory.
List of DTC grid members where to perform the
disable action for specified DTC object
The default value is “[]”.</p>
<p><strong>disable_timeframe</strong> ( String. Valid values are: “UNTIL_MANUAL_ENABLING”, “UNTIL_DNS_RESTART”, “FOR_SPECIFIED_TIME” ). This parameter is mandatory.
Options for how to perform disable action/operation.</p>
<p><strong>dtc_object</strong> ( String. ). This parameter is mandatory.
The specified LBDN or DTC pool or DTC server for disabling</p>
<p><strong>specific_time_disable</strong> ( Unsigned integer. ). This parameter is mandatory.
Time value to disable for specific period and get the object
back online after it</p>
<p><strong>Output fields</strong></p>
<p><strong>failback_status</strong> ( String. Valid values are: “FAILED”, “SUCCESS” )
The overall status</p>
</section>
<section id="dtc-object-enable">
<h3>dtc_object_enable</h3>
<p>Handles the Enable button action separately instead of
updating the DTC object</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>dtc_object</strong> ( String. ). This parameter is mandatory.
The specified LBDN or DTC pool or DTC server for enabling.</p>
<p><strong>enable_on</strong> ( String array. ). This parameter is mandatory.
List of DTC grid members where to perform the enable action
for specified DTC object.
The default value is “[]”.</p>
<p><strong>Output fields</strong></p>
<p><strong>failback_status</strong> ( String. Valid values are: “FAILED”, “SUCCESS” )
The overall status</p>
</section>
<section id="generate-ea-topology-db">
<h3>generate_ea_topology_db</h3>
<p>This function is used to generate Topology database
using Infoblox extensible attributes attached to DHCP
object (Network Container, Network, Range).</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="import-maxminddb">
<h3>import_maxminddb</h3>
<p>This function is used to upload a new Topology DB to Grid Master.
See the file uploading sample code in the manual
<a href="/reference/legacy-curl-samples/">here</a> and <a href="#legacy-link-">the fileop object</a> for more information.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>token</strong> ( String. ). This parameter is mandatory.
The token returned by <a href="#legacy-link-#fileop-uploadinit">the uploadinit function call in object fileop</a>.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="query">
<h3>query</h3>
<p>Performs a DTC query on a member as though it had come in through DNS
and returns the results. DNS service must be running on the target
member for this function to succeed.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>address</strong> ( String. ). This parameter is mandatory.
An ostensible source address, IPv4 or IPv6.</p>
<p><strong>lbdn</strong> ( String. ). This parameter is mandatory.
The specific LBDN to query.</p>
<p><strong>member</strong> ( String. ). This parameter is mandatory.
The member to query on.</p>
<p><strong>qname</strong> ( String. ). This parameter is mandatory.
Fully-qualified DNS query name..</p>
<p><strong>type</strong> ( String. Valid values are: “A”, “AAAA”, “NAPTR”, “CNAME”, “SRV” ). This parameter is mandatory.
The type of desired results.</p>
<p><strong>Output fields</strong></p>
<p><strong>records</strong> ( A/An <a href="/reference/structs/">Query records</a> struct array. )
The records array with result of a query call.</p>
</section>
</section>
</section>
