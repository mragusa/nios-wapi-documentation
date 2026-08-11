---
layout: "layouts/object.njk"
title: "grid:x509certificate : X509Certificate object."
objectName: "grid:x509certificate"
objectTitle: "X509Certificate object"
description: "In the X.509 system, a certification authority issues a certificate binding a public key to a particular distinguished name in the X.500 tradition, or to an alternative name such as an e-mail address or a DNS entry."
sourcePath: "objects/grid.x509certificate.html"
permalink: "/reference/objects/grid-x509certificate/index.html"
---

<span id="module-grid:x509certificate"></span><span id="grid-x509certificate-x509certificate-object"></span>

## Object reference

<p>References to grid:x509certificate are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the Grid x509certificate object reference has the
following components:</p>
<blockquote><ul>
<li><p>Serial number of Gird x509certificate</p></li>
</ul>
</blockquote>
<p>Example: grid:x509certificate/ZGldHdvcmtfdmlldyQxMTk:serialnum1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:x509certificate` | Collection query. Returns matching objects; request body is not used. |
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
| [`issuer`](#field-issuer) | String. | Optional/conditional | Yes | No | Yes |
| [`serial`](#field-serial) | String. | Optional/conditional | Yes | No | Yes |
| [`subject`](#field-subject) | String. | Optional/conditional | Yes | No | Yes |
| [`valid_not_after`](#field-valid-not-after) | Timestamp. | Optional/conditional | Yes | No | Yes |
| [`valid_not_before`](#field-valid-not-before) | Timestamp. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-issuer">
<span id="issuer"></span><span id="grid-x509certificate-issuer"></span><span id="grid:x509certificate.issuer"></span>

<h3 id="field-issuer"><code>issuer</code></h3>

<p>Certificate issuer.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The issuer is part of the base object.</p>
<p>The issuer cannot be updated.</p>
<p>issuer cannot be written.</p></div>

#### issuer examples

<div class="field-examples" data-field-example="field-issuer">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:x509certificate?issuer=%3Cissuer%3E
```

Response field example:

```json
{
  "_ref": "grid:x509certificate/<object-reference>",
  "issuer": "<issuer>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-serial">
<span id="serial"></span><span id="grid-x509certificate-serial"></span><span id="grid:x509certificate.serial"></span>

<h3 id="field-serial"><code>serial</code></h3>

<p>X509Certificate serial number.</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The serial is part of the base object.</p>
<p>The serial cannot be updated.</p>
<p>serial cannot be written.</p></div>

#### serial examples

<div class="field-examples" data-field-example="field-serial">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:x509certificate?serial=%3Cserial%3E
```

Response field example:

```json
{
  "_ref": "grid:x509certificate/<object-reference>",
  "serial": "<serial>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subject">
<span id="subject"></span><span id="grid-x509certificate-subject"></span><span id="grid:x509certificate.subject"></span>

<h3 id="field-subject"><code>subject</code></h3>

<p>A Distinguished Name that is made of multiple relative
distinguished names (RDNs).</p>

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
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The subject is part of the base object.</p>
<p>The subject cannot be updated.</p>
<p>subject cannot be written.</p></div>

#### subject examples

<div class="field-examples" data-field-example="field-subject">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:x509certificate?subject=%3Csubject%3E
```

Response field example:

```json
{
  "_ref": "grid:x509certificate/<object-reference>",
  "subject": "<subject>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-valid-not-after">
<span id="valid-not-after"></span><span id="grid-x509certificate-valid-not-after"></span><span id="grid:x509certificate.valid_not_after"></span>

<h3 id="field-valid-not-after"><code>valid_not_after</code></h3>

<p>Certificate expiry date.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The valid_not_after cannot be updated.</p>
<p>valid_not_after cannot be written.</p></div>

#### valid_not_after examples

<div class="field-examples" data-field-example="field-valid-not-after">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:x509certificate?valid_not_after=%3Cvalid_not_after%3E
```

Response field example:

```json
{
  "_ref": "grid:x509certificate/<object-reference>",
  "valid_not_after": "<valid_not_after>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-valid-not-before">
<span id="valid-not-before"></span><span id="grid-x509certificate-valid-not-before"></span><span id="grid:x509certificate.valid_not_before"></span>

<h3 id="field-valid-not-before"><code>valid_not_before</code></h3>

<p>Certificate validity start date.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The valid_not_before cannot be updated.</p>
<p>valid_not_before cannot be written.</p></div>

#### valid_not_before examples

<div class="field-examples" data-field-example="field-valid-not-before">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:x509certificate?valid_not_before=%3Cvalid_not_before%3E
```

Response field example:

```json
{
  "_ref": "grid:x509certificate/<object-reference>",
  "valid_not_before": "<valid_not_before>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-290-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-290-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-290-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-290-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-290-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-290-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-290-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-290-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-290-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-290-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-290-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-290-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-290-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-290-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:x509certificate?_return_fields=issuer%2Cserial%2Csubject&_max_results=25"
```

</div>
<div id="tabs-290-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-290-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:x509certificate?_return_fields=issuer%2Cserial%2Csubject&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-290-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-290-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/grid:x509certificate"
params = {"_return_fields": "issuer,serial,subject", "_max_results": 25}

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
<div id="tabs-290-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-290-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:x509certificate?_return_fields=issuer%2Cserial%2Csubject&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-290-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-290-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/grid:x509certificate"}
    query := endpoint.Query()
    query.Set("_return_fields", "issuer,serial,subject")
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
<div id="tabs-290-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-290-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:x509certificate", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "issuer,serial,subject"), ("_max_results", "25")])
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
    "_ref": "grid:x509certificate/<object-reference>",
    "issuer": "<issuer>"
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
<tr class="row-even"><td><p>issuer</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>serial</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>subject</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>valid_not_after</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>valid_not_before</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
</tbody>
</table>
</section>
