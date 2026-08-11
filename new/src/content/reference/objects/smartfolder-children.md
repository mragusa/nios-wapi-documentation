---
layout: "layouts/object.njk"
title: "smartfolder:children : Smart Folder children object."
objectName: "smartfolder:children"
objectTitle: "Smart Folder children object"
description: "The Smart Folder children object is used to read the objects that are associated with either a Smart Folder (global or personal) or a set of queries that users can make without saving a Smart Folder object on the appliance."
sourcePath: "objects/smartfolder.children.html"
permalink: "/reference/objects/smartfolder-children/index.html"
---

<span id="module-smartfolder:children"></span><span id="smartfolder-children-smart-folder-children-object"></span>

## Object reference

<p>References to smartfolder:children are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the Smart Folder object reference has the following
components:</p>
<blockquote><ul>
<li><p>The ‘children’ string</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>smartfolder:children/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:children</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/smartfolder:children` | Collection query. Returns matching objects; request body is not used. |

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

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`resource`](#field-resource) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`value`](#field-value) | A/An <a href="/reference/structs/#struct-smartfolder-queryitemvalue">Smart Folder query item value structure</a> struct. | Optional/conditional | Yes | No | No |
| [`value_type`](#field-value-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>BOOLEAN</p></li> <li><p>DATE</p></li> <li><p>EMAIL</p></li> <li><p>ENUM</p></li> <li><p>INTEGER</p></li> <li><p>OBJTYPE</p></li> <li><p>STRING</p></li> <li><p>URL</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-resource">
<span id="resource"></span><span id="smartfolder-children-resource"></span><span id="smartfolder:children.resource"></span>

<h3 id="field-resource"><code>resource</code></h3>

<p>The object retuned by the Smart Folder query.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The resource is part of the base object.</p>
<p>The resource cannot be updated.</p>
<p>resource cannot be written.</p></div>

#### resource examples

<div class="field-examples" data-field-example="field-resource">

Response field example:

```json
{
  "_ref": "smartfolder:children/<object-reference>",
  "resource": "<resource>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-value">
<span id="value"></span><span id="smartfolder-children-value"></span><span id="smartfolder:children.value"></span>

<h3 id="field-value"><code>value</code></h3>

<p>The value returned by the Smart Folder query.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-smartfolder-queryitemvalue">Smart Folder query item value structure</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The value is part of the base object.</p>
<p>The value cannot be updated.</p>
<p>value cannot be written.</p></div>

#### value examples

<div class="field-examples" data-field-example="field-value">

Response field example:

```json
{
  "_ref": "smartfolder:children/<object-reference>",
  "value": {"value":"<value>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-value-type">
<span id="value-type"></span><span id="smartfolder-children-value-type"></span><span id="smartfolder:children.value_type"></span>

<h3 id="field-value-type"><code>value_type</code></h3>

<p>The type of the returned value.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>BOOLEAN</p></li> <li><p>DATE</p></li> <li><p>EMAIL</p></li> <li><p>ENUM</p></li> <li><p>INTEGER</p></li> <li><p>OBJTYPE</p></li> <li><p>STRING</p></li> <li><p>URL</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The value_type is part of the base object.</p>
<p>The value_type cannot be updated.</p>
<p>value_type cannot be written.</p></div>

#### value_type examples

<div class="field-examples" data-field-example="field-value-type">

Response field example:

```json
{
  "_ref": "smartfolder:children/<object-reference>",
  "value_type": true
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`group_by_values`](#field-group-by-values) | A/An <a href="/reference/structs/#struct-smartfolder-groupbyvalue">Smart Folder group by value structure</a> struct array. | Search-only | No | No | Yes |
| [`group_bys`](#field-group-bys) | A/An <a href="/reference/structs/#struct-smartfolder-groupby">Smart Folder group by structure</a> struct array. | Search-only | No | No | Yes |
| [`query_items`](#field-query-items) | A/An <a href="/reference/structs/#struct-smartfolder-queryitem">Smart Folder query item structure</a> struct array. | Search-only | No | No | Yes |
| [`smart_folder`](#field-smart-folder) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-group-by-values">
<span id="group-by-values"></span><span id="smartfolder-children-group-by-values"></span><span id="smartfolder:children.group_by_values"></span>

<h3 id="field-group-by-values"><code>group_by_values</code></h3>

<p>The Smart Folder query values groupping information.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-smartfolder-groupbyvalue">Smart Folder group by value structure</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>group_by_values is a search-only field.</p></div>

#### group_by_values examples

<div class="field-examples" data-field-example="field-group-by-values">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/smartfolder:children?group_by_values=%3Cgroup_by_values%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-group-bys">
<span id="group-bys"></span><span id="smartfolder-children-group-bys"></span><span id="smartfolder:children.group_bys"></span>

<h3 id="field-group-bys"><code>group_bys</code></h3>

<p>The Smart Folder query groupping information.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-smartfolder-groupby">Smart Folder group by structure</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>group_bys is a search-only field.</p></div>

#### group_bys examples

<div class="field-examples" data-field-example="field-group-bys">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/smartfolder:children?group_bys=%3Cgroup_bys%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-query-items">
<span id="query-items"></span><span id="smartfolder-children-query-items"></span><span id="smartfolder:children.query_items"></span>

<h3 id="field-query-items"><code>query_items</code></h3>

<p>The Smart Folder query parameters.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-smartfolder-queryitem">Smart Folder query item structure</a> struct array. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>query_items is a search-only field.</p></div>

#### query_items examples

<div class="field-examples" data-field-example="field-query-items">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/smartfolder:children?query_items=%3Cquery_items%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-smart-folder">
<span id="smart-folder"></span><span id="smartfolder-children-smart-folder"></span><span id="smartfolder:children.smart_folder"></span>

<h3 id="field-smart-folder"><code>smart_folder</code></h3>

<p>The reference to a global or a personal Smart Folder.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>smart_folder is a search-only field.</p></div>

#### smart_folder examples

<div class="field-examples" data-field-example="field-smart-folder">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/smartfolder:children?smart_folder=%3Csmart_folder%3E
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-731-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-731-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-731-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-731-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-731-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-731-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-731-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-731-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-731-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-731-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-731-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-731-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-731-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-731-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/smartfolder:children?_return_fields=resource%2Cvalue%2Cvalue_type&_max_results=25"
```

</div>
<div id="tabs-731-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-731-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/smartfolder:children?_return_fields=resource%2Cvalue%2Cvalue_type&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-731-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-731-python-tab" data-language="python">

```python
import os
import requests

# Read connection settings from the environment so credentials are not stored
# in the script. WAPI_HOST should be the Grid Manager hostname or IP address.
host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

# Use the object collection endpoint for searches and request only fields the
# example needs. Replace the WAPI version in the path if your Grid requires it.
url = f"https://{host}/wapi/v2.13.7/smartfolder:children"
params = {"_return_fields": "resource,value,value_type", "_max_results": 25}

response = requests.get(
    url,
    params=params,
    auth=(username, password),
    headers={"Accept": "application/json"},
    timeout=30,
)
# Raise an exception for HTTP errors before parsing the JSON response.
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-731-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-731-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/smartfolder:children?_return_fields=resource%2Cvalue%2Cvalue_type&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-731-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-731-go-tab" data-language="go">

```go
package main

import (
    "context"
    "encoding/json"
    "fmt"
    "net/http"
    "net/url"
    "os"
    "time"
)

func main() {
    host := os.Getenv("WAPI_HOST")
    username := os.Getenv("WAPI_USERNAME")
    password := os.Getenv("WAPI_PASSWORD")

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/smartfolder:children"}
    query := endpoint.Query()
    query.Set("_return_fields", "resource,value,value_type")
    query.Set("_max_results", "25")
    endpoint.RawQuery = query.Encode()

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint.String(), nil)
    if err != nil {
        panic(err)
    }
    req.SetBasicAuth(username, password)
    req.Header.Set("Accept", "application/json")

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer resp.Body.Close()
    if resp.StatusCode >= 300 {
        panic(fmt.Sprintf("WAPI request failed: %s", resp.Status))
    }

    var data any
    if err := json.NewDecoder(resp.Body).Decode(&data); err != nil {
        panic(err)
    }
    output, _ := json.MarshalIndent(data, "", "  ")
    fmt.Println(string(output))
}
```

</div>
<div id="tabs-731-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-731-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/smartfolder:children", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "resource,value,value_type"), ("_max_results", "25")])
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
    "_ref": "smartfolder:children/<object-reference>",
    "resource": "<resource>"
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
<tr class="row-even"><td><p>resource</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>value</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>value_type</p></td>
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
<tr class="row-even"><td><p>group_by_values</p></td>
<td><p>[struct]</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>group_bys</p></td>
<td><p>[struct]</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>query_items</p></td>
<td><p>[struct]</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>smart_folder</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
