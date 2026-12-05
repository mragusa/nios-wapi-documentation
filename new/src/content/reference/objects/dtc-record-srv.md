---
layout: "layouts/object.njk"
title: "dtc:record:srv : DTC SRV Record object."
objectName: "dtc:record:srv"
objectTitle: "DTC SRV Record object"
description: "A DTC SRV object represents a DNS Traffic Control (DTC SRV) resource record. This resource record provides information on available services."
sourcePath: "objects/dtc.record.srv.html"
permalink: "/reference/objects/dtc-record-srv/index.html"
---

<span id="module-dtc:record:srv"></span><span id="dtc-record-srv-dtc-srv-record-object"></span>

<section id="note">
<h2>Note</h2>
<p>Parameter dtc_server is required for object searches.</p>
</section>

## Object reference

<p>References to dtc:record:srv are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the DTC SRV Record object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the DTC Server object with which the record is associated</p></li>
<li><p>The name of the DTC SRV record, service, protocol, and domain.</p></li>
<li><p>The port of the DTC SRV record.</p></li>
<li><p>The priority of the DTC SRV record.</p></li>
<li><p>The weight of the DTC SRV record.</p></li>
<li><p>The target of the DTC SRV record.</p></li>
</ul>
</blockquote>
<p>Example:
dtc:record:srv/ZG5zLmJf5h:dtcserver/_http._tcp.test.com/7888/12/13/trgt.com</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/dtc:record:srv` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/dtc:record:srv` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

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

- `dtc_server`
- `port`
- `priority`
- `target`
- `weight`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dtc_server`](#field-dtc-server) | String. | Required | Yes | Yes | Yes |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`port`](#field-port) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`priority`](#field-priority) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`target`](#field-target) | String. | Required | Yes | Yes | Yes |
| [`ttl`](#field-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`use_ttl`](#field-use-ttl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`weight`](#field-weight) | Unsigned integer. | Required | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="dtc-record-srv-comment"></span><span id="dtc:record:srv.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the record; maximum 256 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/dtc:record:srv?comment=%3Ccomment%3E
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
  "_ref": "dtc:record:srv/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="dtc-record-srv-disable"></span><span id="dtc:record:srv.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines if the record is disabled or not.
False means that the record is enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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
  "_ref": "dtc:record:srv/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dtc-server">
<span id="dtc-server"></span><span id="dtc-record-srv-dtc-server"></span><span id="dtc:record:srv.dtc_server"></span>

<h3 id="field-dtc-server"><code>dtc_server</code></h3>

<p>The name of the DTC Server object with which the DTC record
is associated.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The dtc_server is part of the base object.</p>
<p>The dtc_server cannot be updated.</p></div>

#### dtc_server examples

<div class="field-examples" data-field-example="field-dtc-server">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:record:srv?dtc_server=%3Cdtc_server%3E
```

Request body example:

```json
{
  "dtc_server": "<dtc_server>"
}
```

Response field example:

```json
{
  "_ref": "dtc:record:srv/<object-reference>",
  "dtc_server": "<dtc_server>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="dtc-record-srv-name"></span><span id="dtc:record:srv.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name for an SRV record in unicode format.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:record:srv?name=%3Cname%3E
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
  "_ref": "dtc:record:srv/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port">
<span id="port"></span><span id="dtc-record-srv-port"></span><span id="dtc:record:srv.port"></span>

<h3 id="field-port"><code>port</code></h3>

<p>The port of the SRV record. Valid values are
from 0 to 65535 (inclusive), in <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> format.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The port is part of the base object.</p></div>

#### port examples

<div class="field-examples" data-field-example="field-port">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:record:srv?port=%3Cport%3E
```

Request body example:

```json
{
  "port": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:record:srv/<object-reference>",
  "port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-priority">
<span id="priority"></span><span id="dtc-record-srv-priority"></span><span id="dtc:record:srv.priority"></span>

<h3 id="field-priority"><code>priority</code></h3>

<p>The priority of the SRV record. Valid values are
from 0 to 65535 (inclusive), in <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> format.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The priority is part of the base object.</p></div>

#### priority examples

<div class="field-examples" data-field-example="field-priority">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:record:srv?priority=%3Cpriority%3E
```

Request body example:

```json
{
  "priority": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:record:srv/<object-reference>",
  "priority": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-target">
<span id="target"></span><span id="dtc-record-srv-target"></span><span id="dtc:record:srv.target"></span>

<h3 id="field-target"><code>target</code></h3>

<p>The target of the SRV record in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> format.
This value can be in unicode format.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>The target is part of the base object.</p></div>

#### target examples

<div class="field-examples" data-field-example="field-target">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:record:srv?target=%3Ctarget%3E
```

Request body example:

```json
{
  "target": "<target>"
}
```

Response field example:

