---
layout: "layouts/object.njk"
title: "extensibleattributedef : Extensible Attribute Definition object."
objectName: "extensibleattributedef"
objectTitle: "Extensible Attribute Definition object"
description: "The Extensible Attribute Definition object is used to retrieve the definition of an extensible attribute."
sourcePath: "objects/extensibleattributedef.html"
permalink: "/reference/objects/extensibleattributedef/index.html"
---

<span id="module-extensibleattributedef"></span><span id="extensibleattributedef-extensible-attribute-definition-object"></span>

## Object reference

<p>References to extensibleattributedef are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/extensibleattributedef` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/extensibleattributedef` | Create operation against the object collection. Request body contains writable fields. |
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

## Required fields for create

- `name`
- `type`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`allowed_object_types`](#field-allowed-object-types) | String array. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`default_value`](#field-default-value) | String. | Optional/conditional | Yes | Yes | No |
| [`descendants_action`](#field-descendants-action) | A <a href="/reference/structs/#struct-extensibleattributedef-descendants">Descendants</a> struct. | Optional/conditional | No | Yes | No |
| [`flags`](#field-flags) | String. | Optional/conditional | Yes | Yes | No |
| [`list_values`](#field-list-values) | A <a href="/reference/structs/#struct-extensibleattributedef-listvalues">List of values</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`max`](#field-max) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`min`](#field-min) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. | Required | Yes | Yes | Yes |
| [`namespace`](#field-namespace) | String. Valid values are: CLOUD CLOUD_GM MSADSITES RIPE default | Optional/conditional | Yes | No | Yes |
| [`type`](#field-type) | String. Valid values are: DATE EMAIL ENUM INTEGER STRING URL | Required | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-allowed-object-types">
<span id="allowed-object-types"></span><span id="extensibleattributedef-allowed-object-types"></span><span id="extensibleattributedef.allowed_object_types"></span>

<h3 id="field-allowed-object-types"><code>allowed_object_types</code></h3>

<p>The object types this extensible attribute
is allowed to associate with.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### allowed_object_types examples

<div class="field-examples" data-field-example="field-allowed-object-types">

Request body example:

```json
{
  "allowed_object_types": ["<allowed_object_types>"]
}
```

Response field example:

```json
{
  "_ref": "extensibleattributedef/<object-reference>",
  "allowed_object_types": ["<allowed_object_types>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="extensibleattributedef-comment"></span><span id="extensibleattributedef.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the Extensible Attribute Definition;
maximum 256 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The comment is part of the base object.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/extensibleattributedef?comment=%3Ccomment%3E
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
  "_ref": "extensibleattributedef/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-default-value">
<span id="default-value"></span><span id="extensibleattributedef-default-value"></span><span id="extensibleattributedef.default_value"></span>

<h3 id="field-default-value"><code>default_value</code></h3>

<p>Default value used to pre-populate the attribute value in the GUI.
For email, URL, and string types, the value is a string with
a maximum of 256 characters. For an integer, the value is an integer
from -2147483648 through 2147483647. For a date, the value is
the number of seconds that have elapsed since January 1st, 1970 UTC.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The default_value is part of the base object.</p></div>

#### default_value examples

<div class="field-examples" data-field-example="field-default-value">

Request body example:

```json
{
  "default_value": "<default_value>"
}
```

Response field example:

```json
{
  "_ref": "extensibleattributedef/<object-reference>",
  "default_value": "<default_value>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-descendants-action">
<span id="descendants-action"></span><span id="extensibleattributedef-descendants-action"></span><span id="extensibleattributedef.descendants_action"></span>

<h3 id="field-descendants-action"><code>descendants_action</code></h3>

<p>This option describes the action that must be taken on
the extensible attribute by its descendant
in case the ‘Inheritable’ flag is set.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-extensibleattributedef-descendants">Descendants</a> struct. |
| Create status | See create notes |
| Readable | No |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>descendants_action is not readable.</p></div>

#### descendants_action examples

<div class="field-examples" data-field-example="field-descendants-action">

Request body example:

```json
{
  "descendants_action": {"value":"<descendants_action>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-flags">
<span id="flags"></span><span id="extensibleattributedef-flags"></span><span id="extensibleattributedef.flags"></span>

<h3 id="field-flags"><code>flags</code></h3>

<p>This field contains extensible attribute flags. Possible values:
(A)udited, (C)loud API, Cloud (G)master, (I)nheritable,
(L)isted, (M)andatory value, MGM (P)rivate, (R)ead Only,
(S)ort enum values, Multiple (V)alues
If there are two or more flags in the field,
you must list them according to the order they are listed above.</p>
<p>For example, ‘CR’ is a valid value for the ‘flags’ field
because C = Cloud API is listed before R = Read only.
However, the value ‘RC’ is invalid because
the order for the ‘flags’ field is broken.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### flags examples

<div class="field-examples" data-field-example="field-flags">

Request body example:

```json
{
  "flags": "<flags>"
}
```

Response field example:

```json
{
  "_ref": "extensibleattributedef/<object-reference>",
  "flags": "<flags>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-list-values">
<span id="list-values"></span><span id="extensibleattributedef-list-values"></span><span id="extensibleattributedef.list_values"></span>

<h3 id="field-list-values"><code>list_values</code></h3>

<p>List of Values.
Applicable if the extensible attribute type is ENUM.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-extensibleattributedef-listvalues">List of values</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### list_values examples

<div class="field-examples" data-field-example="field-list-values">

Request body example:

```json
{
  "list_values": ["<list_values>"]
}
```

Response field example:

```json
{
  "_ref": "extensibleattributedef/<object-reference>",
  "list_values": ["<list_values>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max">
<span id="max"></span><span id="extensibleattributedef-max"></span><span id="extensibleattributedef.max"></span>

<h3 id="field-max"><code>max</code></h3>

<p>Maximum allowed value of extensible attribute.
Applicable if the extensible attribute type is INTEGER.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### max examples

<div class="field-examples" data-field-example="field-max">

Request body example:

```json
{
  "max": 10
}
```

Response field example:

```json
{
  "_ref": "extensibleattributedef/<object-reference>",
  "max": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-min">
<span id="min"></span><span id="extensibleattributedef-min"></span><span id="extensibleattributedef.min"></span>

<h3 id="field-min"><code>min</code></h3>

<p>Minimum allowed value of extensible attribute.
Applicable if the extensible attribute type is INTEGER.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### min examples

<div class="field-examples" data-field-example="field-min">

Request body example:

```json
{
  "min": 10
}
```

Response field example:

```json
{
  "_ref": "extensibleattributedef/<object-reference>",
  "min": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="extensibleattributedef-name"></span><span id="extensibleattributedef.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the Extensible Attribute Definition.</p>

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

<p>The name is part of the base object.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/extensibleattributedef?name=%3Cname%3E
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
  "_ref": "extensibleattributedef/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-namespace">
<span id="namespace"></span><span id="extensibleattributedef-namespace"></span><span id="extensibleattributedef.namespace"></span>

<h3 id="field-namespace"><code>namespace</code></h3>

<p>Namespace for the Extensible Attribute Definition.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: CLOUD CLOUD_GM MSADSITES RIPE default |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The namespace cannot be updated.</p>
<p>namespace cannot be written.</p></div>

#### namespace examples

<div class="field-examples" data-field-example="field-namespace">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/extensibleattributedef?namespace=%3Cnamespace%3E
```

Response field example:

```json
{
  "_ref": "extensibleattributedef/<object-reference>",
  "namespace": "<namespace>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="extensibleattributedef-type"></span><span id="extensibleattributedef.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>Type for the Extensible Attribute Definition.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DATE EMAIL ENUM INTEGER STRING URL |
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

<p>The type is part of the base object.</p></div>

#### type examples

<div class="field-examples" data-field-example="field-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/extensibleattributedef?type=%3Ctype%3E
```

Request body example:

```json
{
  "type": 10
}
```

Response field example:

```json
{
  "_ref": "extensibleattributedef/<object-reference>",
  "type": 10
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-200-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-200-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-200-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-200-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-200-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-200-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-200-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-200-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-200-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-200-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-200-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-200-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-200-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-200-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/extensibleattributedef?_return_fields=comment%2Cdefault_value%2Cname%2Ctype&_max_results=25"
```

</div>
<div id="tabs-200-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-200-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/extensibleattributedef?_return_fields=comment%2Cdefault_value%2Cname%2Ctype&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-200-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-200-python-tab" data-language="python">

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
    "extensibleattributedef",
    params={"_return_fields": "comment,default_value,name,type", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-200-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-200-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/extensibleattributedef?_return_fields=comment%2Cdefault_value%2Cname%2Ctype&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-200-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-200-go-tab" data-language="go">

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

    object := newWAPIObject("extensibleattributedef", []string{"comment", "default_value", "name", "type"}, nil)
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
<div id="tabs-200-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-200-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/extensibleattributedef", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,default_value,name,type"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/extensibleattributedef?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-201-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-201-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-201-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-201-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-201-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-201-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-201-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-201-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-201-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-201-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-201-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-201-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-201-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-201-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "type": "<type>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/extensibleattributedef"
```

</div>
<div id="tabs-201-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-201-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "name": "<name>",   "type": "<type>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/extensibleattributedef"
```

</div>
<div id="tabs-201-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-201-python-tab" data-language="python">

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
  "name": "<name>",
  "type": "<type>"
}

# Create operations target the object collection endpoint.
response = wapi.post("extensibleattributedef", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-201-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-201-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "name": "<name>",
  "type": "<type>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/extensibleattributedef"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-201-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-201-go-tab" data-language="go">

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
  "name": "<name>",
  "type": "<type>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("extensibleattributedef", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-201-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-201-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/extensibleattributedef", host);
    let payload: Value = serde_json::from_str(r#"{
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
<button id="tabs-202-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-202-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-202-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-202-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-202-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-202-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-202-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-202-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-202-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-202-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-202-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-202-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-202-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-202-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "allowed_object_types": ["<allowed_object_types>"],   "comment": "<comment>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-202-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-202-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "allowed_object_types": ["<allowed_object_types>"],   "comment": "<comment>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-202-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-202-python-tab" data-language="python">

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
  "allowed_object_types": ["<allowed_object_types>"],
  "comment": "<comment>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-202-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-202-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "allowed_object_types": ["<allowed_object_types>"],
  "comment": "<comment>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-202-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-202-go-tab" data-language="go">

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
  "allowed_object_types": ["<allowed_object_types>"],
  "comment": "<comment>"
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
<div id="tabs-202-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-202-rust-tab" data-language="rust">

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
  "allowed_object_types": ["<allowed_object_types>"],
  "comment": "<comment>"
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
<button id="tabs-203-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-203-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-203-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-203-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-203-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-203-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-203-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-203-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-203-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-203-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-203-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-203-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-203-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-203-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-203-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-203-bash-tab" data-language="bash">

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
<div id="tabs-203-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-203-python-tab" data-language="python">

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
<div id="tabs-203-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-203-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-203-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-203-go-tab" data-language="go">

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
<div id="tabs-203-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-203-rust-tab" data-language="rust">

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
    "_ref": "extensibleattributedef/<object-reference>",
    "allowed_object_types": ["<allowed_object_types>"]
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
<tr class="row-even"><td><p>allowed_object_types</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>default_value</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>descendants_action</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>flags</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>list_values</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>min</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-odd"><td><p>namespace</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
