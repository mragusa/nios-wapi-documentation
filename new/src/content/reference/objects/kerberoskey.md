---
layout: "layouts/object.njk"
title: "kerberoskey : Kerberos key object."
objectName: "kerberoskey"
objectTitle: "Kerberos key object"
description: "GSS-TSIG (Generic Security Service Algorithm for Secret Key Transaction) is used to authenticate DDNS updates. It is a modified form of TSIG authentication that uses Kerberos v5 authentication system."
sourcePath: "objects/kerberoskey.html"
permalink: "/reference/objects/kerberoskey/index.html"
---

<span id="module-kerberoskey"></span><span id="kerberoskey-kerberos-key-object"></span>

## Object reference

<p>References to kerberoskey are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the Kerberos key object reference has
following components:</p>
<blockquote><ul>
<li><p>The principal of the Kerberos key object</p></li>
<li><p>The KVNO of the Kerberos key object</p></li>
<li><p>The encryption type of the Kerberos key object</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>kerberoskey/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:
PRINCIPAL1/1/DES-CBC-CRC</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/kerberoskey` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Modify (update)</p></li>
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
| [`domain`](#field-domain) | String. | Optional/conditional | Yes | No | Yes |
| [`enctype`](#field-enctype) | String. Valid values are: AES128-CTS-HMAC-SHA1-96 AES256-CTS-HMAC-SHA1-96 ARCFOUR-HMAC-MD5 DES-CBC-CRC DES-CBC-MD5 | Optional/conditional | Yes | No | Yes |
| [`in_use`](#field-in-use) | Bool. | Optional/conditional | Yes | No | Yes |
| [`members`](#field-members) | String array. | Optional/conditional | Yes | No | No |
| [`principal`](#field-principal) | String. | Optional/conditional | Yes | No | Yes |
| [`upload_timestamp`](#field-upload-timestamp) | Timestamp. | Optional/conditional | Yes | No | No |
| [`version`](#field-version) | Unsigned integer. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-domain">
<span id="domain"></span><span id="kerberoskey-domain"></span><span id="kerberoskey.domain"></span>

<h3 id="field-domain"><code>domain</code></h3>

<p>The Kerberos domain name.</p>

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

<p>The domain is part of the base object.</p>
<p>The domain cannot be updated.</p>
<p>domain cannot be written.</p></div>

#### domain examples

<div class="field-examples" data-field-example="field-domain">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/kerberoskey?domain=%3Cdomain%3E
```

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "domain": "<domain>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enctype">
<span id="enctype"></span><span id="kerberoskey-enctype"></span><span id="kerberoskey.enctype"></span>

<h3 id="field-enctype"><code>enctype</code></h3>

<p>The Kerberos key encryption type.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: AES128-CTS-HMAC-SHA1-96 AES256-CTS-HMAC-SHA1-96 ARCFOUR-HMAC-MD5 DES-CBC-CRC DES-CBC-MD5 |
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

<p>The enctype is part of the base object.</p>
<p>The enctype cannot be updated.</p>
<p>enctype cannot be written.</p></div>

#### enctype examples

<div class="field-examples" data-field-example="field-enctype">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/kerberoskey?enctype=%3Cenctype%3E
```

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "enctype": "<enctype>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-in-use">
<span id="in-use"></span><span id="kerberoskey-in-use"></span><span id="kerberoskey.in_use"></span>

<h3 id="field-in-use"><code>in_use</code></h3>

<p>Determines whether the Kerberos key is assigned to the Grid or Grid
member.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>The in_use is part of the base object.</p>
<p>The in_use cannot be updated.</p>
<p>in_use cannot be written.</p></div>

#### in_use examples

<div class="field-examples" data-field-example="field-in-use">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/kerberoskey?in_use=%3Cin_use%3E
```

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "in_use": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-members">
<span id="members"></span><span id="kerberoskey-members"></span><span id="kerberoskey.members"></span>

<h3 id="field-members"><code>members</code></h3>

<p>The list of hostnames and services of Grid members where the key is
assigned or Grid/DHCP4 or Grid/DHCP6 or Grid/DNS.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The members cannot be updated.</p>
<p>members cannot be written.</p></div>

#### members examples

<div class="field-examples" data-field-example="field-members">

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "members": ["<members>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-principal">
<span id="principal"></span><span id="kerberoskey-principal"></span><span id="kerberoskey.principal"></span>

<h3 id="field-principal"><code>principal</code></h3>

<p>The principal of the Kerberos key object.</p>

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

<p>The principal is part of the base object.</p>
<p>The principal cannot be updated.</p>
<p>principal cannot be written.</p></div>

#### principal examples

<div class="field-examples" data-field-example="field-principal">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/kerberoskey?principal=%3Cprincipal%3E
```

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "principal": "<principal>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-upload-timestamp">
<span id="upload-timestamp"></span><span id="kerberoskey-upload-timestamp"></span><span id="kerberoskey.upload_timestamp"></span>

<h3 id="field-upload-timestamp"><code>upload_timestamp</code></h3>

<p>The timestamp of the Kerberos key upload operation.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The upload_timestamp cannot be updated.</p>
<p>upload_timestamp cannot be written.</p></div>

#### upload_timestamp examples

<div class="field-examples" data-field-example="field-upload-timestamp">

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "upload_timestamp": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-version">
<span id="version"></span><span id="kerberoskey-version"></span><span id="kerberoskey.version"></span>

<h3 id="field-version"><code>version</code></h3>

<p>The Kerberos key version number (KVNO).</p>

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
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The version is part of the base object.</p>
<p>The version cannot be updated.</p>
<p>version cannot be written.</p></div>

#### version examples

<div class="field-examples" data-field-example="field-version">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/kerberoskey?version=%3Cversion%3E
```

Response field example:

```json
{
  "_ref": "kerberoskey/<object-reference>",
  "version": 10
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-358-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-358-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-358-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-358-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-358-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-358-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-358-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-358-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-358-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-358-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-358-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-358-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-358-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-358-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/kerberoskey?_return_fields=domain%2Cenctype%2Cin_use%2Cprincipal&_max_results=25"
```

</div>
<div id="tabs-358-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-358-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/kerberoskey?_return_fields=domain%2Cenctype%2Cin_use%2Cprincipal&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-358-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-358-python-tab" data-language="python">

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
    "kerberoskey",
    params={"_return_fields": "domain,enctype,in_use,principal", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-358-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-358-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/kerberoskey?_return_fields=domain%2Cenctype%2Cin_use%2Cprincipal&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-358-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-358-go-tab" data-language="go">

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

    object := newWAPIObject("kerberoskey", []string{"domain", "enctype", "in_use", "principal"}, nil)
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
<div id="tabs-358-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-358-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/kerberoskey", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "domain,enctype,in_use,principal"), ("_max_results", "25")])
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

The Search section for `domain` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/kerberoskey?domain%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-359-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-359-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-359-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-359-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-359-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-359-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-359-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-359-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-359-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-359-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-359-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-359-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-359-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-359-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-359-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-359-bash-tab" data-language="bash">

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
<div id="tabs-359-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-359-python-tab" data-language="python">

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
<div id="tabs-359-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-359-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-359-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-359-go-tab" data-language="go">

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
<div id="tabs-359-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-359-rust-tab" data-language="rust">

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

Successful collection GET requests return matching objects. Successful delete operations commonly return the deleted object reference string.

```json
[
  {
    "_ref": "kerberoskey/<object-reference>",
    "domain": "<domain>"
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
<tr class="row-even"><td><p>domain</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>enctype</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>in_use</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>members</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>principal</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>upload_timestamp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>version</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
</tbody>
</table>
</section>
