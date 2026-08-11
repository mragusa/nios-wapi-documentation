---
layout: "layouts/object.njk"
title: "awsuser : AWS User object."
objectName: "awsuser"
objectTitle: "AWS User object"
description: "An AWS user object represents a specific access key and secret key pair credentials of an AWS user."
sourcePath: "objects/awsuser.html"
permalink: "/reference/objects/awsuser/index.html"
---

<span id="module-awsuser"></span><span id="awsuser-aws-user-object"></span>

## Object reference

<p>References to awsuser are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the name server group object reference has the
following components:</p>
<ul>
<li><p>Access key ID of the AWS user</p></li>
</ul>
<p>Example: awsuser/ZG5zLmJpbmRfY25h:AKIAIY5E3YKTIIDGJKKQ</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/awsuser` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/awsuser` | Create operation against the object collection. Request body contains writable fields. |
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

- `access_key_id`
- `account_id`
- `name`
- `secret_access_key`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`access_key_id`](#field-access-key-id) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`account_id`](#field-account-id) | String. | Required | Yes | Yes | Yes |
| [`govcloud_enabled`](#field-govcloud-enabled) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`last_used`](#field-last-used) | Timestamp. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String. | Required | Yes | Yes | Yes |
| [`nios_user_name`](#field-nios-user-name) | String. | Optional/conditional | Yes | Yes | Yes |
| [`secret_access_key`](#field-secret-access-key) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | No | Yes | No |
| [`status`](#field-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>SUCCESSFUL</p></li> <li><p>UNSUCCESSFUL</p></li> <li><p>UNUSED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-access-key-id">
<span id="access-key-id"></span><span id="awsuser-access-key-id"></span><span id="awsuser.access_key_id"></span>

<h3 id="field-access-key-id"><code>access_key_id</code></h3>

<p>The unique Access Key ID of this AWS user.
Maximum 255 characters.</p>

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
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The access_key_id is part of the base object.</p></div>

#### access_key_id examples

<div class="field-examples" data-field-example="field-access-key-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsuser?access_key_id=%3Caccess_key_id%3E
```

Request body example:

```json
{
  "access_key_id": "<access_key_id>"
}
```

Response field example:

```json
{
  "_ref": "awsuser/<object-reference>",
  "access_key_id": "<access_key_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-account-id">
<span id="account-id"></span><span id="awsuser-account-id"></span><span id="awsuser.account_id"></span>

<h3 id="field-account-id"><code>account_id</code></h3>

<p>The AWS Account ID of this AWS user.
Maximum 64 characters.</p>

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
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The account_id is part of the base object.</p></div>

#### account_id examples

<div class="field-examples" data-field-example="field-account-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsuser?account_id=%3Caccount_id%3E
```

Request body example:

```json
{
  "account_id": "<account_id>"
}
```

Response field example:

```json
{
  "_ref": "awsuser/<object-reference>",
  "account_id": "<account_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-govcloud-enabled">
<span id="govcloud-enabled"></span><span id="awsuser-govcloud-enabled"></span><span id="awsuser.govcloud_enabled"></span>

<h3 id="field-govcloud-enabled"><code>govcloud_enabled</code></h3>

<p>Indicates if gov cloud is enabled or disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The govcloud_enabled is part of the base object.</p></div>

#### govcloud_enabled examples

<div class="field-examples" data-field-example="field-govcloud-enabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsuser?govcloud_enabled=%3Cgovcloud_enabled%3E
```

Request body example:

```json
{
  "govcloud_enabled": true
}
```

Response field example:

```json
{
  "_ref": "awsuser/<object-reference>",
  "govcloud_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-used">
<span id="last-used"></span><span id="awsuser-last-used"></span><span id="awsuser.last_used"></span>

<h3 id="field-last-used"><code>last_used</code></h3>

<p>The timestamp when this AWS user credentials was last used.</p>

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

<p>The last_used cannot be updated.</p>
<p>last_used cannot be written.</p></div>

#### last_used examples

<div class="field-examples" data-field-example="field-last-used">

Response field example:

```json
{
  "_ref": "awsuser/<object-reference>",
  "last_used": "<last_used>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="awsuser-name"></span><span id="awsuser.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The AWS user name.
Maximum 64 characters.</p>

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
GET https://<host>/wapi/v2.13.7/awsuser?name=%3Cname%3E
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
  "_ref": "awsuser/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nios-user-name">
<span id="nios-user-name"></span><span id="awsuser-nios-user-name"></span><span id="awsuser.nios_user_name"></span>

<h3 id="field-nios-user-name"><code>nios_user_name</code></h3>

<p>The NIOS user name mapped to this AWS user.
Maximum 64 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### nios_user_name examples

<div class="field-examples" data-field-example="field-nios-user-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsuser?nios_user_name=%3Cnios_user_name%3E
```

Request body example:

```json
{
  "nios_user_name": "<nios_user_name>"
}
```

Response field example:

```json
{
  "_ref": "awsuser/<object-reference>",
  "nios_user_name": "<nios_user_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-secret-access-key">
<span id="secret-access-key"></span><span id="awsuser-secret-access-key"></span><span id="awsuser.secret_access_key"></span>

<h3 id="field-secret-access-key"><code>secret_access_key</code></h3>

<p>The Secret Access Key for the Access Key ID of this user.
Maximum 255 characters.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>secret_access_key is not readable.</p></div>

#### secret_access_key examples

<div class="field-examples" data-field-example="field-secret-access-key">

Request body example:

```json
{
  "secret_access_key": "<secret_access_key>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="awsuser-status"></span><span id="awsuser.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>Indicate the validity status of this AWS user.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>SUCCESSFUL</p></li> <li><p>UNSUCCESSFUL</p></li> <li><p>UNUSED</p></li> </ul> </dd> </dl> |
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

<p>The status cannot be updated.</p>
<p>status cannot be written.</p></div>

#### status examples

<div class="field-examples" data-field-example="field-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsuser?status=%3Cstatus%3E
```

Response field example:

```json
{
  "_ref": "awsuser/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-36-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-36-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-36-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-36-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-36-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-36-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-36-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-36-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-36-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-36-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-36-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-36-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-36-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-36-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsuser?_return_fields=access_key_id%2Caccount_id%2Cgovcloud_enabled%2Cname&_max_results=25"
```

</div>
<div id="tabs-36-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-36-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/awsuser?_return_fields=access_key_id%2Caccount_id%2Cgovcloud_enabled%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-36-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-36-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/awsuser"
params = {"_return_fields": "access_key_id,account_id,govcloud_enabled,name", "_max_results": 25}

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
<div id="tabs-36-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-36-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/awsuser?_return_fields=access_key_id%2Caccount_id%2Cgovcloud_enabled%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-36-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-36-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/awsuser"}
    query := endpoint.Query()
    query.Set("_return_fields", "access_key_id,account_id,govcloud_enabled,name")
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
<div id="tabs-36-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-36-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/awsuser", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "access_key_id,account_id,govcloud_enabled,name"), ("_max_results", "25")])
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
<button id="tabs-37-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-37-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-37-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-37-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-37-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-37-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-37-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-37-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-37-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-37-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-37-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-37-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-37-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-37-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "access_key_id": "<access_key_id>",   "account_id": "<account_id>",   "name": "<name>",   "secret_access_key": "<secret_access_key>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsuser"
```

</div>
<div id="tabs-37-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-37-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "access_key_id": "<access_key_id>",   "account_id": "<account_id>",   "name": "<name>",   "secret_access_key": "<secret_access_key>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsuser"
```

</div>
<div id="tabs-37-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-37-python-tab" data-language="python">

```python
import os
import requests

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>",
  "name": "<name>",
  "secret_access_key": "<secret_access_key>"
}

# Create requests target the object collection endpoint.
response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/awsuser",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-37-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-37-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>",
  "name": "<name>",
  "secret_access_key": "<secret_access_key>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/awsuser"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-37-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-37-go-tab" data-language="go">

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
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>",
  "name": "<name>",
  "secret_access_key": "<secret_access_key>"
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/awsuser", bytes.NewReader(payload))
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
<div id="tabs-37-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-37-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/awsuser", host);
    let payload: Value = serde_json::from_str(r#"{
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>",
  "name": "<name>",
  "secret_access_key": "<secret_access_key>"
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
<button id="tabs-38-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-38-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-38-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-38-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-38-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-38-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-38-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-38-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-38-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-38-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-38-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-38-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-38-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-38-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "access_key_id": "<access_key_id>",   "account_id": "<account_id>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-38-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-38-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "access_key_id": "<access_key_id>",   "account_id": "<account_id>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-38-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-38-python-tab" data-language="python">

```python
import os
import requests

# PUT requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search.
payload = {
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>"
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
<div id="tabs-38-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-38-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-38-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-38-go-tab" data-language="go">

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
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>"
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
<div id="tabs-38-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-38-rust-tab" data-language="rust">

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
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>"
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
<button id="tabs-39-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-39-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-39-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-39-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-39-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-39-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-39-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-39-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-39-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-39-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-39-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-39-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-39-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-39-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-39-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-39-bash-tab" data-language="bash">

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
<div id="tabs-39-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-39-python-tab" data-language="python">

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
<div id="tabs-39-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-39-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-39-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-39-go-tab" data-language="go">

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
<div id="tabs-39-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-39-rust-tab" data-language="rust">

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
    "_ref": "awsuser/<object-reference>",
    "access_key_id": "<access_key_id>"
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
<tr class="row-even"><td><p>access_key_id</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>account_id</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>govcloud_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>last_used</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>nios_user_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>secret_access_key</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
