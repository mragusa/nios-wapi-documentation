---
layout: "layouts/object.njk"
title: "hsm:thaleslunagroup : The Hardware Security Module Thales Luna group object."
objectName: "hsm:thaleslunagroup"
objectTitle: "The Hardware Security Module Thales Luna group object"
description: "You can integrate a Grid with a third-party, network-attached Hardware Security Modules (HSMs) for secure private key storage and generation, and zone-signing offloading. Infoblox appliances support integration with either Thales Luna HSMs or Entrust nShield HSMs. When using a network-attached HSM, you can provide tight physical access control, allowing only selected security personnel to physically access the HSM that stores the DNSSEC keys."
sourcePath: "objects/hsm.thaleslunagroup.html"
permalink: "/reference/objects/hsm-thaleslunagroup/index.html"
---

<span id="module-hsm:thaleslunagroup"></span><span id="hsm-thaleslunagroup-the-hardware-security-module-thales-luna-group-object"></span>

## Purpose

You can integrate a Grid with a third-party, network-attached Hardware Security Modules (HSMs) for secure private key storage and generation, and zone-signing offloading. Infoblox appliances support integration with either Thales Luna HSMs or Entrust nShield HSMs. When using a network-attached HSM, you can provide tight physical access control, allowing only selected security personnel to physically access the HSM that stores the DNSSEC keys.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/hsm:thaleslunagroup` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/hsm:thaleslunagroup` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `hsm_version`
- `name`
- `pass_phrase`
- `thalesluna`

<span id="object-reference"></span>

## Object References

