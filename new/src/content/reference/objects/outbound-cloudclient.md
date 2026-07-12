---
layout: "layouts/object.njk"
title: "outbound:cloudclient : OutBoundCloudClient object."
objectName: "outbound:cloudclient"
objectTitle: "OutBoundCloudClient object"
description: "You can use the outbound Cloud Client object to configure the detection and authentication of domains in the Cloud, and then apply them to on-premises DNS firewall RPZ zones within a configurable time frame."
sourcePath: "objects/outbound.cloudclient.html"
permalink: "/reference/objects/outbound-cloudclient/index.html"
---

<span id="module-outbound:cloudclient"></span><span id="outbound-cloudclient-outboundcloudclient-object"></span>

## Purpose

You can use the outbound Cloud Client object to configure the detection and authentication of domains in the Cloud, and then apply them to on-premises DNS firewall RPZ zones within a configurable time frame.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/outbound:cloudclient` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `grid_member`

<span id="object-reference"></span>

## Object References

<p>References to outbound:cloudclient are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the outbound:cloudclient object reference has the
following components:</p>
<blockquote><ul>
<li><p>The ‘cloudclient’ string</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>outbound:cloudclient/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:cloudclient</p>
</dd>
</dl>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`enable`](#field-enable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`grid_member`](#field-grid-member) | String. | Required | Yes | Yes | Yes |
| [`interval`](#field-interval) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`outbound_cloud_client_events`](#field-outbound-cloud-client-events) | A/An Outbound cloudclient event type struct array. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-enable">
<span id="enable"></span><span id="outbound-cloudclient-enable"></span><span id="outbound:cloudclient.enable"></span>

<h3 id="field-enable"><code>enable</code></h3>

<p>Determines whether the OutBound Cloud Client is enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The enable is part of the base object.</p></div>

#### enable Examples

<div class="field-examples" data-field-example="field-enable">

Request body example:

```json
{
  "enable": true
}
```

Response field example:

```json
{
  "_ref": "outbound:cloudclient/<object-reference>",
  "enable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-member">
<span id="grid-member"></span><span id="outbound-cloudclient-grid-member"></span><span id="outbound:cloudclient.grid_member"></span>

<h3 id="field-grid-member"><code>grid_member</code></h3>

<p>The  Grid member where our outbound is running.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### grid_member Examples

<div class="field-examples" data-field-example="field-grid-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/outbound:cloudclient?grid_member=%3Cgrid_member%3E
```

Request body example:

```json
{
  "grid_member": "<grid_member>"
}
```

Response field example:

```json
{
  "_ref": "outbound:cloudclient/<object-reference>",
  "grid_member": "<grid_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-interval">
<span id="interval"></span><span id="outbound-cloudclient-interval"></span><span id="outbound:cloudclient.interval"></span>

<h3 id="field-interval"><code>interval</code></h3>

<p>The time interval (in seconds) for requesting newly detected domains
by the Infoblox Outbound Cloud Client and applying them to the
list of configured RPZs.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 60 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>60</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The interval is part of the base object.</p></div>

#### interval Examples

<div class="field-examples" data-field-example="field-interval">

Request body example:

```json
{
  "interval": 10
}
```

Response field example:

```json
{
  "_ref": "outbound:cloudclient/<object-reference>",
  "interval": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-outbound-cloud-client-events">
<span id="outbound-cloud-client-events"></span><span id="outbound-cloudclient-outbound-cloud-client-events"></span><span id="outbound:cloudclient.outbound_cloud_client_events"></span>

<h3 id="field-outbound-cloud-client-events"><code>outbound_cloud_client_events</code></h3>

<p>List of event types to request</p>

| Attribute | Value |
|---|---|
| Type | A/An Outbound cloudclient event type struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### outbound_cloud_client_events Examples

<div class="field-examples" data-field-example="field-outbound-cloud-client-events">

Request body example:

```json
{
  "outbound_cloud_client_events": ["<outbound_cloud_client_events>"]
}
```

Response field example:

```json
{
  "_ref": "outbound:cloudclient/<object-reference>",
  "outbound_cloud_client_events": ["<outbound_cloud_client_events>"]
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-386-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-386-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-386-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-386-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-386-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-386-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-386-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-386-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-386-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-386-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/outbound:cloudclient?_return_fields=enable%2Cinterval&_max_results=25"
```

</div>
<div id="tabs-386-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-386-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/outbound:cloudclient"
params = {"_return_fields": "enable,interval", "_max_results": 25}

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
<div id="tabs-386-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-386-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/outbound:cloudclient?_return_fields=enable%2Cinterval&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-386-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-386-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/outbound:cloudclient?_return_fields=enable%2Cinterval&_max_results=25"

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

### Create Example

This object is documented as not supporting create operations in the current WAPI reference.

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-387-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-387-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-387-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-387-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-387-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-387-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-387-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-387-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-387-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-387-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "enable": true,   "grid_member": "<grid_member>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-387-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-387-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "enable": True,
  "grid_member": "<grid_member>"
}

response = requests.put(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/<object-reference>",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-387-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-387-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "enable": true,   "grid_member": "<grid_member>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-387-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-387-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "enable": true,
  "grid_member": "<grid_member>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>



## Success Response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "outbound:cloudclient/<object-reference>",
    "enable": true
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

Object references are installation-specific. Search first, store the returned `_ref`, and use that value for read, update, or delete operations where those methods are documented above.

## Additional Object-Specific Notes

<h1>outbound:cloudclient : OutBoundCloudClient object.</h1>
<p>You can use the outbound Cloud Client object to configure the
detection and authentication of domains in the Cloud, and then apply
them to on-premises DNS firewall RPZ zones within a configurable time
frame.</p>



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
<tr class="row-even"><td><p>enable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>grid_member</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>interval</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>outbound_cloud_client_events</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
