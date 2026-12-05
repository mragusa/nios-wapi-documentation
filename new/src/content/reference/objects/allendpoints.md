---
layout: "layouts/object.njk"
title: "allendpoints : All Endpoints object."
objectName: "allendpoints"
objectTitle: "All Endpoints object"
description: "The object provides information about all thrid-party servers configured on the Grid."
sourcePath: "objects/allendpoints.html"
permalink: "/reference/objects/allendpoints/index.html"
---

<span id="module-allendpoints"></span><span id="allendpoints-all-endpoints-object"></span>

## Object reference

<p>References to allendpoints are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of a Grid endpoint reference has the following
components:</p>
<blockquote><ul>
<li><p>name of the endpoint for DXL and RESTAPI endpoints or an address for the Cisco ISE endpoint</p></li>
</ul>
</blockquote>
<p>Example: allendpoints/ZG5zLm5ldHdvcmtfdmlldyQxMTk:10.0.0.10</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/allendpoints` | Collection query. Returns matching objects; request body is not used. |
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
| [`address`](#field-address) | String. | Optional/conditional | Yes | No | Yes |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | No | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | No | No |
| [`subscribing_member`](#field-subscribing-member) | String. | Optional/conditional | Yes | No | Yes |
| [`type`](#field-type) | String. Valid values are: TYPE_CISCO TYPE_DXL TYPE_RESTAPI | Optional/conditional | Yes | No | Yes |
| [`version`](#field-version) | String. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="allendpoints-address"></span><span id="allendpoints.address"></span>

<h3 id="field-address"><code>address</code></h3>

<p>The Grid endpoint <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a>
or <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> or Fully-Qualified Domain Name (FQDN).</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The address cannot be updated.</p>
<p>address cannot be written.</p></div>

#### address examples

<div class="field-examples" data-field-example="field-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/allendpoints?address=%3Caddress%3E
```

Response field example:

```json
{
  "_ref": "allendpoints/<object-reference>",
  "address": "192.0.2.10"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="allendpoints-comment"></span><span id="allendpoints.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The Grid endpoint descriptive comment.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment cannot be updated.</p>
<p>comment cannot be written.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/allendpoints?comment=%3Ccomment%3E
```

Response field example:

```json
{
  "_ref": "allendpoints/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="allendpoints-disable"></span><span id="allendpoints.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether a Grid endpoint is disabled or not.
When this is set to False, the Grid endpoint is enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The disable cannot be updated.</p>
<p>disable cannot be written.</p></div>

#### disable examples

<div class="field-examples" data-field-example="field-disable">

Response field example:

```json
{
  "_ref": "allendpoints/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subscribing-member">
<span id="subscribing-member"></span><span id="allendpoints-subscribing-member"></span><span id="allendpoints.subscribing_member"></span>

<h3 id="field-subscribing-member"><code>subscribing_member</code></h3>

<p>The name of the Grid Member object
that is serving Grid endpoint.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The subscribing_member cannot be updated.</p>
<p>subscribing_member cannot be written.</p></div>

#### subscribing_member examples

<div class="field-examples" data-field-example="field-subscribing-member">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/allendpoints?subscribing_member=%3Csubscribing_member%3E
```

Response field example:

```json
{
  "_ref": "allendpoints/<object-reference>",
  "subscribing_member": "<subscribing_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="allendpoints-type"></span><span id="allendpoints.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The Grid endpoint type.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: TYPE_CISCO TYPE_DXL TYPE_RESTAPI |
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

<p>The type cannot be updated.</p>
<p>type cannot be written.</p></div>

#### type examples

<div class="field-examples" data-field-example="field-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/allendpoints?type=%3Ctype%3E
```

Response field example:

```json
{
  "_ref": "allendpoints/<object-reference>",
  "type": "<type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-version">
<span id="version"></span><span id="allendpoints-version"></span><span id="allendpoints.version"></span>

<h3 id="field-version"><code>version</code></h3>

<p>The Grid endpoint version.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The version cannot be updated.</p>
<p>version cannot be written.</p></div>

#### version examples

<div class="field-examples" data-field-example="field-version">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/allendpoints?version=%3Cversion%3E
```

Response field example:

```json
{
  "_ref": "allendpoints/<object-reference>",
  "version": "<version>"
}
```

</div>

</section>

## Examples


### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-22-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-22-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-22-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-22-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-22-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-22-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-22-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-22-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-22-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-22-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-22-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-22-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-22-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-22-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/allendpoints?_return_fields=address%2Ccomment%2Cdisable%2Csubscribing_member&_max_results=25"
```

</div>
<div id="tabs-22-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-22-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/allendpoints?_return_fields=address%2Ccomment%2Cdisable%2Csubscribing_member&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-22-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-22-python-tab" data-language="python">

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
    "allendpoints",
    params={"_return_fields": "address,comment,disable,subscribing_member", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-22-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-22-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/allendpoints?_return_fields=address%2Ccomment%2Cdisable%2Csubscribing_member&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-22-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-22-go-tab" data-language="go">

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

    object := newWAPIObject("allendpoints", []string{"address", "comment", "disable", "subscribing_member"}, nil)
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
<div id="tabs-22-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-22-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/allendpoints", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "address,comment,disable,subscribing_member"), ("_max_results", "25")])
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

The Search section for `address` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/allendpoints?address%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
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
    "_ref": "allendpoints/<object-reference>",
    "address": "192.0.2.10"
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
<tr class="row-even"><td><p>address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>subscribing_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
