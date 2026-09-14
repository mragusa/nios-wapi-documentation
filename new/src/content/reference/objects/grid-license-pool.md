---
layout: "layouts/object.njk"
title: "grid:license_pool : Grid License Pool object."
objectName: "grid:license_pool"
objectTitle: "Grid License Pool object"
description: "This object represents the Grid license pool."
sourcePath: "objects/grid.license_pool.html"
permalink: "/reference/objects/grid-license-pool/index.html"
---

<span id="module-grid:license_pool"></span><span id="grid-license-pool-grid-license-pool-object"></span>

## Object reference

<p>References to grid:license_pool are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Grid License Pool object reference has the following
components:</p>
<blockquote><ul>
<li><p>Type of License</p></li>
<li><p>Model of Appliance</p></li>
<li><p>License pool limit</p></li>
</ul>
</blockquote>
<p>Example: grid:license_pool/b25lLmxpY2Vuc2VfcG9vbCRkaGNwLjEw:DHCP/IB-VM-1410/100</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:license_pool` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`assigned`](#field-assigned) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`expiration_status`](#field-expiration-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DELETED</p></li> <li><p>EXPIRED</p></li> <li><p>EXPIRING_SOON</p></li> <li><p>EXPIRING_VERY_SOON</p></li> <li><p>NOT_EXPIRED</p></li> <li><p>PERMANENT</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`expiry_date`](#field-expiry-date) | Timestamp. | Optional/conditional | Yes | No | No |
| [`installed`](#field-installed) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`key`](#field-key) | String. | Optional/conditional | Yes | No | Yes |
| [`limit`](#field-limit) | String. | Optional/conditional | Yes | No | Yes |
| [`limit_context`](#field-limit-context) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>LEASES</p></li> <li><p>MODEL</p></li> <li><p>NONE</p></li> <li><p>TIER</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`model`](#field-model) | String. | Optional/conditional | Yes | No | Yes |
| [`subpools`](#field-subpools) | A/An <a href="/reference/structs/#struct-grid-licensesubpool">Licese sub-pool settings</a> struct array. | Optional/conditional | Yes | No | No |
| [`temp_assigned`](#field-temp-assigned) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`type`](#field-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANYCAST</p></li> <li><p>CLOUD</p></li> <li><p>CLOUD_API</p></li> <li><p>DCA</p></li> <li><p>DDI_TRIAL</p></li> <li><p>DHCP</p></li> <li><p>DISCOVERY</p></li> <li><p>DNS</p></li> <li><p>DNSQRW</p></li> <li><p>DNS_CACHE_ACCEL</p></li> <li><p>DTC</p></li> <li><p>FIREEYE</p></li> <li><p>FLEX_GRID_ACTIVATION</p></li> <li><p>FLEX_GRID_ACTIVATION_MS</p></li> <li><p>FREQ_CONTROL</p></li> <li><p>GRID</p></li> <li><p>GRID_MAINTENANCE</p></li> <li><p>IPAM</p></li> <li><p>IPAM_FREEWARE</p></li> <li><p>LDAP</p></li> <li><p>LOAD_BALANCER</p></li> <li><p>MGM</p></li> <li><p>MSMGMT</p></li> <li><p>NIOS</p></li> <li><p>NIOS_MAINTENANCE</p></li> <li><p>NTP</p></li> <li><p>OEM</p></li> <li><p>QRD</p></li> <li><p>REPORTING</p></li> <li><p>REPORTING_SUB</p></li> <li><p>RPZ</p></li> <li><p>SECURITY_ECOSYSTEM</p></li> <li><p>SW_TP</p></li> <li><p>TAE</p></li> <li><p>TFTP</p></li> <li><p>THREAT_INSIGHT</p></li> <li><p>TP</p></li> <li><p>TP_SUB</p></li> <li><p>VNIOS</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-assigned">
<span id="assigned"></span><span id="grid-license-pool-assigned"></span><span id="grid:license_pool.assigned"></span>

<h3 id="field-assigned"><code>assigned</code></h3>

<p>The number of dynamic licenses allocated to vNIOS appliances.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The assigned cannot be updated.</p>
<p>assigned cannot be written.</p></div>

#### assigned examples

<div class="field-examples" data-field-example="field-assigned">

Response field example:

```json
{
  "_ref": "grid:license_pool/<object-reference>",
  "assigned": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-expiration-status">
<span id="expiration-status"></span><span id="grid-license-pool-expiration-status"></span><span id="grid:license_pool.expiration_status"></span>

<h3 id="field-expiration-status"><code>expiration_status</code></h3>

<p>The license expiration status.</p>
<blockquote><ul>
<li><p>DELETED            - The temporary license has been deleted.</p></li>
<li><p>EXPIRED            - License/Pool has reached the expiry date.</p></li>
<li><p>EXPIRING_SOON      - License/Pool expires in 31-90 days.</p></li>
<li><p>EXPIRING_VERY_SOON - License/Pool expires in 30 days or earlier.</p></li>
<li><p>NOT_EXPIRED        - License/Pool has not expired.</p></li>
<li><p>PERMANENT          - License/Pool does not expire.</p></li>
</ul>
</blockquote>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DELETED</p></li> <li><p>EXPIRED</p></li> <li><p>EXPIRING_SOON</p></li> <li><p>EXPIRING_VERY_SOON</p></li> <li><p>NOT_EXPIRED</p></li> <li><p>PERMANENT</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The expiration_status cannot be updated.</p>
<p>expiration_status cannot be written.</p></div>

#### expiration_status examples

<div class="field-examples" data-field-example="field-expiration-status">

Response field example:

```json
{
  "_ref": "grid:license_pool/<object-reference>",
  "expiration_status": "<expiration_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-expiry-date">
<span id="expiry-date"></span><span id="grid-license-pool-expiry-date"></span><span id="grid:license_pool.expiry_date"></span>

<h3 id="field-expiry-date"><code>expiry_date</code></h3>

<p>The expiration timestamp of the license.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The expiry_date cannot be updated.</p>
<p>expiry_date cannot be written.</p></div>

#### expiry_date examples

<div class="field-examples" data-field-example="field-expiry-date">

Response field example:

```json
{
  "_ref": "grid:license_pool/<object-reference>",
  "expiry_date": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-installed">
<span id="installed"></span><span id="grid-license-pool-installed"></span><span id="grid:license_pool.installed"></span>

<h3 id="field-installed"><code>installed</code></h3>

<p>The total number of dynamic licenses allowed for this license pool.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The installed cannot be updated.</p>
<p>installed cannot be written.</p></div>

#### installed examples

<div class="field-examples" data-field-example="field-installed">

Response field example:

```json
{
  "_ref": "grid:license_pool/<object-reference>",
  "installed": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-key">
<span id="key"></span><span id="grid-license-pool-key"></span><span id="grid:license_pool.key"></span>

<h3 id="field-key"><code>key</code></h3>

<p>The license string for the license pool.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The key cannot be updated.</p>
<p>key cannot be written.</p></div>

#### key examples

<div class="field-examples" data-field-example="field-key">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:license_pool?key=%3Ckey%3E
```

Response field example:

```json
{
  "_ref": "grid:license_pool/<object-reference>",
  "key": "<key>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-limit">
<span id="limit"></span><span id="grid-license-pool-limit"></span><span id="grid:license_pool.limit"></span>

<h3 id="field-limit"><code>limit</code></h3>

<p>The limitation of dynamic license that can
be allocated from the license pool.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The limit cannot be updated.</p>
<p>limit cannot be written.</p></div>

#### limit examples

<div class="field-examples" data-field-example="field-limit">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:license_pool?limit=%3Climit%3E
```

Response field example:

```json
{
  "_ref": "grid:license_pool/<object-reference>",
  "limit": "<limit>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-limit-context">
<span id="limit-context"></span><span id="grid-license-pool-limit-context"></span><span id="grid:license_pool.limit_context"></span>

<h3 id="field-limit-context"><code>limit_context</code></h3>

<p>The license limit context.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>LEASES</p></li> <li><p>MODEL</p></li> <li><p>NONE</p></li> <li><p>TIER</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The limit_context cannot be updated.</p>
<p>limit_context cannot be written.</p></div>

#### limit_context examples

<div class="field-examples" data-field-example="field-limit-context">

Response field example:

```json
{
  "_ref": "grid:license_pool/<object-reference>",
  "limit_context": "<limit_context>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-model">
<span id="model"></span><span id="grid-license-pool-model"></span><span id="grid:license_pool.model"></span>

<h3 id="field-model"><code>model</code></h3>

<p>The supported vNIOS virtual appliance model.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The model cannot be updated.</p>
<p>model cannot be written.</p></div>

#### model examples

<div class="field-examples" data-field-example="field-model">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:license_pool?model=%3Cmodel%3E
```

Response field example:

```json
{
  "_ref": "grid:license_pool/<object-reference>",
  "model": "<model>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subpools">
<span id="subpools"></span><span id="grid-license-pool-subpools"></span><span id="grid:license_pool.subpools"></span>

<h3 id="field-subpools"><code>subpools</code></h3>

<p>The license pool subpools.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-grid-licensesubpool">Licese sub-pool settings</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The subpools cannot be updated.</p>
<p>subpools cannot be written.</p></div>

#### subpools examples

<div class="field-examples" data-field-example="field-subpools">

Response field example:

```json
{
  "_ref": "grid:license_pool/<object-reference>",
  "subpools": ["<subpools>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-temp-assigned">
<span id="temp-assigned"></span><span id="grid-license-pool-temp-assigned"></span><span id="grid:license_pool.temp_assigned"></span>

<h3 id="field-temp-assigned"><code>temp_assigned</code></h3>

<p>The total number of temporary dynamic licenses
allocated to vNIOS appliances.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The temp_assigned cannot be updated.</p>
<p>temp_assigned cannot be written.</p></div>

#### temp_assigned examples

<div class="field-examples" data-field-example="field-temp-assigned">

Response field example:

```json
{
  "_ref": "grid:license_pool/<object-reference>",
  "temp_assigned": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="grid-license-pool-type"></span><span id="grid:license_pool.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The license type.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANYCAST</p></li> <li><p>CLOUD</p></li> <li><p>CLOUD_API</p></li> <li><p>DCA</p></li> <li><p>DDI_TRIAL</p></li> <li><p>DHCP</p></li> <li><p>DISCOVERY</p></li> <li><p>DNS</p></li> <li><p>DNSQRW</p></li> <li><p>DNS_CACHE_ACCEL</p></li> <li><p>DTC</p></li> <li><p>FIREEYE</p></li> <li><p>FLEX_GRID_ACTIVATION</p></li> <li><p>FLEX_GRID_ACTIVATION_MS</p></li> <li><p>FREQ_CONTROL</p></li> <li><p>GRID</p></li> <li><p>GRID_MAINTENANCE</p></li> <li><p>IPAM</p></li> <li><p>IPAM_FREEWARE</p></li> <li><p>LDAP</p></li> <li><p>LOAD_BALANCER</p></li> <li><p>MGM</p></li> <li><p>MSMGMT</p></li> <li><p>NIOS</p></li> <li><p>NIOS_MAINTENANCE</p></li> <li><p>NTP</p></li> <li><p>OEM</p></li> <li><p>QRD</p></li> <li><p>REPORTING</p></li> <li><p>REPORTING_SUB</p></li> <li><p>RPZ</p></li> <li><p>SECURITY_ECOSYSTEM</p></li> <li><p>SW_TP</p></li> <li><p>TAE</p></li> <li><p>TFTP</p></li> <li><p>THREAT_INSIGHT</p></li> <li><p>TP</p></li> <li><p>TP_SUB</p></li> <li><p>VNIOS</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The type is part of the base object.</p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p></div>

#### type examples

<div class="field-examples" data-field-example="field-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:license_pool?type=%3Ctype%3E
```

Response field example:

```json
{
  "_ref": "grid:license_pool/<object-reference>",
  "type": "<type>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-273-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-273-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-273-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-273-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-273-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-273-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-273-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-273-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-273-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-273-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-273-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-273-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-273-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-273-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:license_pool?_return_fields=type&_max_results=25"
```

</div>
<div id="tabs-273-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-273-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Require connection settings at runtime instead of hard-coding credentials.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

# Search the collection endpoint and return a small field set.
response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:license_pool?_return_fields=type&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-273-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-273-python-tab" data-language="python">

```python
import os

from ibx_sdk.nios.gift import Gift

# Keep connection settings in the environment so credentials are not stored in
# the example. WAPI_HOST should be the Grid Manager hostname or IP address.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# Query the object collection and request only fields used by this example.
response = wapi.get(
    "grid:license_pool",
    params={"_return_fields": "type", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-273-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-273-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:license_pool?_return_fields=type&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-273-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-273-go-tab" data-language="go">

```go
package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func newWAPIObject(objectType string, returnFields []string, payload map[string]interface{}) *wapiObject {
    return &wapiObject{objectType: objectType, returnFields: returnFields, payload: payload}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{
        Scheme:  envDefault("WAPI_SCHEME", "https"),
        Host:    os.Getenv("WAPI_HOST"),
        Version: envDefault("WAPI_VERSION", "2.13.7"),
        Port:    envDefault("WAPI_PORT", "443"),
    }
    authConfig := ibclient.AuthConfig{
        Username: os.Getenv("WAPI_USERNAME"),
        Password: os.Getenv("WAPI_PASSWORD"),
    }
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    object := newWAPIObject("grid:license_pool", []string{"type"}, nil)
    query := ibclient.NewQueryParams(false, map[string]string{"_max_results": "25"})

    var result []map[string]interface{}
    err = conn.GetObject(object, "", query, &result)
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\n", result)
}
```

</div>
<div id="tabs-273-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-273-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:license_pool", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "type"), ("_max_results", "25")])
        .header("Accept", "application/json")
        .send()?
        .error_for_status()?;

    let body: Value = response.json()?;
    println!("{}", serde_json::to_string_pretty(&body)?);
    Ok(())
}
```

</div>
</div>

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "grid:license_pool/<object-reference>",
    "assigned": 10
  }
]
```

### Error guidance

| Status | Common Cause | Action |
|---|---|---|
| 400 | Invalid field, invalid search modifier, malformed JSON, or unsupported operation. | Check field names, required fields, and object restrictions. |
| 401 | Missing or incorrect credentials. | Verify authentication variables and account status. |
| 403 | User lacks permission for this object or operation. | Review WAPI user permissions. |
| 404 | Object reference was not found. | Search again and use the returned `_ref`. |
| 500 | Appliance-side failure. | Retry if safe and collect the returned error body for troubleshooting. |

### Pagination, filtering, and return fields

Use `_return_fields` to restrict fields, `_return_fields+` to add fields, `_max_results` to limit results, and `_paging=1&_return_as_object=1` for large result sets.

### Object reference handling

Object references are installation-specific. Search first, store the returned `_ref`, and use that value for read, update, or delete operations where those methods are documented above.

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
<tr class="row-even"><td><p>assigned</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>expiration_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>expiry_date</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>installed</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>key</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>limit</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>limit_context</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>model</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>subpools</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>temp_assigned</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