```json
{
  "_ref": "dtc:record:srv/<object-reference>",
  "target": "<target>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ttl">
<span id="ttl"></span><span id="dtc-record-srv-ttl"></span><span id="dtc:record:srv.ttl"></span>

<h3 id="field-ttl"><code>ttl</code></h3>

<p>The Time to Live (TTL) value.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ttl is associated with the field <a href="/reference/objects/dtc-record-srv/#dtc-record-srv-use-ttl">use_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ttl examples

<div class="field-examples" data-field-example="field-ttl">

Request body example:

```json
{
  "ttl": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:record:srv/<object-reference>",
  "ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ttl">
<span id="use-ttl"></span><span id="dtc-record-srv-use-ttl"></span><span id="dtc:record:srv.use_ttl"></span>

<h3 id="field-use-ttl"><code>use_ttl</code></h3>

<p>Use flag for: ttl</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_ttl examples

<div class="field-examples" data-field-example="field-use-ttl">

Request body example:

```json
{
  "use_ttl": true
}
```

Response field example:

```json
{
  "_ref": "dtc:record:srv/<object-reference>",
  "use_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-weight">
<span id="weight"></span><span id="dtc-record-srv-weight"></span><span id="dtc:record:srv.weight"></span>

<h3 id="field-weight"><code>weight</code></h3>

<p>The weight of the SRV record. Valid values are
from 0 to 65535 (inclusive), in <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> format.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The weight is part of the base object.</p></div>

#### weight examples

<div class="field-examples" data-field-example="field-weight">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:record:srv?weight=%3Cweight%3E
```

Request body example:

```json
{
  "weight": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:record:srv/<object-reference>",
  "weight": 10
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-181-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-181-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-181-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-181-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-181-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-181-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-181-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-181-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-181-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-181-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-181-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-181-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-181-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-181-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:record:srv?_return_fields=dtc_server%2Cname%2Cport%2Cpriority&_max_results=25"
```

</div>
<div id="tabs-181-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-181-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:record:srv?_return_fields=dtc_server%2Cname%2Cport%2Cpriority&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-181-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-181-python-tab" data-language="python">

```python
import os

from ibx_sdk.nios.gift import Gift

# Keep connection settings in the environment so credentials are not stored in
# the example. WAPI_HOST should be the Grid Manager hostname or IP address.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# Query the object collection and request only fields used by this example.
response = wapi.get(
    "dtc:record:srv",
    params={"_return_fields": "dtc_server,name,port,priority", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-181-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-181-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/dtc:record:srv?_return_fields=dtc_server%2Cname%2Cport%2Cpriority&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-181-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-181-go-tab" data-language="go">

```go
package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func newWAPIObject(objectType string, returnFields []string, payload map[string]interface{}) *wapiObject {
    return &wapiObject{objectType: objectType, returnFields: returnFields, payload: payload}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{
        Scheme:  envDefault("WAPI_SCHEME", "https"),
        Host:    os.Getenv("WAPI_HOST"),
        Version: envDefault("WAPI_VERSION", "2.13.7"),
        Port:    envDefault("WAPI_PORT", "443"),
    }
    authConfig := ibclient.AuthConfig{
        Username: os.Getenv("WAPI_USERNAME"),
        Password: os.Getenv("WAPI_PASSWORD"),
    }
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    object := newWAPIObject("dtc:record:srv", []string{"dtc_server", "name", "port", "priority"}, nil)
    query := ibclient.NewQueryParams(false, map[string]string{"_max_results": "25"})

    var result []map[string]interface{}
    err = conn.GetObject(object, "", query, &result)
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\n", result)
}
```

</div>
<div id="tabs-181-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-181-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc:record:srv", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "dtc_server,name,port,priority"), ("_max_results", "25")])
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

### Regular-expression search

Field capability evidence here is from the **WAPI 2.13.7 legacy source snapshot**; migration to 2.14 has not yet been validated. Per-field documented search modifiers are authoritative.

See [Search and inheritance](/getting-started/search-and-inheritance/) for shared guidance. A search may return multiple instances of this object type; it is not a cross-object-type search.

Never use regex as an unchecked mutation target. Review all results, verify each intended object's identity and permissions, and use its explicit `_ref` only for separately approved changes.

The Search section for `comment` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/dtc:record:srv?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-182-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-182-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-182-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-182-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-182-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-182-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-182-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-182-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-182-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-182-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-182-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-182-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-182-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-182-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "dtc_server": "<dtc_server>",   "port": "<port>",   "priority": "<priority>",   "target": "<target>",   "weight": "<weight>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:record:srv"
```

</div>
<div id="tabs-182-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-182-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "dtc_server": "<dtc_server>",   "port": "<port>",   "priority": "<priority>",   "target": "<target>",   "weight": "<weight>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:record:srv"
```

</div>
<div id="tabs-182-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-182-python-tab" data-language="python">

```python
import os

from ibx_sdk.nios.gift import Gift

# Keep connection settings in the environment so credentials are not stored in
# the example. WAPI_HOST should be the Grid Manager hostname or IP address.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "dtc_server": "<dtc_server>",
  "port": "<port>",
  "priority": "<priority>",
  "target": "<target>",
  "weight": "<weight>"
}

