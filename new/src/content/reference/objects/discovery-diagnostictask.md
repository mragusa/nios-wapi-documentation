---
layout: "layouts/object.njk"
title: "discovery:diagnostictask : The discovery diagnostic task object."
objectName: "discovery:diagnostictask"
objectTitle: "The discovery diagnostic task object"
description: "The object provides information about the discovery diagnostic task."
sourcePath: "objects/discovery.diagnostictask.html"
permalink: "/reference/objects/discovery-diagnostictask/index.html"
---

<span id="module-discovery:diagnostictask"></span><span id="discovery-diagnostictask-the-discovery-diagnostic-task-object"></span>

## Object reference

<p>References to discovery:diagnostictask are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of a discovery diagnostic task object reference has
the following components:</p>
<blockquote><ul>
<li><p>IP address of the discovery diagnostic task</p></li>
<li><p>Name of the network view</p></li>
</ul>
</blockquote>
<p>Example: discovery:diagnostictask/ZG5zLmJpbmRfY25h:12.0.30.4/default</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/discovery:diagnostictask` | Collection query. Returns matching objects; request body is not used. |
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
| [`community_string`](#field-community-string) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`debug_snmp`](#field-debug-snmp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`force_test`](#field-force-test) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ip_address`](#field-ip-address) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`network_view`](#field-network-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`start_time`](#field-start-time) | Timestamp. | Optional/conditional | Yes | Yes | No |
| [`task_id`](#field-task-id) | String. | Optional/conditional | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-community-string">
<span id="community-string"></span><span id="discovery-diagnostictask-community-string"></span><span id="discovery:diagnostictask.community_string"></span>

<h3 id="field-community-string"><code>community_string</code></h3>

<p>The SNMP community string of the discovery diagnostic task.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### community_string examples

<div class="field-examples" data-field-example="field-community-string">

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "community_string": "<community_string>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-debug-snmp">
<span id="debug-snmp"></span><span id="discovery-diagnostictask-debug-snmp"></span><span id="discovery:diagnostictask.debug_snmp"></span>

<h3 id="field-debug-snmp"><code>debug_snmp</code></h3>

<p>The SNMP debug flag of the discovery diagnostic task.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### debug_snmp examples

<div class="field-examples" data-field-example="field-debug-snmp">

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "debug_snmp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-force-test">
<span id="force-test"></span><span id="discovery-diagnostictask-force-test"></span><span id="discovery:diagnostictask.force_test"></span>

<h3 id="field-force-test"><code>force_test</code></h3>

<p>The force test flag of the discovery diagnostic task.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### force_test examples

<div class="field-examples" data-field-example="field-force-test">

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "force_test": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ip-address">
<span id="ip-address"></span><span id="discovery-diagnostictask-ip-address"></span><span id="discovery:diagnostictask.ip_address"></span>

<h3 id="field-ip-address"><code>ip_address</code></h3>

<p>The IP address of the discovery diagnostic task.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ip_address is part of the base object.</p></div>

#### ip_address examples

<div class="field-examples" data-field-example="field-ip-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:diagnostictask?ip_address=%3Cip_address%3E
```

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "ip_address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="discovery-diagnostictask-network-view"></span><span id="discovery:diagnostictask.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The network view name of the discovery diagnostic task.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The network_view is part of the base object.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:diagnostictask?network_view=%3Cnetwork_view%3E
```

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-start-time">
<span id="start-time"></span><span id="discovery-diagnostictask-start-time"></span><span id="discovery:diagnostictask.start_time"></span>

<h3 id="field-start-time"><code>start_time</code></h3>

<p>The time when the discovery diagnostic task was started.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### start_time examples

<div class="field-examples" data-field-example="field-start-time">

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "start_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-task-id">
<span id="task-id"></span><span id="discovery-diagnostictask-task-id"></span><span id="discovery:diagnostictask.task_id"></span>

<h3 id="field-task-id"><code>task_id</code></h3>

<p>The ID of the discovery diagnostic task.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The task_id is part of the base object.</p></div>

#### task_id examples

<div class="field-examples" data-field-example="field-task-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discovery:diagnostictask?task_id=%3Ctask_id%3E
```

Response field example:

```json
{
  "_ref": "discovery:diagnostictask/<object-reference>",
  "task_id": "<task_id>"
}
```

</div>

</section>

## Examples


### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-111-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-111-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-111-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-111-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-111-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-111-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-111-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-111-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-111-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-111-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-111-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-111-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-111-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-111-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:diagnostictask?_return_fields=ip_address%2Cnetwork_view%2Ctask_id&_max_results=25"
```

</div>
<div id="tabs-111-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-111-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/discovery:diagnostictask?_return_fields=ip_address%2Cnetwork_view%2Ctask_id&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-111-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-111-python-tab" data-language="python">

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
    "discovery:diagnostictask",
    params={"_return_fields": "ip_address,network_view,task_id", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-111-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-111-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/discovery:diagnostictask?_return_fields=ip_address%2Cnetwork_view%2Ctask_id&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-111-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-111-go-tab" data-language="go">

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

    object := newWAPIObject("discovery:diagnostictask", []string{"ip_address", "network_view", "task_id"}, nil)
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
<div id="tabs-111-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-111-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/discovery:diagnostictask", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "ip_address,network_view,task_id"), ("_max_results", "25")])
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

The Search section for `ip_address` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/discovery:diagnostictask?ip_address%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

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
    "_ref": "discovery:diagnostictask/<object-reference>",
    "community_string": "<community_string>"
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
<tr class="row-even"><td><p>community_string</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>debug_snmp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>force_test</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ip_address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>start_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>task_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
