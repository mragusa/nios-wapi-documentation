---
layout: "layouts/object.njk"
title: "snmpuser : SNMP user object."
objectName: "snmpuser"
objectTitle: "SNMP user object"
description: "This object contains information related to SNMPv3 users."
sourcePath: "objects/snmpuser.html"
permalink: "/reference/objects/snmpuser/index.html"
---

<span id="module-snmpuser"></span><span id="snmpuser-snmp-user-object"></span>

## Object reference

<p>References to snmpuser are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/snmpuser` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/snmpuser` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `authentication_password`
- `authentication_protocol`
- `name`
- `privacy_password`
- `privacy_protocol`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`authentication_password`](#field-authentication-password) | String. | Required | No | Yes | No |
| [`authentication_protocol`](#field-authentication-protocol) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>MD5</p></li> <li><p>NONE</p></li> <li><p>SHA</p></li> </ul> </dd> </dl> | Required | Yes | Yes | No |
| [`comment`](#field-comment) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`privacy_password`](#field-privacy-password) | String. | Required | No | Yes | No |
| [`privacy_protocol`](#field-privacy-protocol) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AES</p></li> <li><p>DES</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> | Required | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-authentication-password">
<span id="authentication-password"></span><span id="snmpuser-authentication-password"></span><span id="snmpuser.authentication_password"></span>

<h3 id="field-authentication-password"><code>authentication_password</code></h3>

<p>Determines an authentication password for the user.
This is a write-only attribute.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>Password for Authentication is required when Authentication protocol is set.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>authentication_password is not readable.</p></div>

#### authentication_password examples

<div class="field-examples" data-field-example="field-authentication-password">

Request body example:

```json
{
  "authentication_password": "<authentication_password>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-authentication-protocol">
<span id="authentication-protocol"></span><span id="snmpuser-authentication-protocol"></span><span id="snmpuser.authentication_protocol"></span>

<h3 id="field-authentication-protocol"><code>authentication_protocol</code></h3>

<p>The authentication protocol to be used for this user.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>MD5</p></li> <li><p>NONE</p></li> <li><p>SHA</p></li> </ul> </dd> </dl> |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### authentication_protocol examples

<div class="field-examples" data-field-example="field-authentication-protocol">

Request body example:

```json
{
  "authentication_protocol": "<authentication_protocol>"
}
```

Response field example:

```json
{
  "_ref": "snmpuser/<object-reference>",
  "authentication_protocol": "<authentication_protocol>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="snmpuser-comment"></span><span id="snmpuser.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>A descriptive comment for the SNMPv3 User.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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
GET https://<host>/wapi/v2.13.7/snmpuser?comment=%3Ccomment%3E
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
  "_ref": "snmpuser/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="snmpuser-disable"></span><span id="snmpuser.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines if SNMPv3 user is disabled or not.</p>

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



#### disable examples

<div class="field-examples" data-field-example="field-disable">

Request body example:

```json
{
  "disable": true
}
```

Response field example:

```json
{
  "_ref": "snmpuser/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="snmpuser-extattrs"></span><span id="snmpuser.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/snmpuser?extattrs=%3Cextattrs%3E
```

Request body example:

```json
{
  "extattrs": "<extattrs>"
}
```

Response field example:

```json
{
  "_ref": "snmpuser/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="snmpuser-name"></span><span id="snmpuser.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the user.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/snmpuser?name=%3Cname%3E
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
  "_ref": "snmpuser/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-privacy-password">
<span id="privacy-password"></span><span id="snmpuser-privacy-password"></span><span id="snmpuser.privacy_password"></span>

<h3 id="field-privacy-password"><code>privacy_password</code></h3>

<p>Determines a password for the privacy protocol.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>Password for Privacy is required when Privacy protocol is set.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>privacy_password is not readable.</p></div>

#### privacy_password examples

<div class="field-examples" data-field-example="field-privacy-password">

Request body example:

```json
{
  "privacy_password": "<privacy_password>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-privacy-protocol">
<span id="privacy-protocol"></span><span id="snmpuser-privacy-protocol"></span><span id="snmpuser.privacy_protocol"></span>

<h3 id="field-privacy-protocol"><code>privacy_protocol</code></h3>

<p>The privacy protocol to be used for this user.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AES</p></li> <li><p>DES</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### privacy_protocol examples

<div class="field-examples" data-field-example="field-privacy-protocol">

Request body example:

```json
{
  "privacy_protocol": "<privacy_protocol>"
}
```

Response field example:

```json
{
  "_ref": "snmpuser/<object-reference>",
  "privacy_protocol": "<privacy_protocol>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-740-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-740-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-740-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-740-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-740-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-740-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-740-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-740-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-740-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-740-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-740-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-740-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-740-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-740-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/snmpuser?_return_fields=comment%2Cname&_max_results=25"
```

</div>
<div id="tabs-740-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-740-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/snmpuser?_return_fields=comment%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-740-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-740-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/snmpuser"
params = {"_return_fields": "comment,name", "_max_results": 25}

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
<div id="tabs-740-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-740-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/snmpuser?_return_fields=comment%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-740-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-740-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/snmpuser"}
    query := endpoint.Query()
    query.Set("_return_fields", "comment,name")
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
<div id="tabs-740-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-740-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/snmpuser", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,name"), ("_max_results", "25")])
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
<button id="tabs-741-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-741-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-741-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-741-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-741-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-741-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-741-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-741-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-741-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-741-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-741-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-741-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-741-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-741-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "authentication_password": "<authentication_password>",   "authentication_protocol": "<authentication_protocol>",   "name": "<name>",   "privacy_password": "<privacy_password>",   "privacy_protocol": "<privacy_protocol>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/snmpuser"
```

</div>
<div id="tabs-741-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-741-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "authentication_password": "<authentication_password>",   "authentication_protocol": "<authentication_protocol>",   "name": "<name>",   "privacy_password": "<privacy_password>",   "privacy_protocol": "<privacy_protocol>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/snmpuser"
```

</div>
<div id="tabs-741-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-741-python-tab" data-language="python">

```python
import os
import requests

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "authentication_password": "<authentication_password>",
  "authentication_protocol": "<authentication_protocol>",
  "name": "<name>",
  "privacy_password": "<privacy_password>",
  "privacy_protocol": "<privacy_protocol>"
}

# Create requests target the object collection endpoint.
response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/snmpuser",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-741-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-741-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "authentication_password": "<authentication_password>",
  "authentication_protocol": "<authentication_protocol>",
  "name": "<name>",
  "privacy_password": "<privacy_password>",
  "privacy_protocol": "<privacy_protocol>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/snmpuser"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-741-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-741-go-tab" data-language="go">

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
  "authentication_password": "<authentication_password>",
  "authentication_protocol": "<authentication_protocol>",
  "name": "<name>",
  "privacy_password": "<privacy_password>",
  "privacy_protocol": "<privacy_protocol>"
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/snmpuser", bytes.NewReader(payload))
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
<div id="tabs-741-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-741-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/snmpuser", host);
    let payload: Value = serde_json::from_str(r#"{
  "authentication_password": "<authentication_password>",
  "authentication_protocol": "<authentication_protocol>",
  "name": "<name>",
  "privacy_password": "<privacy_password>",
  "privacy_protocol": "<privacy_protocol>"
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
<button id="tabs-742-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-742-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-742-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-742-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-742-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-742-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-742-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-742-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-742-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-742-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-742-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-742-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-742-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-742-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "authentication_password": "<authentication_password>",   "authentication_protocol": "<authentication_protocol>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-742-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-742-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "authentication_password": "<authentication_password>",   "authentication_protocol": "<authentication_protocol>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-742-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-742-python-tab" data-language="python">

```python
import os
import requests

# PUT requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search.
payload = {
  "authentication_password": "<authentication_password>",
  "authentication_protocol": "<authentication_protocol>"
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
<div id="tabs-742-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-742-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "authentication_password": "<authentication_password>",
  "authentication_protocol": "<authentication_protocol>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-742-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-742-go-tab" data-language="go">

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
  "authentication_password": "<authentication_password>",
  "authentication_protocol": "<authentication_protocol>"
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
<div id="tabs-742-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-742-rust-tab" data-language="rust">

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
  "authentication_password": "<authentication_password>",
  "authentication_protocol": "<authentication_protocol>"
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
<button id="tabs-743-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-743-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-743-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-743-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-743-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-743-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-743-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-743-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-743-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-743-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-743-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-743-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-743-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-743-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-743-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-743-bash-tab" data-language="bash">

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
<div id="tabs-743-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-743-python-tab" data-language="python">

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
<div id="tabs-743-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-743-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-743-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-743-go-tab" data-language="go">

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
<div id="tabs-743-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-743-rust-tab" data-language="rust">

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
    "_ref": "snmpuser/<object-reference>",
    "authentication_protocol": "<authentication_protocol>"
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
<tr class="row-even"><td><p>authentication_password</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>authentication_protocol</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>privacy_password</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>privacy_protocol</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
