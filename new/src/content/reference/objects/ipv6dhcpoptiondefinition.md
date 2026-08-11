---
layout: "layouts/object.njk"
title: "ipv6dhcpoptiondefinition : DHCP IPv6 option definition object."
objectName: "ipv6dhcpoptiondefinition"
objectTitle: "DHCP IPv6 option definition object"
description: "An IPv6 option definition defines a DHCP IPv6 option within a specific IPv6 option space. A custom IPv6 option can be defined in the predefined DHCP IPv6 option space or in the user-defined vendor IPv6 option space. To define an IPv6 option, add the IPv6 option definition to the required IPv6 option space."
sourcePath: "objects/ipv6dhcpoptiondefinition.html"
permalink: "/reference/objects/ipv6dhcpoptiondefinition/index.html"
---

<span id="module-ipv6dhcpoptiondefinition"></span><span id="ipv6dhcpoptiondefinition-dhcp-ipv6-option-definition-object"></span>

## Object reference

<p>References to ipv6dhcpoptiondefinition are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the ipv6dhcpoptiondefinition object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the DHCP IPv6 option definition object.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>ipv6dhcpoptiondefinition/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:first</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/ipv6dhcpoptiondefinition` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/ipv6dhcpoptiondefinition` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `code`
- `name`
- `type`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`code`](#field-code) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`name`](#field-name) | String. | Required | Yes | Yes | Yes |
| [`space`](#field-space) | String. | Optional/conditional | Yes | Yes | Yes |
| [`type`](#field-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>16-bit signed integer</p></li> <li><p>16-bit unsigned integer</p></li> <li><p>32-bit signed integer</p></li> <li><p>32-bit unsigned integer</p></li> <li><p>8-bit signed integer</p></li> <li><p>8-bit unsigned integer</p></li> <li><p>8-bit unsigned integer (1,2,4,8)</p></li> <li><p>array of 16-bit integer</p></li> <li><p>array of 16-bit unsigned integer</p></li> <li><p>array of 32-bit integer</p></li> <li><p>array of 32-bit unsigned integer</p></li> <li><p>array of 8-bit integer</p></li> <li><p>array of 8-bit unsigned integer</p></li> <li><p>array of ip-address</p></li> <li><p>boolean</p></li> <li><p>boolean array of ip-address</p></li> <li><p>boolean-text</p></li> <li><p>domain-list</p></li> <li><p>domain-name</p></li> <li><p>ip-address</p></li> <li><p>string</p></li> <li><p>text</p></li> </ul> </dd> </dl> | Required | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-code">
<span id="code"></span><span id="ipv6dhcpoptiondefinition-code"></span><span id="ipv6dhcpoptiondefinition.code"></span>

<h3 id="field-code"><code>code</code></h3>

<p>The code of a DHCP IPv6 option definition object.
An option code number is used to identify the DHCP option.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The code is part of the base object.</p></div>

#### code examples

<div class="field-examples" data-field-example="field-code">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6dhcpoptiondefinition?code=%3Ccode%3E
```

Request body example:

```json
{
  "code": 10
}
```

Response field example:

```json
{
  "_ref": "ipv6dhcpoptiondefinition/<object-reference>",
  "code": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="ipv6dhcpoptiondefinition-name"></span><span id="ipv6dhcpoptiondefinition.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of a DHCP IPv6 option definition object.</p>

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
GET https://<host>/wapi/v2.13.7/ipv6dhcpoptiondefinition?name=%3Cname%3E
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
  "_ref": "ipv6dhcpoptiondefinition/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-space">
<span id="space"></span><span id="ipv6dhcpoptiondefinition-space"></span><span id="ipv6dhcpoptiondefinition.space"></span>

<h3 id="field-space"><code>space</code></h3>

<p>The space of a DHCP option definition object.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | DHCPv6 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>DHCPv6</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### space examples

<div class="field-examples" data-field-example="field-space">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6dhcpoptiondefinition?space=%3Cspace%3E
```

Request body example:

```json
{
  "space": "<space>"
}
```

Response field example:

```json
{
  "_ref": "ipv6dhcpoptiondefinition/<object-reference>",
  "space": "<space>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="ipv6dhcpoptiondefinition-type"></span><span id="ipv6dhcpoptiondefinition.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The data type of the Grid DHCP IPv6 option.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>16-bit signed integer</p></li> <li><p>16-bit unsigned integer</p></li> <li><p>32-bit signed integer</p></li> <li><p>32-bit unsigned integer</p></li> <li><p>8-bit signed integer</p></li> <li><p>8-bit unsigned integer</p></li> <li><p>8-bit unsigned integer (1,2,4,8)</p></li> <li><p>array of 16-bit integer</p></li> <li><p>array of 16-bit unsigned integer</p></li> <li><p>array of 32-bit integer</p></li> <li><p>array of 32-bit unsigned integer</p></li> <li><p>array of 8-bit integer</p></li> <li><p>array of 8-bit unsigned integer</p></li> <li><p>array of ip-address</p></li> <li><p>boolean</p></li> <li><p>boolean array of ip-address</p></li> <li><p>boolean-text</p></li> <li><p>domain-list</p></li> <li><p>domain-name</p></li> <li><p>ip-address</p></li> <li><p>string</p></li> <li><p>text</p></li> </ul> </dd> </dl> |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The type is part of the base object.</p></div>

#### type examples

<div class="field-examples" data-field-example="field-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6dhcpoptiondefinition?type=%3Ctype%3E
```

Request body example:

```json
{
  "type": true
}
```

Response field example:

```json
{
  "_ref": "ipv6dhcpoptiondefinition/<object-reference>",
  "type": true
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-314-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-314-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-314-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-314-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-314-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-314-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-314-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-314-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-314-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-314-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-314-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-314-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-314-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-314-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6dhcpoptiondefinition?_return_fields=code%2Cname%2Ctype&_max_results=25"
```

</div>
<div id="tabs-314-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-314-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6dhcpoptiondefinition?_return_fields=code%2Cname%2Ctype&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-314-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-314-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/ipv6dhcpoptiondefinition"
params = {"_return_fields": "code,name,type", "_max_results": 25}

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
<div id="tabs-314-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-314-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/ipv6dhcpoptiondefinition?_return_fields=code%2Cname%2Ctype&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-314-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-314-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/ipv6dhcpoptiondefinition"}
    query := endpoint.Query()
    query.Set("_return_fields", "code,name,type")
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
<div id="tabs-314-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-314-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/ipv6dhcpoptiondefinition", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "code,name,type"), ("_max_results", "25")])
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
<button id="tabs-315-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-315-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-315-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-315-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-315-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-315-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-315-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-315-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-315-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-315-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-315-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-315-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-315-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-315-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "code": "<code>",   "name": "<name>",   "type": "<type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6dhcpoptiondefinition"
```

</div>
<div id="tabs-315-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-315-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "code": "<code>",   "name": "<name>",   "type": "<type>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6dhcpoptiondefinition"
```

</div>
<div id="tabs-315-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-315-python-tab" data-language="python">

```python
import os
import requests

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "code": "<code>",
  "name": "<name>",
  "type": "<type>"
}

# Create requests target the object collection endpoint.
response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/ipv6dhcpoptiondefinition",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-315-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-315-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "code": "<code>",
  "name": "<name>",
  "type": "<type>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ipv6dhcpoptiondefinition"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-315-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-315-go-tab" data-language="go">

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
  "code": "<code>",
  "name": "<name>",
  "type": "<type>"
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/ipv6dhcpoptiondefinition", bytes.NewReader(payload))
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
<div id="tabs-315-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-315-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/ipv6dhcpoptiondefinition", host);
    let payload: Value = serde_json::from_str(r#"{
  "code": "<code>",
  "name": "<name>",
  "type": "<type>"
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
<button id="tabs-316-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-316-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-316-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-316-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-316-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-316-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-316-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-316-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-316-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-316-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-316-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-316-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-316-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-316-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "code": 10,   "name": "<name>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-316-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-316-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "code": 10,   "name": "<name>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-316-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-316-python-tab" data-language="python">

```python
import os
import requests

# PUT requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search.
payload = {
  "code": 10,
  "name": "<name>"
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
<div id="tabs-316-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-316-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "code": 10,
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-316-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-316-go-tab" data-language="go">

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
  "code": 10,
  "name": "<name>"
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
<div id="tabs-316-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-316-rust-tab" data-language="rust">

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
  "code": 10,
  "name": "<name>"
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
<button id="tabs-317-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-317-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-317-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-317-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-317-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-317-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-317-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-317-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-317-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-317-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-317-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-317-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-317-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-317-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-317-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-317-bash-tab" data-language="bash">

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
<div id="tabs-317-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-317-python-tab" data-language="python">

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
<div id="tabs-317-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-317-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-317-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-317-go-tab" data-language="go">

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
<div id="tabs-317-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-317-rust-tab" data-language="rust">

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
    "_ref": "ipv6dhcpoptiondefinition/<object-reference>",
    "code": 10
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
<tr class="row-even"><td><p>code</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>space</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
