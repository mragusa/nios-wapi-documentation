---
layout: "layouts/object.njk"
title: "threatprotection:ruletemplate : Threat protection rule template object."
objectName: "threatprotection:ruletemplate"
objectTitle: "Threat protection rule template object"
description: "This object provides information about the threat protection rule template settings."
sourcePath: "objects/threatprotection.ruletemplate.html"
permalink: "/reference/objects/threatprotection-ruletemplate/index.html"
---

<span id="module-threatprotection:ruletemplate"></span><span id="threatprotection-ruletemplate-threat-protection-rule-template-object"></span>

## Object reference

<p>References to threatprotection:ruletemplate are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the threatprotection:ruletemplate object reference has
the following components:</p>
<blockquote><ul>
<li><p>The name of the threat protection ruleset the template assigned to.</p></li>
<li><p>The name of the threat protection template.</p></li>
<li><p>The sid of the threat protection template.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>threatprotection:ruletemplate/YXRwLmNsdXN0yb3BlcnRpZXMkMA:
UDPAttackCounterMeasures:DDOSPrevention:4916</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/threatprotection:ruletemplate` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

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

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`allowed_actions`](#field-allowed-actions) | Enum values array. Valid values are: ALERT DROP PASS | Optional/conditional | Yes | No | No |
| [`category`](#field-category) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | Yes |
| [`default_config`](#field-default-config) | A <a href="/reference/structs/#struct-threatprotection-ruleconfig">Threat protection rule configuration</a> struct. | Optional/conditional | Yes | No | No |
| [`description`](#field-description) | String. | Optional/conditional | Yes | No | Yes |
| [`name`](#field-name) | String. | Optional/conditional | Yes | No | Yes |
| [`ruleset`](#field-ruleset) | String. | Optional/conditional | Yes | No | Yes |
| [`sid`](#field-sid) | Unsigned integer. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-allowed-actions">
<span id="allowed-actions"></span><span id="threatprotection-ruletemplate-allowed-actions"></span><span id="threatprotection:ruletemplate.allowed_actions"></span>

<h3 id="field-allowed-actions"><code>allowed_actions</code></h3>

<p>The list of allowed actions of rhe rule template.</p>

| Attribute | Value |
|---|---|
| Type | Enum values array. Valid values are: ALERT DROP PASS |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The allowed_actions cannot be updated.</p>
<p>allowed_actions cannot be written.</p></div>

#### allowed_actions examples

<div class="field-examples" data-field-example="field-allowed-actions">

Response field example:

```json
{
  "_ref": "threatprotection:ruletemplate/<object-reference>",
  "allowed_actions": ["<allowed_actions>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-category">
<span id="category"></span><span id="threatprotection-ruletemplate-category"></span><span id="threatprotection:ruletemplate.category"></span>

<h3 id="field-category"><code>category</code></h3>

<p>The rule category this template assigned to.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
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

<p>The category cannot be updated.</p>
<p>category cannot be written.</p></div>

#### category examples

<div class="field-examples" data-field-example="field-category">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/threatprotection:ruletemplate?category=%3Ccategory%3E
```

Response field example:

```json
{
  "_ref": "threatprotection:ruletemplate/<object-reference>",
  "category": "<category>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-default-config">
<span id="default-config"></span><span id="threatprotection-ruletemplate-default-config"></span><span id="threatprotection:ruletemplate.default_config"></span>

<h3 id="field-default-config"><code>default_config</code></h3>

<p>The rule config of this template.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-threatprotection-ruleconfig">Threat protection rule configuration</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The default_config cannot be updated.</p>
<p>default_config cannot be written.</p></div>

#### default_config examples

<div class="field-examples" data-field-example="field-default-config">

Response field example:

```json
{
  "_ref": "threatprotection:ruletemplate/<object-reference>",
  "default_config": {"value":"<default_config>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-description">
<span id="description"></span><span id="threatprotection-ruletemplate-description"></span><span id="threatprotection:ruletemplate.description"></span>

<h3 id="field-description"><code>description</code></h3>

<p>The description of the rule template.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The description cannot be updated.</p>
<p>description cannot be written.</p></div>

#### description examples

<div class="field-examples" data-field-example="field-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/threatprotection:ruletemplate?description=%3Cdescription%3E
```

Response field example:

```json
{
  "_ref": "threatprotection:ruletemplate/<object-reference>",
  "description": "<description>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="threatprotection-ruletemplate-name"></span><span id="threatprotection:ruletemplate.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the rule template.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/threatprotection:ruletemplate?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "threatprotection:ruletemplate/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ruleset">
<span id="ruleset"></span><span id="threatprotection-ruletemplate-ruleset"></span><span id="threatprotection:ruletemplate.ruleset"></span>

<h3 id="field-ruleset"><code>ruleset</code></h3>

<p>The version of the ruleset the template assigned to.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The ruleset is part of the base object.</p>
<p>The ruleset cannot be updated.</p>
<p>ruleset cannot be written.</p></div>

#### ruleset examples

<div class="field-examples" data-field-example="field-ruleset">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/threatprotection:ruletemplate?ruleset=%3Cruleset%3E
```

Response field example:

```json
{
  "_ref": "threatprotection:ruletemplate/<object-reference>",
  "ruleset": "<ruleset>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-sid">
<span id="sid"></span><span id="threatprotection-ruletemplate-sid"></span><span id="threatprotection:ruletemplate.sid"></span>

<h3 id="field-sid"><code>sid</code></h3>

<p>The Rule ID.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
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

<p>The sid is part of the base object.</p>
<p>The sid cannot be updated.</p>
<p>sid cannot be written.</p></div>

#### sid examples

<div class="field-examples" data-field-example="field-sid">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/threatprotection:ruletemplate?sid=%3Csid%3E
```

Response field example:

```json
{
  "_ref": "threatprotection:ruletemplate/<object-reference>",
  "sid": 10
}
```

</div>

</section>

## Examples


### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-787-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-787-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-787-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-787-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-787-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-787-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-787-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-787-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-787-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-787-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-787-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-787-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-787-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-787-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/threatprotection:ruletemplate?_return_fields=name%2Cruleset%2Csid&_max_results=25"
```

</div>
<div id="tabs-787-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-787-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/threatprotection:ruletemplate?_return_fields=name%2Cruleset%2Csid&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-787-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-787-python-tab" data-language="python">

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
    "threatprotection:ruletemplate",
    params={"_return_fields": "name,ruleset,sid", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-787-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-787-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/threatprotection:ruletemplate?_return_fields=name%2Cruleset%2Csid&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-787-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-787-go-tab" data-language="go">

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

    object := newWAPIObject("threatprotection:ruletemplate", []string{"name", "ruleset", "sid"}, nil)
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
<div id="tabs-787-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-787-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/threatprotection:ruletemplate", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "name,ruleset,sid"), ("_max_results", "25")])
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

The Search section for `description` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/threatprotection:ruletemplate?description%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects.

```json
[
  {
    "_ref": "threatprotection:ruletemplate/<object-reference>",
    "allowed_actions": ["<allowed_actions>"]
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
<tr class="row-even"><td><p>allowed_actions</p></td>
<td><p>[Enum]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>category</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>default_config</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>ruleset</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>sid</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
