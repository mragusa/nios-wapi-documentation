---
layout: "layouts/object.njk"
title: "record:dtclbdn : DTC LBDN object."
objectName: "record:dtclbdn"
objectTitle: "DTC LBDN object"
description: "Load Balanced Domain Name (LBDN) is a Load balanced domain name record type, which is served by Infoblox Name Servers. LBDN is a qualified domain name associated with a specific service such as ftp.abc.com or www.abc.com. A LBDN record must be associated to a zone for which Infoblox is authoritative for. User may assign multiple “Resource Pools” to a LBDN record. User may also assign one or more DNS Distribution (Load balancing) methods an LBDN record. User must not be able to create multiple LBDNs for the same name."
sourcePath: "objects/record.dtclbdn.html"
permalink: "/reference/objects/record-dtclbdn/index.html"
---

<span id="module-record:dtclbdn"></span><span id="record-dtclbdn-dtc-lbdn-object"></span>

## Object reference

<p>References to record:dtclbdn are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of a DTC LBDN record object reference has the following
components:</p>
<blockquote><ul>
<li><p>Name of DTC LBDN record</p></li>
</ul>
</blockquote>
<p>Example:  record:dtclbdn/ZG5zLm5ldHdvcmtfdmlldyQxMTk:DTCLBDNRecord1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/record:dtclbdn` | Collection query. Returns matching objects; request body is not used. |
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

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | No | Yes |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`last_queried`](#field-last-queried) | Timestamp. | Optional/conditional | Yes | No | No |
| [`lbdn`](#field-lbdn) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`pattern`](#field-pattern) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`view`](#field-view) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`zone`](#field-zone) | String. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="record-dtclbdn-comment"></span><span id="record:dtclbdn.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The comment for the DTC LBDN record object; maximum 256 characters.</p>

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
GET https://<host>/wapi/v2.13.7/record:dtclbdn?comment=%3Ccomment%3E
```

Response field example:

```json
{
  "_ref": "record:dtclbdn/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="record-dtclbdn-disable"></span><span id="record:dtclbdn.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether the DTC LBDN is disabled or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>The disable cannot be updated.</p>
<p>disable cannot be written.</p></div>

#### disable examples

<div class="field-examples" data-field-example="field-disable">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:dtclbdn?disable=%3Cdisable%3E
```

Response field example:

```json
{
  "_ref": "record:dtclbdn/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="record-dtclbdn-extattrs"></span><span id="record:dtclbdn.extattrs"></span>

<h3 id="field-extattrs"><code>extattrs</code></h3>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/reference/extensible-attribute-reference/#extattrs-values">the following information</a>.</p>

| Attribute | Value |
|---|---|
| Type | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>For how to search extensible attributes, see <a href="/reference/extensible-attribute-reference/#extattrs-search">the following information</a>.</p></div>



#### extattrs examples

<div class="field-examples" data-field-example="field-extattrs">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:dtclbdn?extattrs=%3Cextattrs%3E
```

Response field example:

```json
{
  "_ref": "record:dtclbdn/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-queried">
<span id="last-queried"></span><span id="record-dtclbdn-last-queried"></span><span id="record:dtclbdn.last_queried"></span>

<h3 id="field-last-queried"><code>last_queried</code></h3>

<p>The time of the last DNS query in <a href="/reference/glossary/#glossary-epoch">Epoch seconds</a> format.</p>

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

<p>The last_queried cannot be updated.</p>
<p>last_queried cannot be written.</p></div>

#### last_queried examples

<div class="field-examples" data-field-example="field-last-queried">

Response field example:

```json
{
  "_ref": "record:dtclbdn/<object-reference>",
  "last_queried": "<last_queried>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-lbdn">
<span id="lbdn"></span><span id="record-dtclbdn-lbdn"></span><span id="record:dtclbdn.lbdn"></span>

<h3 id="field-lbdn"><code>lbdn</code></h3>

<p>The DTC LBDN object.</p>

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

<p>The lbdn cannot be updated.</p>
<p>lbdn cannot be written.</p></div>

#### lbdn examples

<div class="field-examples" data-field-example="field-lbdn">

Response field example:

```json
{
  "_ref": "record:dtclbdn/<object-reference>",
  "lbdn": "<lbdn>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="record-dtclbdn-name"></span><span id="record:dtclbdn.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The display name of the DTC LBDN record.</p>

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

<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:dtclbdn?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "record:dtclbdn/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pattern">
<span id="pattern"></span><span id="record-dtclbdn-pattern"></span><span id="record:dtclbdn.pattern"></span>

<h3 id="field-pattern"><code>pattern</code></h3>

<p>An FQDN pattern, LBDN wildcards can be used.</p>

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

<p>The pattern cannot be updated.</p>
<p>pattern cannot be written.</p></div>

#### pattern examples

<div class="field-examples" data-field-example="field-pattern">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:dtclbdn?pattern=%3Cpattern%3E
```

Response field example:

```json
{
  "_ref": "record:dtclbdn/<object-reference>",
  "pattern": "<pattern>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-view">
<span id="view"></span><span id="record-dtclbdn-view"></span><span id="record:dtclbdn.view"></span>

<h3 id="field-view"><code>view</code></h3>

<p>The name of the DNS View in which the record resides.</p>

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
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The view is part of the base object.</p>
<p>The view cannot be updated.</p>
<p>view cannot be written.</p></div>

#### view examples

<div class="field-examples" data-field-example="field-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:dtclbdn?view=%3Cview%3E
```

Response field example:

```json
{
  "_ref": "record:dtclbdn/<object-reference>",
  "view": "<view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone">
<span id="zone"></span><span id="record-dtclbdn-zone"></span><span id="record:dtclbdn.zone"></span>

<h3 id="field-zone"><code>zone</code></h3>

<p>The name of the zone in which the record resides.</p>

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

<p>The zone is part of the base object.</p>
<p>The zone cannot be updated.</p>
<p>zone cannot be written.</p></div>

#### zone examples

<div class="field-examples" data-field-example="field-zone">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:dtclbdn?zone=%3Czone%3E
```

Response field example:

```json
{
  "_ref": "record:dtclbdn/<object-reference>",
  "zone": "<zone>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-553-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-553-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-553-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-553-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-553-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-553-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-553-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-553-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-553-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-553-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-553-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-553-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-553-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-553-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:dtclbdn?_return_fields=comment%2Cname%2Cview%2Czone&_max_results=25"
```

</div>
<div id="tabs-553-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-553-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/record:dtclbdn?_return_fields=comment%2Cname%2Cview%2Czone&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-553-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-553-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/record:dtclbdn"
params = {"_return_fields": "comment,name,view,zone", "_max_results": 25}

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
<div id="tabs-553-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-553-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/record:dtclbdn?_return_fields=comment%2Cname%2Cview%2Czone&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-553-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-553-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/record:dtclbdn"}
    query := endpoint.Query()
    query.Set("_return_fields", "comment,name,view,zone")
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
<div id="tabs-553-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-553-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/record:dtclbdn", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,name,view,zone"), ("_max_results", "25")])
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
    "_ref": "record:dtclbdn/<object-reference>",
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
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>last_queried</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>lbdn</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>pattern</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