<p>References to hsm:thaleslunagroup are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the Thales Luna HSM object reference has the following
components:</p>
<blockquote><ul>
<li><p>The HSM Thales Luna group name</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>hsm:thaleslunagroup/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:group1</p>
</dd>
</dl>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`group_sn`](#field-group-sn) | String. | Optional/conditional | Yes | No | No |
| [`hsm_version`](#field-hsm-version) | String. Valid values are: Luna_4 Luna_5 Luna_6 Luna_7_CPL | Required | Yes | Yes | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`pass_phrase`](#field-pass-phrase) | String. | Required | No | Yes | No |
| [`status`](#field-status) | String. Valid values are: DOWN UP | Optional/conditional | Yes | No | No |
| [`thalesluna`](#field-thalesluna) | A/An Thales Luna Hardware Security Module struct array. | Required | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="hsm-thaleslunagroup-comment"></span><span id="hsm:thaleslunagroup.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The HSM Thales Luna group comment.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p></div>

#### comment Examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/hsm:thaleslunagroup?comment=%3Ccomment%3E
```

Request body example:

```json
{
  "comment": "<comment>"
}
```

Response field example:

```json
{
  "_ref": "hsm:thaleslunagroup/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-group-sn">
<span id="group-sn"></span><span id="hsm-thaleslunagroup-group-sn"></span><span id="hsm:thaleslunagroup.group_sn"></span>

<h3 id="field-group-sn"><code>group_sn</code></h3>

<p>The HSM Thales Luna group serial number.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The group_sn cannot be updated.</p>
<p>group_sn cannot be written.</p></div>

#### group_sn Examples

<div class="field-examples" data-field-example="field-group-sn">

Response field example:

```json
{
  "_ref": "hsm:thaleslunagroup/<object-reference>",
  "group_sn": "<group_sn>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-hsm-version">
<span id="hsm-version"></span><span id="hsm-thaleslunagroup-hsm-version"></span><span id="hsm:thaleslunagroup.hsm_version"></span>

<h3 id="field-hsm-version"><code>hsm_version</code></h3>

<p>The HSM Thales Luna version.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: Luna_4 Luna_5 Luna_6 Luna_7_CPL |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The hsm_version is part of the base object.</p>
<p>The hsm_version cannot be updated.</p></div>

#### hsm_version Examples

<div class="field-examples" data-field-example="field-hsm-version">

Request body example:

```json
{
  "hsm_version": "<hsm_version>"
}
```

Response field example:

```json
{
  "_ref": "hsm:thaleslunagroup/<object-reference>",
  "hsm_version": "<hsm_version>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="hsm-thaleslunagroup-name"></span><span id="hsm:thaleslunagroup.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The HSM Thales Luna group name.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p></div>

#### name Examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/hsm:thaleslunagroup?name=%3Cname%3E
```

Request body example:

```json
{
  "name": "<name>"
}
```

Response field example:

```json
{
  "_ref": "hsm:thaleslunagroup/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pass-phrase">
<span id="pass-phrase"></span><span id="hsm-thaleslunagroup-pass-phrase"></span><span id="hsm:thaleslunagroup.pass_phrase"></span>

<h3 id="field-pass-phrase"><code>pass_phrase</code></h3>

<p>The pass phrase used to unlock the HSM Thales Luna keystore.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>pass_phrase is not readable.</p></div>

#### pass_phrase Examples

<div class="field-examples" data-field-example="field-pass-phrase">

Request body example:

```json
{
  "pass_phrase": "<pass_phrase>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="hsm-thaleslunagroup-status"></span><span id="hsm:thaleslunagroup.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>The status of all HSM Thales Luna devices in the group.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DOWN UP |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The status cannot be updated.</p>
<p>status cannot be written.</p></div>

#### status Examples

<div class="field-examples" data-field-example="field-status">

Response field example:

```json
{
  "_ref": "hsm:thaleslunagroup/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-thalesluna">
<span id="thalesluna"></span><span id="hsm-thaleslunagroup-thalesluna"></span><span id="hsm:thaleslunagroup.thalesluna"></span>

<h3 id="field-thalesluna"><code>thalesluna</code></h3>

<p>The list of HSM Thales Luna devices.</p>

| Attribute | Value |
|---|---|
| Type | A/An Thales Luna Hardware Security Module struct array. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### thalesluna Examples

<div class="field-examples" data-field-example="field-thalesluna">

Request body example:

```json
{
  "thalesluna": ["<thalesluna>"]
}
```

Response field example:

```json
{
  "_ref": "hsm:thaleslunagroup/<object-reference>",
  "thalesluna": ["<thalesluna>"]
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-249-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-249-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-249-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-249-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-249-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-249-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-249-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-249-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-249-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-249-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:thaleslunagroup?_return_fields=comment%2Chsm_version%2Cname&_max_results=25"
```

</div>
<div id="tabs-249-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-249-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/hsm:thaleslunagroup"
params = {"_return_fields": "comment,hsm_version,name", "_max_results": 25}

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
<div id="tabs-249-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-249-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:thaleslunagroup?_return_fields=comment%2Chsm_version%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-249-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-249-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/hsm:thaleslunagroup?_return_fields=comment%2Chsm_version%2Cname&_max_results=25"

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

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-250-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-250-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-250-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-250-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-250-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-250-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-250-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-250-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-250-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-250-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "hsm_version": "<hsm_version>",   "name": "<name>",   "pass_phrase": "<pass_phrase>",   "thalesluna": "<thalesluna>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:thaleslunagroup"
```

</div>
<div id="tabs-250-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-250-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "hsm_version": "<hsm_version>",
  "name": "<name>",
  "pass_phrase": "<pass_phrase>",
  "thalesluna": "<thalesluna>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/hsm:thaleslunagroup",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-250-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-250-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "hsm_version": "<hsm_version>",   "name": "<name>",   "pass_phrase": "<pass_phrase>",   "thalesluna": "<thalesluna>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/hsm:thaleslunagroup"
```

</div>
<div id="tabs-250-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-250-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "hsm_version": "<hsm_version>",
  "name": "<name>",
  "pass_phrase": "<pass_phrase>",
  "thalesluna": "<thalesluna>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/hsm:thaleslunagroup"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-251-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-251-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-251-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-251-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-251-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-251-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-251-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-251-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-251-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-251-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "hsm_version": "<hsm_version>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-251-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-251-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "comment": "<comment>",
  "hsm_version": "<hsm_version>"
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
<div id="tabs-251-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-251-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "comment": "<comment>",   "hsm_version": "<hsm_version>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-251-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-251-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "comment": "<comment>",
  "hsm_version": "<hsm_version>"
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
    "_ref": "hsm:thaleslunagroup/<object-reference>",
    "comment": "<comment>"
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

<h1>hsm:thaleslunagroup : The Hardware Security Module Thales Luna group object.</h1>
<p>You can integrate a Grid with a third-party, network-attached Hardware
Security Modules (HSMs) for secure private key storage and generation, and
zone-signing offloading. Infoblox appliances support integration with
either Thales Luna HSMs or Entrust nShield HSMs. When using a network-attached HSM, you
can provide tight physical access control, allowing only selected security
personnel to physically access the HSM that stores the DNSSEC keys.</p>
<p>The Hardware Security Module (HSM) Thales Luna group represents the collection
of HSM Thales Luna devices that are used for private key storage and
generation.</p>
<p>Note that you can create one HSM Thales Luna group in the Grid.</p>



<section id="function-calls">
<h2>Function Calls</h2>
<section id="refresh-hsm">
<a id="hsm-thaleslunagroup-refresh-hsm"></a><h3>refresh_hsm</h3>
<p>This function is used to synchronize the HSM Thales Luna configuration
of the HSM Thales Luna devices.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>results</strong> ( String. Valid values are: “PASSED”, “INACTIVE”, “FAILED” )
The result of the HSM synchronization operation.</p>
</section>
<section id="test-hsm-status">
<a id="hsm-thaleslunagroup-test-hsm-status"></a><h3>test_hsm_status</h3>
<p>This function is used to test and verify HSM Thales Luna functionallity
(key pair request, predefined blob signing) via the utilities of the
vendor.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>results</strong> ( String. Valid values are: “PASSED”, “INACTIVE”, “KEY_GEN”, “SIGNING” )
The result of the HSM status test operation.</p>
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>group_sn</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>hsm_version</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>pass_phrase</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>thalesluna</p></td>
<td><p>[struct]</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
