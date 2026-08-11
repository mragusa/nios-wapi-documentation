---
layout: "layouts/object.njk"
title: "parentalcontrol:avp : The parental control AVP object."
objectName: "parentalcontrol:avp"
objectTitle: "The parental control AVP object"
description: "The accounting attribute value pair object is used to extract accounting information from accounting protocols logs."
sourcePath: "objects/parentalcontrol.avp.html"
permalink: "/reference/objects/parentalcontrol-avp/index.html"
---

<span id="module-parentalcontrol:avp"></span><span id="parentalcontrol-avp-the-parental-control-avp-object"></span>

## Object reference

<p>References to parentalcontrol:avp are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the parentalcontrol:avp object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the AVP.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>parentalcontrol:avp/
b25lLmltY19hY2NvdW50aW5nX2F2cCR0ZXRyYW5vZGU:tetranode</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/parentalcontrol:avp` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/parentalcontrol:avp` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `name`
- `type`
- `value_type`
- `vendor_id`
- `vendor_type`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`domain_types`](#field-domain-types) | <p>Enum values array.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANCILLARY</p></li> <li><p>IP_SPACE_DIS</p></li> <li><p>NAS_CONTEXT</p></li> <li><p>SUBS_ID</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`is_restricted`](#field-is-restricted) | Bool. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. | Required | Yes | Yes | Yes |
| [`type`](#field-type) | Unsigned integer. | Required | Yes | Yes | No |
| [`user_defined`](#field-user-defined) | Bool. | Optional/conditional | Yes | No | No |
| [`value_type`](#field-value-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>BYTE</p></li> <li><p>DATE</p></li> <li><p>INTEGER</p></li> <li><p>INTEGER64</p></li> <li><p>IPADDR</p></li> <li><p>IPV6ADDR</p></li> <li><p>IPV6IFID</p></li> <li><p>IPV6PREFIX</p></li> <li><p>OCTETS</p></li> <li><p>SHORT</p></li> <li><p>STRING</p></li> </ul> </dd> </dl> | Required | Yes | Yes | No |
| [`vendor_id`](#field-vendor-id) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`vendor_type`](#field-vendor-type) | Unsigned integer. | Required | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="parentalcontrol-avp-comment"></span><span id="parentalcontrol:avp.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The comment for the AVP.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:avp?comment=%3Ccomment%3E
```

Request body example:

```json
{
  "comment": "<comment>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-domain-types">
<span id="domain-types"></span><span id="parentalcontrol-avp-domain-types"></span><span id="parentalcontrol:avp.domain_types"></span>

<h3 id="field-domain-types"><code>domain_types</code></h3>

<p>The list of domains applicable to AVP.</p>

| Attribute | Value |
|---|---|
| Type | <p>Enum values array.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANCILLARY</p></li> <li><p>IP_SPACE_DIS</p></li> <li><p>NAS_CONTEXT</p></li> <li><p>SUBS_ID</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### domain_types examples

<div class="field-examples" data-field-example="field-domain-types">

Request body example:

```json
{
  "domain_types": ["<domain_types>"]
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "domain_types": ["<domain_types>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-restricted">
<span id="is-restricted"></span><span id="parentalcontrol-avp-is-restricted"></span><span id="parentalcontrol:avp.is_restricted"></span>

<h3 id="field-is-restricted"><code>is_restricted</code></h3>

<p>Determines if AVP is restricted to domains.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### is_restricted examples

<div class="field-examples" data-field-example="field-is-restricted">

Request body example:

```json
{
  "is_restricted": true
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "is_restricted": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="parentalcontrol-avp-name"></span><span id="parentalcontrol:avp.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of AVP.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:avp?name=%3Cname%3E
```

Request body example:

```json
{
  "name": "<name>"
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="parentalcontrol-avp-type"></span><span id="parentalcontrol:avp.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The type of AVP as per RFC 2865/2866.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The type is part of the base object.</p></div>

#### type examples

<div class="field-examples" data-field-example="field-type">

Request body example:

```json
{
  "type": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "type": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-user-defined">
<span id="user-defined"></span><span id="parentalcontrol-avp-user-defined"></span><span id="parentalcontrol:avp.user_defined"></span>

<h3 id="field-user-defined"><code>user_defined</code></h3>

<p>Determines if AVP was defined by user.</p>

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

<p>The user_defined cannot be updated.</p>
<p>user_defined cannot be written.</p></div>

#### user_defined examples

<div class="field-examples" data-field-example="field-user-defined">

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "user_defined": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-value-type">
<span id="value-type"></span><span id="parentalcontrol-avp-value-type"></span><span id="parentalcontrol:avp.value_type"></span>

<h3 id="field-value-type"><code>value_type</code></h3>

<p>The type of value.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>BYTE</p></li> <li><p>DATE</p></li> <li><p>INTEGER</p></li> <li><p>INTEGER64</p></li> <li><p>IPADDR</p></li> <li><p>IPV6ADDR</p></li> <li><p>IPV6IFID</p></li> <li><p>IPV6PREFIX</p></li> <li><p>OCTETS</p></li> <li><p>SHORT</p></li> <li><p>STRING</p></li> </ul> </dd> </dl> |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The value_type is part of the base object.</p></div>

#### value_type examples

<div class="field-examples" data-field-example="field-value-type">

Request body example:

```json
{
  "value_type": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "value_type": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vendor-id">
<span id="vendor-id"></span><span id="parentalcontrol-avp-vendor-id"></span><span id="parentalcontrol:avp.vendor_id"></span>

<h3 id="field-vendor-id"><code>vendor_id</code></h3>

<p>The vendor ID as per RFC 2865/2866.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify vendor_id when type is 26.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### vendor_id examples

<div class="field-examples" data-field-example="field-vendor-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:avp?vendor_id=%3Cvendor_id%3E
```

Request body example:

```json
{
  "vendor_id": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "vendor_id": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vendor-type">
<span id="vendor-type"></span><span id="parentalcontrol-avp-vendor-type"></span><span id="parentalcontrol:avp.vendor_type"></span>

<h3 id="field-vendor-type"><code>vendor_type</code></h3>

<p>The vendor type as per RFC 2865/2866.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify vendor_type when type is 26.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### vendor_type examples

<div class="field-examples" data-field-example="field-vendor-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/parentalcontrol:avp?vendor_type=%3Cvendor_type%3E
```

Request body example:

```json
{
  "vendor_type": 10
}
```

Response field example:

```json
{
  "_ref": "parentalcontrol:avp/<object-reference>",
  "vendor_type": 10
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-486-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-486-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-486-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-486-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-486-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-486-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-486-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-486-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-486-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-486-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-486-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-486-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-486-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-486-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:avp?_return_fields=name%2Ctype%2Cvalue_type&_max_results=25"
```

</div>
<div id="tabs-486-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-486-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:avp?_return_fields=name%2Ctype%2Cvalue_type&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-486-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-486-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/parentalcontrol:avp"
params = {"_return_fields": "name,type,value_type", "_max_results": 25}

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
<div id="tabs-486-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-486-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/parentalcontrol:avp?_return_fields=name%2Ctype%2Cvalue_type&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-486-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-486-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/parentalcontrol:avp"}
    query := endpoint.Query()
    query.Set("_return_fields", "name,type,value_type")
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
<div id="tabs-486-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-486-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/parentalcontrol:avp", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "name,type,value_type"), ("_max_results", "25")])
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

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-487-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-487-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-487-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-487-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-487-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-487-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-487-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-487-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-487-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-487-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-487-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-487-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-487-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-487-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "type": "<type>",   "value_type": "<value_type>",   "vendor_id": "<vendor_id>",   "vendor_type": "<vendor_type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:avp"
```

</div>
<div id="tabs-487-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-487-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "name": "<name>",   "type": "<type>",   "value_type": "<value_type>",   "vendor_id": "<vendor_id>",   "vendor_type": "<vendor_type>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/parentalcontrol:avp"
```

</div>
<div id="tabs-487-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-487-python-tab" data-language="python">

```python
import os
import requests

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "name": "<name>",
  "type": "<type>",
  "value_type": "<value_type>",
  "vendor_id": "<vendor_id>",
  "vendor_type": "<vendor_type>"
}

# Create requests target the object collection endpoint.
response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/parentalcontrol:avp",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-487-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-487-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "name": "<name>",
  "type": "<type>",
  "value_type": "<value_type>",
  "vendor_id": "<vendor_id>",
  "vendor_type": "<vendor_type>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/parentalcontrol:avp"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-487-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-487-go-tab" data-language="go">

```go
package main

import (
    "bytes"
    "context"
    "encoding/json"
    "fmt"
    "net/http"
    "os"
    "time"
)

func main() {
    host := os.Getenv("WAPI_HOST")
    username := os.Getenv("WAPI_USERNAME")
    password := os.Getenv("WAPI_PASSWORD")
    payload := []byte(`{
  "name": "<name>",
  "type": "<type>",
  "value_type": "<value_type>",
  "vendor_id": "<vendor_id>",
  "vendor_type": "<vendor_type>"
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/parentalcontrol:avp", bytes.NewReader(payload))
    if err != nil {
        panic(err)
    }
    req.SetBasicAuth(username, password)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Content-Type", "application/json")

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer resp.Body.Close()
    if resp.StatusCode >= 300 {
        panic(fmt.Sprintf("WAPI request failed: %s", resp.Status))
    }

    var data any
    if err := json.NewDecoder(resp.Body).Decode(&data); err == nil {
        output, _ := json.MarshalIndent(data, "", "  ")
        fmt.Println(string(output))
    }
}
```

</div>
<div id="tabs-487-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-487-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/parentalcontrol:avp", host);
    let payload: Value = serde_json::from_str(r#"{
  "name": "<name>",
  "type": "<type>",
  "value_type": "<value_type>",
  "vendor_id": "<vendor_id>",
  "vendor_type": "<vendor_type>"
}"#)?;

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .post(url)
        .basic_auth(username, Some(password))
        .header("Accept", "application/json")
        .json(&payload)
        .send()?
        .error_for_status()?;

    let body: Value = response.json().unwrap_or_else(|_| json!({}));
    println!("{}", serde_json::to_string_pretty(&body)?);
    Ok(())
}
```

</div>
</div>

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-488-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-488-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-488-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-488-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-488-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-488-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-488-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-488-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-488-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-488-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-488-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-488-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-488-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-488-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "domain_types": ["<domain_types>"] }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-488-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-488-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "domain_types": ["<domain_types>"] }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-488-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-488-python-tab" data-language="python">

```python
import os
import requests

# PUT requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search.
payload = {
  "comment": "<comment>",
  "domain_types": ["<domain_types>"]
}

response = requests.put(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/<object-reference>",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-488-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-488-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "domain_types": ["<domain_types>"]
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-488-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-488-go-tab" data-language="go">

```go
package main

import (
    "bytes"
    "context"
    "encoding/json"
    "fmt"
    "net/http"
    "os"
    "time"
)

func main() {
    host := os.Getenv("WAPI_HOST")
    username := os.Getenv("WAPI_USERNAME")
    password := os.Getenv("WAPI_PASSWORD")
    payload := []byte(`{
  "comment": "<comment>",
  "domain_types": ["<domain_types>"]
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPut, "https://"+host+"/wapi/v2.13.7/<object-reference>", bytes.NewReader(payload))
    if err != nil {
        panic(err)
    }
    req.SetBasicAuth(username, password)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Content-Type", "application/json")

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer resp.Body.Close()
    if resp.StatusCode >= 300 {
        panic(fmt.Sprintf("WAPI request failed: %s", resp.Status))
    }

    var data any
    if err := json.NewDecoder(resp.Body).Decode(&data); err == nil {
        output, _ := json.MarshalIndent(data, "", "  ")
        fmt.Println(string(output))
    }
}
```

</div>
<div id="tabs-488-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-488-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/<object-reference>", host);
    let payload: Value = serde_json::from_str(r#"{
  "comment": "<comment>",
  "domain_types": ["<domain_types>"]
}"#)?;

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .put(url)
        .basic_auth(username, Some(password))
        .header("Accept", "application/json")
        .json(&payload)
        .send()?
        .error_for_status()?;

    let body: Value = response.json().unwrap_or_else(|_| json!({}));
    println!("{}", serde_json::to_string_pretty(&body)?);
    Ok(())
}
```

</div>
</div>

### Delete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-489-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-489-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-489-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-489-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-489-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-489-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-489-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-489-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-489-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-489-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-489-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-489-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-489-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-489-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-489-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-489-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-489-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-489-python-tab" data-language="python">

```python
import os
import requests

# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
# Delete only references created or approved for your test workflow.
response = requests.delete(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/<object-reference>",
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.text)
```

</div>
<div id="tabs-489-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-489-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-489-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-489-go-tab" data-language="go">

```go
package main

import (
    "context"
    "fmt"
    "net/http"
    "os"
    "time"
)

func main() {
    host := os.Getenv("WAPI_HOST")
    username := os.Getenv("WAPI_USERNAME")
    password := os.Getenv("WAPI_PASSWORD")

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodDelete, "https://"+host+"/wapi/v2.13.7/<object-reference>", nil)
    if err != nil {
        panic(err)
    }
    req.SetBasicAuth(username, password)

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        panic(err)
    }
    defer resp.Body.Close()
    if resp.StatusCode >= 300 {
        panic(fmt.Sprintf("WAPI request failed: %s", resp.Status))
    }
}
```

</div>
<div id="tabs-489-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-489-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/<object-reference>", host);

    Client::builder()
        .timeout(Duration::from_secs(30))
        .build()?
        .delete(url)
        .basic_auth(username, Some(password))
        .send()?
        .error_for_status()?;

    Ok(())
}
```

</div>
</div>



## Usage guidance

### Success response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "parentalcontrol:avp/<object-reference>",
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
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>domain_types</p></td>
<td><p>[Enum]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_restricted</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>type</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>user_defined</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>value_type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vendor_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>vendor_type</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
