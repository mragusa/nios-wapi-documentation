---
layout: "layouts/object.njk"
title: "dtc:allrecords : DTC AllRecords object."
objectName: "dtc:allrecords"
objectTitle: "DTC AllRecords object"
description: "The DTC AllRecords object is a read-only synthetic object used to retrieve records that belong to a particular DTC server."
sourcePath: "objects/dtc.allrecords.html"
permalink: "/reference/objects/dtc-allrecords/index.html"
---

<span id="module-dtc:allrecords"></span><span id="dtc-allrecords-dtc-allrecords-object"></span>

## Object reference

<p>References to dtc:allrecords are <a href="/getting-started/overview/#glossary-references">object references</a>.
The common <em>name</em> part of an allrecords object reference has the following
components:</p>
<blockquote><ul>
<li><p>The name of the DTC Server object with which the record is associated</p></li>
</ul>
</blockquote>
<p>In addition, corresponding NAPTR allrecord object reference contains
following components:</p>
<blockquote><ul>
<li><p>The order parameter of the record</p></li>
<li><p>The preference of the record</p></li>
<li><p>The replacement field of the record</p></li>
</ul>
</blockquote>
<p>Example: dtc:allrecords/ZG5zLmJpbmRfY25h:dtcserver/111/222/replacement</p>
<p>A (AAAA) allrecord object references contain following components:</p>
<blockquote><ul>
<li><p>The IPv4 (IPv6) address of the host</p></li>
</ul>
</blockquote>
<dl>
<dt>Example: dtc:allrecords/ZG5zLmJpbmRfY25h:dtcserver/10.0.0.1</dt><dd><p>dtc:allrecords/ZG5zLmJpbmRfY25h:dtcserver/2001:db8::1</p>
</dd>
</dl>
<p>CNAME allrecord object reference contains following components:</p>
<blockquote><ul>
<li><p>The canonical name of the host</p></li>
</ul>
</blockquote>
<p>Example: dtc:allrecords/ZG5zLmJpbmRfY25h:dtcserver/canonical.localdomain</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/dtc:allrecords` | Collection query. Returns matching objects; request body is not used. |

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
<li><p>Permissions</p></li>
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
| [`comment`](#field-comment) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | No | No |
| [`dtc_server`](#field-dtc-server) | String. | Optional/conditional | Yes | No | Yes |
| [`record`](#field-record) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`ttl`](#field-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`type`](#field-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ALL</p></li> <li><p>dtc:record:a</p></li> <li><p>dtc:record:aaaa</p></li> <li><p>dtc:record:cname</p></li> <li><p>dtc:record:naptr</p></li> <li><p>dtc:record:srv</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="dtc-allrecords-comment"></span><span id="dtc:allrecords.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The record comment.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p>
<p>The comment cannot be updated.</p>
<p>comment cannot be written.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:allrecords?comment=%3Ccomment%3E
```

Response field example:

```json
{
  "_ref": "dtc:allrecords/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="dtc-allrecords-disable"></span><span id="dtc:allrecords.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>The disable value determines if the record is disabled or not. “False”
means the record is enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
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
  "_ref": "dtc:allrecords/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dtc-server">
<span id="dtc-server"></span><span id="dtc-allrecords-dtc-server"></span><span id="dtc:allrecords.dtc_server"></span>

<h3 id="field-dtc-server"><code>dtc_server</code></h3>

<p>The name of the DTC Server object with which the record is associated.</p>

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

<p>The dtc_server is part of the base object.</p>
<p>The dtc_server cannot be updated.</p>
<p>dtc_server cannot be written.</p></div>

#### dtc_server examples

<div class="field-examples" data-field-example="field-dtc-server">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:allrecords?dtc_server=%3Cdtc_server%3E
```

Response field example:

```json
{
  "_ref": "dtc:allrecords/<object-reference>",
  "dtc_server": "<dtc_server>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-record">
<span id="record"></span><span id="dtc-allrecords-record"></span><span id="dtc:allrecords.record"></span>

<h3 id="field-record"><code>record</code></h3>

<p>The record object, if supported by the WAPI. Otherwise, the value is
“None”.</p>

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

<p>The record cannot be updated.</p>
<p>record cannot be written.</p></div>

#### record examples

<div class="field-examples" data-field-example="field-record">

Response field example:

```json
{
  "_ref": "dtc:allrecords/<object-reference>",
  "record": "<record>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ttl">
<span id="ttl"></span><span id="dtc-allrecords-ttl"></span><span id="dtc:allrecords.ttl"></span>

<h3 id="field-ttl"><code>ttl</code></h3>

<p>The TTL value of the record associated with the DTC AllRecords object.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ttl examples

<div class="field-examples" data-field-example="field-ttl">

Response field example:

```json
{
  "_ref": "dtc:allrecords/<object-reference>",
  "ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="dtc-allrecords-type"></span><span id="dtc:allrecords.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The record type. When searching for an unspecified record type, the
search is performed for all records. On retrieval, the appliance returns
“UNSUPPORTED” for unsupported records.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ALL</p></li> <li><p>dtc:record:a</p></li> <li><p>dtc:record:aaaa</p></li> <li><p>dtc:record:cname</p></li> <li><p>dtc:record:naptr</p></li> <li><p>dtc:record:srv</p></li> </ul> </dd> </dl> |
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
GET https://<host>/wapi/v2.13.7/dtc:allrecords?type=%3Ctype%3E
```

Response field example:

```json
{
  "_ref": "dtc:allrecords/<object-reference>",
  "type": "<type>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-128-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-128-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-128-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-128-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-128-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-128-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-128-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-128-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-128-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-128-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-128-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-128-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-128-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-128-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:allrecords?_return_fields=comment%2Cdtc_server%2Ctype&_max_results=25"
```

</div>
<div id="tabs-128-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-128-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:allrecords?_return_fields=comment%2Cdtc_server%2Ctype&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-128-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-128-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/dtc:allrecords"
params = {"_return_fields": "comment,dtc_server,type", "_max_results": 25}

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
<div id="tabs-128-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-128-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/dtc:allrecords?_return_fields=comment%2Cdtc_server%2Ctype&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-128-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-128-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/dtc:allrecords"}
    query := endpoint.Query()
    query.Set("_return_fields", "comment,dtc_server,type")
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
<div id="tabs-128-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-128-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc:allrecords", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,dtc_server,type"), ("_max_results", "25")])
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
    "_ref": "dtc:allrecords/<object-reference>",
    "comment": "<comment>"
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
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dtc_server</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>record</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
