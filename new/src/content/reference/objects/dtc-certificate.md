---
layout: "layouts/object.njk"
title: "dtc:certificate : DTC Certificate object."
objectName: "dtc:certificate"
objectTitle: "DTC Certificate object"
description: "These are DTC health monitor certificates."
sourcePath: "objects/dtc.certificate.html"
permalink: "/reference/objects/dtc-certificate/index.html"
---

<span id="module-dtc:certificate"></span><span id="dtc-certificate-dtc-certificate-object"></span>

## Object reference

<p>References to dtc:certificate are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the DTC Certificate object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of DTC Certificate</p></li>
</ul>
</blockquote>
<p>Example: dtc:certificate/ZG5zLm5ldHdvcmtfdmlldyQxMTk:DTCcert1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/dtc:certificate` | Collection query. Returns matching objects; request body is not used. |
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
| [`certificate`](#field-certificate) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`in_use`](#field-in-use) | Bool. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-certificate">
<span id="certificate"></span><span id="dtc-certificate-certificate"></span><span id="dtc:certificate.certificate"></span>

<h3 id="field-certificate"><code>certificate</code></h3>

<p>Reference to underlying X509Certificate.</p>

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

<p>The certificate cannot be updated.</p>
<p>certificate cannot be written.</p></div>

#### certificate examples

<div class="field-examples" data-field-example="field-certificate">

Response field example:

```json
{
  "_ref": "dtc:certificate/<object-reference>",
  "certificate": "<certificate>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-in-use">
<span id="in-use"></span><span id="dtc-certificate-in-use"></span><span id="dtc:certificate.in_use"></span>

<h3 id="field-in-use"><code>in_use</code></h3>

<p>Determines whether the certificate is in use or not.</p>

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

<p>The in_use cannot be updated.</p>
<p>in_use cannot be written.</p></div>

#### in_use examples

<div class="field-examples" data-field-example="field-in-use">

Response field example:

```json
{
  "_ref": "dtc:certificate/<object-reference>",
  "in_use": true
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`certificate.issuer`](#field-certificate-issuer) | String. | Search-only | No | No | Yes |
| [`certificate.serial`](#field-certificate-serial) | String. | Search-only | No | No | Yes |
| [`certificate.subject`](#field-certificate-subject) | String. | Search-only | No | No | Yes |
| [`certificate.valid_not_after`](#field-certificate-valid-not-after) | Timestamp. | Search-only | No | No | Yes |
| [`certificate.valid_not_before`](#field-certificate-valid-not-before) | Timestamp. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-certificate-issuer">
<span id="certificate-issuer"></span><span id="dtc-certificate-certificate-issuer"></span><span id="dtc:certificate.certificate.issuer"></span>

<h3 id="field-certificate-issuer"><code>certificate.issuer</code></h3>

<p>The issuer of the certificate to search for.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>certificate.issuer is a search-only field.</p></div>

#### certificate.issuer examples

<div class="field-examples" data-field-example="field-certificate-issuer">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:certificate?certificate.issuer=%3Ccertificate.issuer%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-certificate-serial">
<span id="certificate-serial"></span><span id="dtc-certificate-certificate-serial"></span><span id="dtc:certificate.certificate.serial"></span>

<h3 id="field-certificate-serial"><code>certificate.serial</code></h3>

<p>The serial number of the certificate to search for.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>certificate.serial is a search-only field.</p></div>

#### certificate.serial examples

<div class="field-examples" data-field-example="field-certificate-serial">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:certificate?certificate.serial=%3Ccertificate.serial%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-certificate-subject">
<span id="certificate-subject"></span><span id="dtc-certificate-certificate-subject"></span><span id="dtc:certificate.certificate.subject"></span>

<h3 id="field-certificate-subject"><code>certificate.subject</code></h3>

<p>The Distinguished Name of the certificate to search for.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>certificate.subject is a search-only field.</p></div>

#### certificate.subject examples

<div class="field-examples" data-field-example="field-certificate-subject">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:certificate?certificate.subject=%3Ccertificate.subject%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-certificate-valid-not-after">
<span id="certificate-valid-not-after"></span><span id="dtc-certificate-certificate-valid-not-after"></span><span id="dtc:certificate.certificate.valid_not_after"></span>

<h3 id="field-certificate-valid-not-after"><code>certificate.valid_not_after</code></h3>

<p>The expiry date of the certificate to search for.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>certificate.valid_not_after is a search-only field.</p></div>

#### certificate.valid_not_after examples

<div class="field-examples" data-field-example="field-certificate-valid-not-after">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:certificate?certificate.valid_not_after=%3Ccertificate.valid_not_after%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-certificate-valid-not-before">
<span id="certificate-valid-not-before"></span><span id="dtc-certificate-certificate-valid-not-before"></span><span id="dtc:certificate.certificate.valid_not_before"></span>

<h3 id="field-certificate-valid-not-before"><code>certificate.valid_not_before</code></h3>

<p>The validity start date of the certificate to search for.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>certificate.valid_not_before is a search-only field.</p></div>

#### certificate.valid_not_before examples

<div class="field-examples" data-field-example="field-certificate-valid-not-before">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:certificate?certificate.valid_not_before=%3Ccertificate.valid_not_before%3E
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-129-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-129-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-129-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-129-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-129-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-129-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-129-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-129-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-129-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-129-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-129-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-129-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-129-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-129-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:certificate?_return_fields=certificate%2Cin_use&_max_results=25"
```

</div>
<div id="tabs-129-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-129-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:certificate?_return_fields=certificate%2Cin_use&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-129-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-129-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/dtc:certificate"
params = {"_return_fields": "certificate,in_use", "_max_results": 25}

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
<div id="tabs-129-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-129-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/dtc:certificate?_return_fields=certificate%2Cin_use&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-129-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-129-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/dtc:certificate"}
    query := endpoint.Query()
    query.Set("_return_fields", "certificate,in_use")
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
<div id="tabs-129-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-129-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc:certificate", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "certificate,in_use"), ("_max_results", "25")])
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
    "_ref": "dtc:certificate/<object-reference>",
    "certificate": "<certificate>"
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
<tr class="row-even"><td><p>certificate</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>in_use</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>certificate.issuer</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>certificate.serial</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>certificate.subject</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>certificate.valid_not_after</p></td>
<td><p>Timestamp</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>certificate.valid_not_before</p></td>
<td><p>Timestamp</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
</tbody>
</table>
</section>
