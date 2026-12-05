---
layout: "layouts/object.njk"
title: "db_objects : The DB Objects object."
objectName: "db_objects"
objectTitle: "The DB Objects object"
description: "The DB Objects object is used to search for changes in objects of the Infoblox Grid."
sourcePath: "objects/db_objects.html"
permalink: "/reference/objects/db-objects/index.html"
---

<span id="module-db_objects"></span><span id="db-objects-the-db-objects-object"></span>

<section id="note">
<h2>Note</h2>
<p>You must specify the parameter start_sequence_id for incremental sync
searches. Absence of start_sequence_id triggers reading records with
revision_id greater than zero. All object fields are returned when you
set all_object_types_supported_in_version search field, but do not specify
the _return_fields option.</p>
</section>

## Object reference

<p>References to db_objects are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the DB Objects object reference has the
following components:</p>
<blockquote><ul>
<li><p>The sequence id.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>db_objects/Li51c2VyX3Byb2ZpbGUkMjI:322:32</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/db_objects` | Collection query. Returns matching objects; request body is not used. |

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
<li><p>Read by object reference</p></li>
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
| [`last_sequence_id`](#field-last-sequence-id) | String. | Optional/conditional | Yes | No | No |
| [`object`](#field-object) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`object_type`](#field-object-type) | String. | Optional/conditional | Yes | No | No |
| [`unique_id`](#field-unique-id) | String. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-last-sequence-id">
<span id="last-sequence-id"></span><span id="db-objects-last-sequence-id"></span><span id="db_objects.last_sequence_id"></span>

<h3 id="field-last-sequence-id"><code>last_sequence_id</code></h3>

<p>The last returned sequence ID.</p>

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

<p>The last_sequence_id is part of the base object.</p>
<p>The last_sequence_id cannot be updated.</p>
<p>last_sequence_id cannot be written.</p></div>

#### last_sequence_id examples

<div class="field-examples" data-field-example="field-last-sequence-id">

Response field example:

```json
{
  "_ref": "db_objects/<object-reference>",
  "last_sequence_id": "<last_sequence_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-object">
<span id="object"></span><span id="db-objects-object"></span><span id="db_objects.object"></span>

<h3 id="field-object"><code>object</code></h3>

<p>The record object when supported by WAPI. Otherwise, the value is
“None”.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The object is part of the base object.</p>
<p>The object cannot be updated.</p>
<p>object cannot be written.</p></div>

#### object examples

<div class="field-examples" data-field-example="field-object">

Response field example:

```json
{
  "_ref": "db_objects/<object-reference>",
  "object": "<object>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-object-type">
<span id="object-type"></span><span id="db-objects-object-type"></span><span id="db_objects.object_type"></span>

<h3 id="field-object-type"><code>object_type</code></h3>

<p>The object type. This is undefined if the object is not supported.</p>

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

<p>The object_type is part of the base object.</p>
<p>The object_type cannot be updated.</p>
<p>object_type cannot be written.</p></div>

#### object_type examples

<div class="field-examples" data-field-example="field-object-type">

Response field example:

```json
{
  "_ref": "db_objects/<object-reference>",
  "object_type": "<object_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-unique-id">
<span id="unique-id"></span><span id="db-objects-unique-id"></span><span id="db_objects.unique_id"></span>

<h3 id="field-unique-id"><code>unique_id</code></h3>

<p>The unique ID of the requested object.</p>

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

<p>The unique_id is part of the base object.</p>
<p>The unique_id cannot be updated.</p>
<p>unique_id cannot be written.</p></div>

#### unique_id examples

<div class="field-examples" data-field-example="field-unique-id">

Response field example:

```json
{
  "_ref": "db_objects/<object-reference>",
  "unique_id": "<unique_id>"
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`all_object_types_supported_in_version`](#field-all-object-types-supported-in-version) | String. Valid values are: 2.13.7 2.5 2.7 | Search-only | No | No | Yes |
| [`exclude_deleted`](#field-exclude-deleted) | Bool. | Search-only | No | No | Yes |
| [`object_types`](#field-object-types) | String. | Search-only | No | No | Yes |
| [`start_sequence_id`](#field-start-sequence-id) | String. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-all-object-types-supported-in-version">
<span id="all-object-types-supported-in-version"></span><span id="db-objects-all-object-types-supported-in-version"></span><span id="db_objects.all_object_types_supported_in_version"></span>

<h3 id="field-all-object-types-supported-in-version"><code>all_object_types_supported_in_version</code></h3>

<p>You can use this search parameter to search for all objects supported
in the specified WAPI. You must specify only one of the following
search parameters: object_types, all_object_types_supported_in_version.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: 2.13.7 2.5 2.7 |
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

<p>all_object_types_supported_in_version is a search-only field.</p></div>

#### all_object_types_supported_in_version examples

<div class="field-examples" data-field-example="field-all-object-types-supported-in-version">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/db_objects?all_object_types_supported_in_version=%3Call_object_types_supported_in_version%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-exclude-deleted">
<span id="exclude-deleted"></span><span id="db-objects-exclude-deleted"></span><span id="db_objects.exclude_deleted"></span>

<h3 id="field-exclude-deleted"><code>exclude_deleted</code></h3>

<p>Determines whether deleted objects must be excluded or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>exclude_deleted is a search-only field.</p></div>

#### exclude_deleted examples

<div class="field-examples" data-field-example="field-exclude-deleted">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/db_objects?exclude_deleted=%3Cexclude_deleted%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-object-types">
<span id="object-types"></span><span id="db-objects-object-types"></span><span id="db_objects.object_types"></span>

<h3 id="field-object-types"><code>object_types</code></h3>

<p>The object types to search for. You must specify only one
of the following search parameters: object_types,
all_object_types_supported_in_version.</p>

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

<p>object_types is a search-only field.</p></div>

#### object_types examples

<div class="field-examples" data-field-example="field-object-types">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/db_objects?object_types=%3Cobject_types%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-start-sequence-id">
<span id="start-sequence-id"></span><span id="db-objects-start-sequence-id"></span><span id="db_objects.start_sequence_id"></span>

<h3 id="field-start-sequence-id"><code>start_sequence_id</code></h3>

<p>The start sequence ID to search for.</p>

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

<p>start_sequence_id is a search-only field.</p></div>

#### start_sequence_id examples

<div class="field-examples" data-field-example="field-start-sequence-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/db_objects?start_sequence_id=%3Cstart_sequence_id%3E
```

</div>

</section>

## Examples


### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-75-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-75-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-75-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-75-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-75-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-75-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-75-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-75-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-75-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-75-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-75-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-75-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-75-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/db_objects?_return_fields=last_sequence_id%2Cobject%2Cobject_type%2Cunique_id&_max_results=25"
```

</div>
<div id="tabs-75-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/db_objects?_return_fields=last_sequence_id%2Cobject%2Cobject_type%2Cunique_id&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-75-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-python-tab" data-language="python">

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
    "db_objects",
    params={"_return_fields": "last_sequence_id,object,object_type,unique_id", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-75-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/db_objects?_return_fields=last_sequence_id%2Cobject%2Cobject_type%2Cunique_id&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-75-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-go-tab" data-language="go">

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

    object := newWAPIObject("db_objects", []string{"last_sequence_id", "object", "object_type", "unique_id"}, nil)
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
<div id="tabs-75-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-75-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/db_objects", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "last_sequence_id,object,object_type,unique_id"), ("_max_results", "25")])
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
    "_ref": "db_objects/<object-reference>",
    "last_sequence_id": "<last_sequence_id>"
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

The legacy reference does not support standard object-reference read, update, or delete operations for this object. Use the documented collection query, search-only, or request-body behavior instead.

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
<tr class="row-even"><td><p>last_sequence_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>object</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>object_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>unique_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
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
<tr class="row-even"><td><p>all_object_types_supported_in_version</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>exclude_deleted</p></td>
<td><p>Bool</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>object_types</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>start_sequence_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
