---
layout: "layouts/object.njk"
title: "zone_auth_discrepancy : Zone discrepancy information object."
objectName: "zone_auth_discrepancy"
objectTitle: "Zone discrepancy information object"
description: "This object contains information about discrepancies found when performing a DNS integrity check for a zone."
sourcePath: "objects/zone_auth_discrepancy.html"
permalink: "/reference/objects/zone-auth-discrepancy/index.html"
---

<span id="module-zone_auth_discrepancy"></span><span id="zone-auth-discrepancy-zone-discrepancy-information-object"></span>

## Object reference

<p>References to zone_auth_discrepancy are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a DNS Auth Zone discrepancy object reference has the
following components:</p>
<blockquote><ul>
<li><p>The FQDN of the zone being checked.</p></li>
<li><p>The name of the view in which the zone being checked resides.</p></li>
</ul>
</blockquote>
<p>Example: zone_auth_discrepancy/ZG5zLmhvc3QkLl9kZWZhd3QuaDE:zone.com/default</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/zone_auth_discrepancy` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`description`](#field-description) | String. | Optional/conditional | Yes | No | No |
| [`severity`](#field-severity) | String. Valid values are: CRITICAL INFORMATIONAL NORMAL SEVERE WARNING | Optional/conditional | Yes | No | Yes |
| [`timestamp`](#field-timestamp) | Timestamp. | Optional/conditional | Yes | No | No |
| [`zone`](#field-zone) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-description">
<span id="description"></span><span id="zone-auth-discrepancy-description"></span><span id="zone_auth_discrepancy.description"></span>

<h3 id="field-description"><code>description</code></h3>

<p>Information about the discrepancy.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The description is part of the base object.</p>
<p>The description cannot be updated.</p>
<p>description cannot be written.</p></div>

#### description examples

<div class="field-examples" data-field-example="field-description">

Response field example:

```json
{
  "_ref": "zone_auth_discrepancy/<object-reference>",
  "description": "<description>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-severity">
<span id="severity"></span><span id="zone-auth-discrepancy-severity"></span><span id="zone_auth_discrepancy.severity"></span>

<h3 id="field-severity"><code>severity</code></h3>

<p>The severity of the discrepancy reported.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: CRITICAL INFORMATIONAL NORMAL SEVERE WARNING |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The severity is part of the base object.</p>
<p>The severity cannot be updated.</p>
<p>severity cannot be written.</p></div>

#### severity examples

<div class="field-examples" data-field-example="field-severity">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_auth_discrepancy?severity=%3Cseverity%3E
```

Response field example:

```json
{
  "_ref": "zone_auth_discrepancy/<object-reference>",
  "severity": "<severity>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-timestamp">
<span id="timestamp"></span><span id="zone-auth-discrepancy-timestamp"></span><span id="zone_auth_discrepancy.timestamp"></span>

<h3 id="field-timestamp"><code>timestamp</code></h3>

<p>The time when the DNS integrity check was last run for this zone.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The timestamp is part of the base object.</p>
<p>The timestamp cannot be updated.</p>
<p>timestamp cannot be written.</p></div>

#### timestamp examples

<div class="field-examples" data-field-example="field-timestamp">

Response field example:

```json
{
  "_ref": "zone_auth_discrepancy/<object-reference>",
  "timestamp": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone">
<span id="zone"></span><span id="zone-auth-discrepancy-zone"></span><span id="zone_auth_discrepancy.zone"></span>

<h3 id="field-zone"><code>zone</code></h3>

<p>The reference of the zone during a search. Otherwise, this is the zone
object of the zone to which the discrepancy refers.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The zone is part of the base object.</p>
<p>The zone cannot be updated.</p>
<p>zone cannot be written.</p></div>

#### zone examples

<div class="field-examples" data-field-example="field-zone">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_auth_discrepancy?zone=%3Czone%3E
```

Response field example:

```json
{
  "_ref": "zone_auth_discrepancy/<object-reference>",
  "zone": "<zone>"
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`fqdn`](#field-fqdn) | String. | Search-only | No | No | Yes |
| [`view`](#field-view) | String. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-fqdn">
<span id="fqdn"></span><span id="zone-auth-discrepancy-fqdn"></span><span id="zone_auth_discrepancy.fqdn"></span>

<h3 id="field-fqdn"><code>fqdn</code></h3>

<p>The FQDN of the zone to be searched.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>fqdn is a search-only field.</p></div>

#### fqdn examples

<div class="field-examples" data-field-example="field-fqdn">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_auth_discrepancy?fqdn=%3Cfqdn%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-view">
<span id="view"></span><span id="zone-auth-discrepancy-view"></span><span id="zone_auth_discrepancy.view"></span>

<h3 id="field-view"><code>view</code></h3>

<p>The name of the view in which the zone being searched resides. This
search parameter is invalid if specified without a FQDN.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>view is a search-only field.</p></div>

#### view examples

<div class="field-examples" data-field-example="field-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/zone_auth_discrepancy?view=%3Cview%3E
```

</div>

</section>

## Examples


### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-820-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-820-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-820-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-820-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-820-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-820-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-820-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-820-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-820-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-820-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-820-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-820-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-820-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-820-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_auth_discrepancy?_return_fields=description%2Cseverity%2Ctimestamp%2Czone&_max_results=25"
```

</div>
<div id="tabs-820-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-820-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/zone_auth_discrepancy?_return_fields=description%2Cseverity%2Ctimestamp%2Czone&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-820-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-820-python-tab" data-language="python">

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
    "zone_auth_discrepancy",
    params={"_return_fields": "description,severity,timestamp,zone", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-820-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-820-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/zone_auth_discrepancy?_return_fields=description%2Cseverity%2Ctimestamp%2Czone&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-820-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-820-go-tab" data-language="go">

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

    object := newWAPIObject("zone_auth_discrepancy", []string{"description", "severity", "timestamp", "zone"}, nil)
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
<div id="tabs-820-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-820-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/zone_auth_discrepancy", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "description,severity,timestamp,zone"), ("_max_results", "25")])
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

### Regular-expression search

Field capability evidence here is from the **WAPI 2.13.7 legacy source snapshot**; migration to 2.14 has not yet been validated. Per-field documented search modifiers are authoritative.

See [Search and inheritance](/getting-started/search-and-inheritance/) for shared guidance. A search may return multiple instances of this object type; it is not a cross-object-type search.

Never use regex as an unchecked mutation target. Review all results, verify each intended object's identity and permissions, and use its explicit `_ref` only for separately approved changes.

No regex-capable search field is established by this source snapshot.

Use the documented read/list example above to inspect this collection; no executable regex request is inferred.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects.

```json
[
  {
    "_ref": "zone_auth_discrepancy/<object-reference>",
    "description": "<description>"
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
<tr class="row-even"><td><p>description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>severity</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>timestamp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>zone</p></td>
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
<tr class="row-even"><td><p>fqdn</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
