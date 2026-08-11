---
layout: "layouts/object.njk"
title: "smartfolder:personal : Personal Smart Folder object."
objectName: "smartfolder:personal"
objectTitle: "Personal Smart Folder object"
description: "Smart Folders are used to organize your core network services data. Depending on your administrative roles and business needs, you can filter your data object types, names, extensible attributes and discovered data and then place the filtered results in a Smart Folder."
sourcePath: "objects/smartfolder.personal.html"
permalink: "/reference/objects/smartfolder-personal/index.html"
---

<span id="module-smartfolder:personal"></span><span id="smartfolder-personal-personal-smart-folder-object"></span>

## Object reference

<p>References to smartfolder:personal are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the personal Smart Folder object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the personal Smart Folder</p></li>
<li><p>Flag that indicates whether personal Smart Folder is a Global Smart         Folder shortcut</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>smartfolder:personal/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:SF1/false</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/smartfolder:personal` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/smartfolder:personal` | Create operation against the object collection. Request body contains writable fields. |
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
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `name`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`group_bys`](#field-group-bys) | A/An <a href="/reference/structs/#struct-smartfolder-groupby">Smart Folder group by structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`is_shortcut`](#field-is-shortcut) | Bool. | Optional/conditional | Yes | No | Yes |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`query_items`](#field-query-items) | A/An <a href="/reference/structs/#struct-smartfolder-queryitem">Smart Folder query item structure</a> struct array. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="smartfolder-personal-comment"></span><span id="smartfolder:personal.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The personal Smart Folder descriptive comment.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/smartfolder:personal?comment=%3Ccomment%3E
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
  "_ref": "smartfolder:personal/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-group-bys">
<span id="group-bys"></span><span id="smartfolder-personal-group-bys"></span><span id="smartfolder:personal.group_bys"></span>

<h3 id="field-group-bys"><code>group_bys</code></h3>

<p>The personal Smart Folder groupping rules.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-smartfolder-groupby">Smart Folder group by structure</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### group_bys examples

<div class="field-examples" data-field-example="field-group-bys">

Request body example:

```json
{
  "group_bys": ["<group_bys>"]
}
```

Response field example:

```json
{
  "_ref": "smartfolder:personal/<object-reference>",
  "group_bys": ["<group_bys>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-shortcut">
<span id="is-shortcut"></span><span id="smartfolder-personal-is-shortcut"></span><span id="smartfolder:personal.is_shortcut"></span>

<h3 id="field-is-shortcut"><code>is_shortcut</code></h3>

<p>Determines whether the personal Smart Folder is a shortcut.</p>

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

<p>The is_shortcut is part of the base object.</p>
<p>The is_shortcut cannot be updated.</p>
<p>is_shortcut cannot be written.</p></div>

#### is_shortcut examples

<div class="field-examples" data-field-example="field-is-shortcut">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/smartfolder:personal?is_shortcut=%3Cis_shortcut%3E
```

Response field example:

```json
{
  "_ref": "smartfolder:personal/<object-reference>",
  "is_shortcut": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="smartfolder-personal-name"></span><span id="smartfolder:personal.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The personal Smart Folder name.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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
GET https://<host>/wapi/v2.13.7/smartfolder:personal?name=%3Cname%3E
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
  "_ref": "smartfolder:personal/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-query-items">
<span id="query-items"></span><span id="smartfolder-personal-query-items"></span><span id="smartfolder:personal.query_items"></span>

<h3 id="field-query-items"><code>query_items</code></h3>

<p>The personal Smart Folder filter queries.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-smartfolder-queryitem">Smart Folder query item structure</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>[ { &#39;field_type&#39;: &#39;NORMAL&#39;,
&#39;name&#39;: &#39;type&#39;,
&#39;op_match&#39;: True,
&#39;operator&#39;: &#39;EQ&#39;,
&#39;value&#39;: {&#39;value_string&#39;: &#39;Network/Zone/Range/Member&#39;},
&#39;value_type&#39;: &#39;ENUM&#39;}]
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### query_items examples

<div class="field-examples" data-field-example="field-query-items">

Request body example:

```json
{
  "query_items": ["<query_items>"]
}
```

Response field example:

```json
{
  "_ref": "smartfolder:personal/<object-reference>",
  "query_items": ["<query_items>"]
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="save-as">
<a id="smartfolder-personal-save-as"></a><h3>save_as</h3>
<p>This function is used to create a shortcut to a Personal Smart Folder
or to create a complete copy of the Personal Smart Folder and save it
either as another Personal Smart Folder or as a Global Smart Folder.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>global_flag</strong> ( Bool. )
Determines whether to save Smart Folder as Global Smart Folder.
The default value is “False”.</p>
<p><strong>is_shortcut</strong> ( Bool. )
Determines whether the complete copy of the Smart Folder will be
created or only a shortcut.
The default value is “False”.</p>
<p><strong>name</strong> ( String. )
The newly created Smart Folder name.
The default value is “None”.</p>
<p><strong>Output fields</strong></p>
<p><strong>result</strong> ( String. )
The resulting Smart Folder object.</p>
</section>
</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-736-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-736-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-736-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-736-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-736-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-736-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-736-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-736-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-736-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-736-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-736-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-736-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-736-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-736-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/smartfolder:personal?_return_fields=comment%2Cis_shortcut%2Cname&_max_results=25"
```

</div>
<div id="tabs-736-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-736-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/smartfolder:personal?_return_fields=comment%2Cis_shortcut%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-736-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-736-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/smartfolder:personal"
params = {"_return_fields": "comment,is_shortcut,name", "_max_results": 25}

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
<div id="tabs-736-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-736-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/smartfolder:personal?_return_fields=comment%2Cis_shortcut%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-736-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-736-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/smartfolder:personal"}
    query := endpoint.Query()
    query.Set("_return_fields", "comment,is_shortcut,name")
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
<div id="tabs-736-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-736-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/smartfolder:personal", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,is_shortcut,name"), ("_max_results", "25")])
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
<button id="tabs-737-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-737-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-737-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-737-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-737-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-737-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-737-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-737-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-737-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-737-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-737-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-737-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-737-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-737-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/smartfolder:personal"
```

</div>
<div id="tabs-737-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-737-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "name": "<name>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/smartfolder:personal"
```

</div>
<div id="tabs-737-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-737-python-tab" data-language="python">

```python
import os
import requests

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "name": "<name>"
}

# Create requests target the object collection endpoint.
response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/smartfolder:personal",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-737-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-737-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "name": "<name>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/smartfolder:personal"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-737-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-737-go-tab" data-language="go">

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
  "name": "<name>"
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/smartfolder:personal", bytes.NewReader(payload))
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
<div id="tabs-737-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-737-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/smartfolder:personal", host);
    let payload: Value = serde_json::from_str(r#"{
  "name": "<name>"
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
<button id="tabs-738-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-738-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-738-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-738-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-738-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-738-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-738-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-738-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-738-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-738-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-738-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-738-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-738-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-738-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "group_bys": ["<group_bys>"] }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-738-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-738-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "group_bys": ["<group_bys>"] }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-738-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-738-python-tab" data-language="python">

```python
import os
import requests

# PUT requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search.
payload = {
  "comment": "<comment>",
  "group_bys": ["<group_bys>"]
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
<div id="tabs-738-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-738-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "group_bys": ["<group_bys>"]
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-738-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-738-go-tab" data-language="go">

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
  "group_bys": ["<group_bys>"]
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
<div id="tabs-738-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-738-rust-tab" data-language="rust">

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
  "group_bys": ["<group_bys>"]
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
<button id="tabs-739-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-739-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-739-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-739-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-739-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-739-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-739-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-739-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-739-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-739-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-739-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-739-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-739-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-739-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-739-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-739-bash-tab" data-language="bash">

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
<div id="tabs-739-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-739-python-tab" data-language="python">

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
<div id="tabs-739-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-739-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-739-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-739-go-tab" data-language="go">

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
<div id="tabs-739-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-739-rust-tab" data-language="rust">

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
    "_ref": "smartfolder:personal/<object-reference>",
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
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>group_bys</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_shortcut</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>query_items</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