# Create operations target the object collection endpoint.
response = wapi.post("dtc:record:srv", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-182-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-182-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "dtc_server": "<dtc_server>",
  "port": "<port>",
  "priority": "<priority>",
  "target": "<target>",
  "weight": "<weight>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dtc:record:srv"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-182-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-182-go-tab" data-language="go">

```go
package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func newWAPIObject(objectType string, returnFields []string, payload map[string]interface{}) *wapiObject {
    return &wapiObject{objectType: objectType, returnFields: returnFields, payload: payload}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{
        Scheme:  envDefault("WAPI_SCHEME", "https"),
        Host:    os.Getenv("WAPI_HOST"),
        Version: envDefault("WAPI_VERSION", "2.13.7"),
        Port:    envDefault("WAPI_PORT", "443"),
    }
    authConfig := ibclient.AuthConfig{
        Username: os.Getenv("WAPI_USERNAME"),
        Password: os.Getenv("WAPI_PASSWORD"),
    }
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    payloadJSON := `{
  "dtc_server": "<dtc_server>",
  "port": "<port>",
  "priority": "<priority>",
  "target": "<target>",
  "weight": "<weight>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("dtc:record:srv", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-182-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-182-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc:record:srv", host);
    let payload: Value = serde_json::from_str(r#"{
  "dtc_server": "<dtc_server>",
  "port": "<port>",
  "priority": "<priority>",
  "target": "<target>",
  "weight": "<weight>"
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
<button id="tabs-183-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-183-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-183-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-183-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-183-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-183-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-183-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-183-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-183-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-183-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-183-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-183-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-183-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-183-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "disable": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-183-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-183-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "disable": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-183-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-183-python-tab" data-language="python">

```python
import os

from ibx_sdk.nios.gift import Gift

# Keep connection settings in the environment so credentials are not stored in
# the example. WAPI_HOST should be the Grid Manager hostname or IP address.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# PUT requires a concrete object reference, not an object collection URL.
# Set WAPI_OBJECT_REF to the _ref returned by a prior search.
payload = {
  "comment": "<comment>",
  "disable": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-183-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-183-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "disable": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-183-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-183-go-tab" data-language="go">

```go
package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func newWAPIObject(objectType string, returnFields []string, payload map[string]interface{}) *wapiObject {
    return &wapiObject{objectType: objectType, returnFields: returnFields, payload: payload}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{
        Scheme:  envDefault("WAPI_SCHEME", "https"),
        Host:    os.Getenv("WAPI_HOST"),
        Version: envDefault("WAPI_VERSION", "2.13.7"),
        Port:    envDefault("WAPI_PORT", "443"),
    }
    authConfig := ibclient.AuthConfig{
        Username: os.Getenv("WAPI_USERNAME"),
        Password: os.Getenv("WAPI_PASSWORD"),
    }
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    objectRef := envDefault("WAPI_OBJECT_REF", "<object-reference>")
    payloadJSON := `{
  "comment": "<comment>",
  "disable": true
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    ref, err := conn.UpdateObject(newWAPIObject("object-reference", nil, payload), objectRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-183-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-183-rust-tab" data-language="rust">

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
  "disable": true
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
<button id="tabs-184-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-184-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-184-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-184-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-184-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-184-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-184-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-184-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-184-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-184-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-184-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-184-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-184-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-184-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-184-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-184-bash-tab" data-language="bash">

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
<div id="tabs-184-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-184-python-tab" data-language="python">

```python
import os

from ibx_sdk.nios.gift import Gift

# Keep connection settings in the environment so credentials are not stored in
# the example. WAPI_HOST should be the Grid Manager hostname or IP address.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# DELETE requires a concrete object reference, not an object collection URL.
# Delete only references created or approved for your test workflow.
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.delete(object_ref)
response.raise_for_status()
print(response.text)
```

</div>
<div id="tabs-184-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-184-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-184-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-184-go-tab" data-language="go">

```go
package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func newWAPIObject(objectType string, returnFields []string, payload map[string]interface{}) *wapiObject {
    return &wapiObject{objectType: objectType, returnFields: returnFields, payload: payload}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{
        Scheme:  envDefault("WAPI_SCHEME", "https"),
        Host:    os.Getenv("WAPI_HOST"),
        Version: envDefault("WAPI_VERSION", "2.13.7"),
        Port:    envDefault("WAPI_PORT", "443"),
    }
    authConfig := ibclient.AuthConfig{
        Username: os.Getenv("WAPI_USERNAME"),
        Password: os.Getenv("WAPI_PASSWORD"),
    }
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    objectRef := envDefault("WAPI_OBJECT_REF", "<object-reference>")
    ref, err := conn.DeleteObject(objectRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-184-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-184-rust-tab" data-language="rust">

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

Successful collection GET requests return matching objects. Successful create operations commonly return an object reference string unless return-field options request an object. Successful update operations commonly return an object reference string unless return-field options request an object. Successful delete operations commonly return the deleted object reference string.

```json
[
  {
    "_ref": "dtc:record:srv/<object-reference>",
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
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dtc_server</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>port</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>priority</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>target</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>weight</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
</tbody>
</table>
</section>
