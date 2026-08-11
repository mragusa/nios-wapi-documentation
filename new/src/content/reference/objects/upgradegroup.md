---
layout: "layouts/object.njk"
title: "upgradegroup : Upgrade group object."
objectName: "upgradegroup"
objectTitle: "Upgrade group object"
description: "To minimize the impact of Grid upgrades on system operations, you can organize members into upgrade groups and schedule their software distributions. The upgrade group object provides configuration of upgrade and software distribution for members included in the upgrade group."
sourcePath: "objects/upgradegroup.html"
permalink: "/reference/objects/upgradegroup/index.html"
---

<span id="module-upgradegroup"></span><span id="upgradegroup-upgrade-group-object"></span>

## Object reference

<p>References to upgradegroup are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the upgrade group object reference has
the following components:</p>
<blockquote><ul>
<li><p>The upgrade group name</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>upgradegroup/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:group1</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/upgradegroup` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/upgradegroup` | Create operation against the object collection. Request body contains writable fields. |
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

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`distribution_dependent_group`](#field-distribution-dependent-group) | String. | Optional/conditional | Yes | Yes | No |
| [`distribution_policy`](#field-distribution-policy) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>SEQUENTIALLY</p></li> <li><p>SIMULTANEOUSLY</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`distribution_time`](#field-distribution-time) | Timestamp. | Optional/conditional | Yes | Yes | No |
| [`members`](#field-members) | A/An <a href="/reference/structs/#struct-upgradegroup-member">Upgrade group member structure</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`time_zone`](#field-time-zone) | String. | Optional/conditional | Yes | No | No |
| [`upgrade_dependent_group`](#field-upgrade-dependent-group) | String. | Optional/conditional | Yes | Yes | No |
| [`upgrade_policy`](#field-upgrade-policy) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>SEQUENTIALLY</p></li> <li><p>SIMULTANEOUSLY</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`upgrade_time`](#field-upgrade-time) | Timestamp. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="upgradegroup-comment"></span><span id="upgradegroup.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The upgrade group descriptive comment.</p>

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
GET https://<host>/wapi/v2.13.7/upgradegroup?comment=%3Ccomment%3E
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
  "_ref": "upgradegroup/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-distribution-dependent-group">
<span id="distribution-dependent-group"></span><span id="upgradegroup-distribution-dependent-group"></span><span id="upgradegroup.distribution_dependent_group"></span>

<h3 id="field-distribution-dependent-group"><code>distribution_dependent_group</code></h3>

<p>The distribution dependent group name.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### distribution_dependent_group examples

<div class="field-examples" data-field-example="field-distribution-dependent-group">

Request body example:

```json
{
  "distribution_dependent_group": "<distribution_dependent_group>"
}
```

Response field example:

```json
{
  "_ref": "upgradegroup/<object-reference>",
  "distribution_dependent_group": "<distribution_dependent_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-distribution-policy">
<span id="distribution-policy"></span><span id="upgradegroup-distribution-policy"></span><span id="upgradegroup.distribution_policy"></span>

<h3 id="field-distribution-policy"><code>distribution_policy</code></h3>

<p>The distribution scheduling policy.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>SEQUENTIALLY</p></li> <li><p>SIMULTANEOUSLY</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | SIMULTANEOUSLY |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>SIMULTANEOUSLY</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### distribution_policy examples

<div class="field-examples" data-field-example="field-distribution-policy">

Request body example:

```json
{
  "distribution_policy": "<distribution_policy>"
}
```

Response field example:

```json
{
  "_ref": "upgradegroup/<object-reference>",
  "distribution_policy": "<distribution_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-distribution-time">
<span id="distribution-time"></span><span id="upgradegroup-distribution-time"></span><span id="upgradegroup.distribution_time"></span>

<h3 id="field-distribution-time"><code>distribution_time</code></h3>

<p>The time of the next scheduled distribution.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### distribution_time examples

<div class="field-examples" data-field-example="field-distribution-time">

Request body example:

```json
{
  "distribution_time": "2026-01-01T00:00:00Z"
}
```

Response field example:

```json
{
  "_ref": "upgradegroup/<object-reference>",
  "distribution_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-members">
<span id="members"></span><span id="upgradegroup-members"></span><span id="upgradegroup.members"></span>

<h3 id="field-members"><code>members</code></h3>

<p>The upgrade group members.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-upgradegroup-member">Upgrade group member structure</a> struct array. |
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



#### members examples

<div class="field-examples" data-field-example="field-members">

Request body example:

```json
{
  "members": ["<members>"]
}
```

Response field example:

```json
{
  "_ref": "upgradegroup/<object-reference>",
  "members": ["<members>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="upgradegroup-name"></span><span id="upgradegroup.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The upgrade group name.</p>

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
GET https://<host>/wapi/v2.13.7/upgradegroup?name=%3Cname%3E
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
  "_ref": "upgradegroup/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-time-zone">
<span id="time-zone"></span><span id="upgradegroup-time-zone"></span><span id="upgradegroup.time_zone"></span>

<h3 id="field-time-zone"><code>time_zone</code></h3>

<p>The time zone for scheduling operations.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The time_zone cannot be updated.</p>
<p>time_zone cannot be written.</p></div>

#### time_zone examples

<div class="field-examples" data-field-example="field-time-zone">

Response field example:

```json
{
  "_ref": "upgradegroup/<object-reference>",
  "time_zone": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upgrade-dependent-group">
<span id="upgrade-dependent-group"></span><span id="upgradegroup-upgrade-dependent-group"></span><span id="upgradegroup.upgrade_dependent_group"></span>

<h3 id="field-upgrade-dependent-group"><code>upgrade_dependent_group</code></h3>

<p>The upgrade dependent group name.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### upgrade_dependent_group examples

<div class="field-examples" data-field-example="field-upgrade-dependent-group">

Request body example:

```json
{
  "upgrade_dependent_group": "<upgrade_dependent_group>"
}
```

Response field example:

```json
{
  "_ref": "upgradegroup/<object-reference>",
  "upgrade_dependent_group": "<upgrade_dependent_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upgrade-policy">
<span id="upgrade-policy"></span><span id="upgradegroup-upgrade-policy"></span><span id="upgradegroup.upgrade_policy"></span>

<h3 id="field-upgrade-policy"><code>upgrade_policy</code></h3>

<p>The upgrade scheduling policy.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>SEQUENTIALLY</p></li> <li><p>SIMULTANEOUSLY</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | SEQUENTIALLY |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>SEQUENTIALLY</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### upgrade_policy examples

<div class="field-examples" data-field-example="field-upgrade-policy">

Request body example:

```json
{
  "upgrade_policy": "<upgrade_policy>"
}
```

Response field example:

```json
{
  "_ref": "upgradegroup/<object-reference>",
  "upgrade_policy": "<upgrade_policy>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upgrade-time">
<span id="upgrade-time"></span><span id="upgradegroup-upgrade-time"></span><span id="upgradegroup.upgrade_time"></span>

<h3 id="field-upgrade-time"><code>upgrade_time</code></h3>

<p>The time of the next scheduled upgrade.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### upgrade_time examples

<div class="field-examples" data-field-example="field-upgrade-time">

Request body example:

```json
{
  "upgrade_time": "2026-01-01T00:00:00Z"
}
```

Response field example:

```json
{
  "_ref": "upgradegroup/<object-reference>",
  "upgrade_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-789-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-789-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-789-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-789-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-789-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-789-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-789-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-789-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-789-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-789-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-789-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-789-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-789-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-789-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/upgradegroup?_return_fields=comment%2Cname&_max_results=25"
```

</div>
<div id="tabs-789-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-789-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/upgradegroup?_return_fields=comment%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-789-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-789-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/upgradegroup"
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
<div id="tabs-789-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-789-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/upgradegroup?_return_fields=comment%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-789-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-789-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/upgradegroup"}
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
<div id="tabs-789-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-789-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/upgradegroup", host);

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
<button id="tabs-790-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-790-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-790-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-790-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-790-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-790-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-790-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-790-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-790-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-790-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-790-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-790-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-790-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-790-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/upgradegroup"
```

</div>
<div id="tabs-790-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-790-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/upgradegroup"
```

</div>
<div id="tabs-790-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-790-python-tab" data-language="python">

```python
import os
import requests

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "name": "<name>"
}

# Create requests target the object collection endpoint.
response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/upgradegroup",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-790-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-790-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "name": "<name>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/upgradegroup"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-790-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-790-go-tab" data-language="go">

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

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/upgradegroup", bytes.NewReader(payload))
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
<div id="tabs-790-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-790-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/upgradegroup", host);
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
<button id="tabs-791-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-791-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-791-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-791-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-791-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-791-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-791-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-791-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-791-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-791-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-791-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-791-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-791-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-791-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "distribution_dependent_group": "<distribution_dependent_group>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-791-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-791-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "distribution_dependent_group": "<distribution_dependent_group>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-791-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-791-python-tab" data-language="python">

```python
import os
import requests

# PUT requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search.
payload = {
  "comment": "<comment>",
  "distribution_dependent_group": "<distribution_dependent_group>"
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
<div id="tabs-791-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-791-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "distribution_dependent_group": "<distribution_dependent_group>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-791-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-791-go-tab" data-language="go">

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
  "distribution_dependent_group": "<distribution_dependent_group>"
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
<div id="tabs-791-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-791-rust-tab" data-language="rust">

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
  "distribution_dependent_group": "<distribution_dependent_group>"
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
<button id="tabs-792-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-792-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-792-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-792-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-792-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-792-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-792-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-792-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-792-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-792-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-792-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-792-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-792-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-792-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-792-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-792-bash-tab" data-language="bash">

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
<div id="tabs-792-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-792-python-tab" data-language="python">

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
<div id="tabs-792-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-792-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-792-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-792-go-tab" data-language="go">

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
<div id="tabs-792-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-792-rust-tab" data-language="rust">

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
    "_ref": "upgradegroup/<object-reference>",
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
<tr class="row-odd"><td><p>distribution_dependent_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>distribution_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>distribution_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>members</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-even"><td><p>time_zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>upgrade_dependent_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>upgrade_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>upgrade_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
