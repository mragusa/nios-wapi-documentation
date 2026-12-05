---
layout: "layouts/object.njk"
title: "deleted_objects : The Deleted Objects object."
objectName: "deleted_objects"
objectTitle: "The Deleted Objects object"
description: "The Deleted Objects object is used to display information about deleted objects. You can retrieve it from the appliance only as a part of DB Objects response."
sourcePath: "objects/deleted_objects.html"
permalink: "/reference/objects/deleted-objects/index.html"
---

<span id="module-deleted_objects"></span><span id="deleted-objects-the-deleted-objects-object"></span>

## Object reference

<p>This object does not support references.</p>

## Endpoints

The legacy reference does not document standard REST operations for this object. Use the object-specific Function Calls section or the parent-object response that returns this object.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Read (retrieve)</p></li>
<li><p>Modify (update)</p></li>
<li><p>Read by object reference</p></li>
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
| [`object_type`](#field-object-type) | String. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-object-type">
<span id="object-type"></span><span id="deleted-objects-object-type"></span><span id="deleted_objects.object_type"></span>

<h3 id="field-object-type"><code>object_type</code></h3>

<p>The object type of the deleted object. This is undefined if the object
is not supported.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The object_type is part of the base object.</p>
<p>The object_type cannot be updated.</p>
<p>object_type cannot be written.</p></div>

#### object_type examples

<div class="field-examples" data-field-example="field-object-type">

Response field example:

```json
{
  "_ref": "deleted_objects/<object-reference>",
  "object_type": "<object_type>"
}
```

</div>

</section>

## Examples


### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-85-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-85-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-85-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-85-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-85-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-85-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-85-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-85-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-85-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-85-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-85-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-85-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-85-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-85-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   "https://${WAPI_HOST}/wapi/v2.13.7/db_objects?exclude_deleted=false&_return_fields=object_type%2Cobject%2Clast_sequence_id&_max_results=25"
```

</div>
<div id="tabs-85-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-85-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   "https://${WAPI_HOST}/wapi/v2.13.7/db_objects?exclude_deleted=false&_return_fields=object_type%2Cobject%2Clast_sequence_id&_max_results=25"
```

</div>
<div id="tabs-85-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-85-python-tab" data-language="python">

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

response = wapi.get(
    "db_objects",
    params={"exclude_deleted": "false", "_return_fields": "object_type,object,last_sequence_id", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-85-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-85-powershell-tab" data-language="powershell">

```powershell
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/db_objects?exclude_deleted=false&_return_fields=object_type%2Cobject%2Clast_sequence_id&_max_results=25"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' }
```

</div>
<div id="tabs-85-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-85-go-tab" data-language="go">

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

    object := newWAPIObject("db_objects", []string{"object_type", "object", "last_sequence_id"}, nil)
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
<div id="tabs-85-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-85-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/db_objects", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "object_type,object,last_sequence_id"), ("_max_results", "25")])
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

No regex-capable search field is established by this source snapshot.

Use only the read operations explicitly documented for this object; no executable regex request is inferred.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

The legacy reference does not document standard CRUD responses for this object. Function-only objects return the object-specific function response documented in the Function Calls section. Objects that are returned only as nested data use the response format of the parent object that returns them.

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

The legacy reference does not support standard object-reference read, update, or delete operations for this object. Use the documented collection query, search-only, or request-body behavior instead.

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
<tr class="row-even"><td><p>object_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
