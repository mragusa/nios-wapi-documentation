---
layout: "layouts/object.njk"
title: "vlanrange : VLAN Range object."
objectName: "vlanrange"
objectTitle: "VLAN Range object"
description: "WAPI object reference and examples."
sourcePath: "objects/vlanrange.html"
permalink: "/reference/objects/vlanrange/index.html"
---

<span id="module-vlanrange"></span><span id="vlanrange-vlan-range-object"></span>

## Object reference

<p>References to vlanrange are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the vlanrange object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the VLAN View to which this VLAN Range belongs.</p></li>
<li><p>Name of the VLAN Range.</p></li>
<li><p>Start vlan id of the VLAN Range.</p></li>
<li><p>End vlan id of the VLAN Range.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>vlanrange/ZG5zLm5ldHdvcmskMTAuMC4wLjAvMjQvMA:vl_view1/vl_range1/1/10</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/vlanrange` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/vlanrange` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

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

- `end_vlan_id`
- `name`
- `pre_create_vlan`
- `start_vlan_id`
- `vlan_name_prefix`
- `vlan_view`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`end_vlan_id`](#field-end-vlan-id) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`pre_create_vlan`](#field-pre-create-vlan) | Bool. | Required | Yes | Yes | No |
| [`start_vlan_id`](#field-start-vlan-id) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`vlan_name_prefix`](#field-vlan-name-prefix) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | No |
| [`vlan_view`](#field-vlan-view) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Required | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="vlanrange-comment"></span><span id="vlanrange.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>A descriptive comment for this VLAN Range.</p>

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
GET https://<host>/wapi/v2.13.7/vlanrange?comment=%3Ccomment%3E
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
  "_ref": "vlanrange/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-end-vlan-id">
<span id="end-vlan-id"></span><span id="vlanrange-end-vlan-id"></span><span id="vlanrange.end_vlan_id"></span>

<h3 id="field-end-vlan-id"><code>end_vlan_id</code></h3>

<p>End ID for VLAN Range.</p>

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
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The end_vlan_id is part of the base object.</p></div>

#### end_vlan_id examples

<div class="field-examples" data-field-example="field-end-vlan-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vlanrange?end_vlan_id=%3Cend_vlan_id%3E
```

Request body example:

```json
{
  "end_vlan_id": 10
}
```

Response field example:

```json
{
  "_ref": "vlanrange/<object-reference>",
  "end_vlan_id": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="vlanrange-extattrs"></span><span id="vlanrange.extattrs"></span>

<h3 id="field-extattrs"><code>extattrs</code></h3>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/reference/extensible-attribute-reference/#extattrs-values">the following information</a>.</p>

| Attribute | Value |
|---|---|
| Type | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/vlanrange?extattrs=%3Cextattrs%3E
```

Request body example:

```json
{
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

Response field example:

```json
{
  "_ref": "vlanrange/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="vlanrange-name"></span><span id="vlanrange.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>Name of the VLAN Range.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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
GET https://<host>/wapi/v2.13.7/vlanrange?name=%3Cname%3E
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
  "_ref": "vlanrange/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pre-create-vlan">
<span id="pre-create-vlan"></span><span id="vlanrange-pre-create-vlan"></span><span id="vlanrange.pre_create_vlan"></span>

<h3 id="field-pre-create-vlan"><code>pre_create_vlan</code></h3>

<p>If set on creation VLAN objects will be created
once VLAN Range created.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required and can be specifiedonly on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### pre_create_vlan examples

<div class="field-examples" data-field-example="field-pre-create-vlan">

Request body example:

```json
{
  "pre_create_vlan": true
}
```

Response field example:

```json
{
  "_ref": "vlanrange/<object-reference>",
  "pre_create_vlan": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-start-vlan-id">
<span id="start-vlan-id"></span><span id="vlanrange-start-vlan-id"></span><span id="vlanrange.start_vlan_id"></span>

<h3 id="field-start-vlan-id"><code>start_vlan_id</code></h3>

<p>Start ID for VLAN Range.</p>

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
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The start_vlan_id is part of the base object.</p></div>

#### start_vlan_id examples

<div class="field-examples" data-field-example="field-start-vlan-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vlanrange?start_vlan_id=%3Cstart_vlan_id%3E
```

Request body example:

```json
{
  "start_vlan_id": 10
}
```

Response field example:

```json
{
  "_ref": "vlanrange/<object-reference>",
  "start_vlan_id": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vlan-name-prefix">
<span id="vlan-name-prefix"></span><span id="vlanrange-vlan-name-prefix"></span><span id="vlanrange.vlan_name_prefix"></span>

<h3 id="field-vlan-name-prefix"><code>vlan_name_prefix</code></h3>

<p>If set on creation prefix string will be used for VLAN name.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required and can be specifiedonly on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### vlan_name_prefix examples

<div class="field-examples" data-field-example="field-vlan-name-prefix">

Request body example:

```json
{
  "vlan_name_prefix": "<vlan_name_prefix>"
}
```

Response field example:

```json
{
  "_ref": "vlanrange/<object-reference>",
  "vlan_name_prefix": "<vlan_name_prefix>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vlan-view">
<span id="vlan-view"></span><span id="vlanrange-vlan-view"></span><span id="vlanrange.vlan_view"></span>

<h3 id="field-vlan-view"><code>vlan_view</code></h3>

<p>The VLAN View to which this VLAN Range belongs.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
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

<p>The vlan_view is part of the base object.</p></div>

#### vlan_view examples

<div class="field-examples" data-field-example="field-vlan-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/vlanrange?vlan_view=%3Cvlan_view%3E
```

Request body example:

```json
{
  "vlan_view": "<vlan_view>"
}
```

Response field example:

```json
{
  "_ref": "vlanrange/<object-reference>",
  "vlan_view": "<vlan_view>"
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="next-available-vlan-id">
<a id="vlanrange-next-available-vlan-id"></a><h3>next_available_vlan_id</h3>
<p>This function retrieves the next available VLAN IDs in the VLAN Range.</p>
<p>This function supports multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>exclude</strong> ( String array. )
A list of VLAN IDs to exclude.</p>
<p><strong>num</strong> ( Unsigned integer. )
The number of VLAN IDs you are requesting.</p>
<p><strong>Output fields</strong></p>
<p><strong>vlan_ids</strong> ( String array. )
The requested VLAN IDs addresses.</p>
</section>
</section>

## Delete arguments

Every documented legacy delete argument is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`delete_vlans`](#field-delete-vlans) | Bool. | Delete argument | No | No | No |

<section class="field-detail" aria-labelledby="field-delete-vlans">
<span id="delete-vlans"></span><span id="vlanrange-delete-vlans"></span><span id="vlanrange.delete_vlans"></span>

<h3 id="field-delete-vlans"><code>delete_vlans</code></h3>

<p>Vlans delete option. Determines whether all child objects should
be removed alongside with the VLAN Range or child objects should
be assigned to another parental VLAN Range/View. By default child
objects are re-parented.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable on update | No |
| Searchable | No |






<div class="field-notes"><strong>Additional notes:</strong>

<p>delete_vlans is a delete argument.</p></div>

#### delete_vlans examples

<div class="field-examples" data-field-example="field-delete-vlans">

Delete argument example:

```text
DELETE https://<host>/wapi/v2.13.7/<object-reference>?delete_vlans=%3Cdelete_vlans%3E
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-808-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-808-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-808-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-808-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-808-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-808-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-808-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-808-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-808-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-808-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-808-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-808-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-808-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-808-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlanrange?_return_fields=end_vlan_id%2Cname%2Cstart_vlan_id%2Cvlan_view&_max_results=25"
```

</div>
<div id="tabs-808-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-808-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/vlanrange?_return_fields=end_vlan_id%2Cname%2Cstart_vlan_id%2Cvlan_view&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-808-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-808-python-tab" data-language="python">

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
    "vlanrange",
    params={"_return_fields": "end_vlan_id,name,start_vlan_id,vlan_view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-808-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-808-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/vlanrange?_return_fields=end_vlan_id%2Cname%2Cstart_vlan_id%2Cvlan_view&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-808-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-808-go-tab" data-language="go">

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

    object := newWAPIObject("vlanrange", []string{"end_vlan_id", "name", "start_vlan_id", "vlan_view"}, nil)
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
<div id="tabs-808-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-808-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/vlanrange", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "end_vlan_id,name,start_vlan_id,vlan_view"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/vlanrange?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-809-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-809-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-809-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-809-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-809-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-809-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-809-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-809-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-809-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-809-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-809-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-809-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-809-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-809-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "end_vlan_id": "<end_vlan_id>",   "name": "<name>",   "pre_create_vlan": "<pre_create_vlan>",   "start_vlan_id": "<start_vlan_id>",   "vlan_name_prefix": "<vlan_name_prefix>",   "vlan_view": "<vlan_view>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlanrange"
```

</div>
<div id="tabs-809-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-809-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "end_vlan_id": "<end_vlan_id>",   "name": "<name>",   "pre_create_vlan": "<pre_create_vlan>",   "start_vlan_id": "<start_vlan_id>",   "vlan_name_prefix": "<vlan_name_prefix>",   "vlan_view": "<vlan_view>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/vlanrange"
```

</div>
<div id="tabs-809-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-809-python-tab" data-language="python">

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
  "end_vlan_id": "<end_vlan_id>",
  "name": "<name>",
  "pre_create_vlan": "<pre_create_vlan>",
  "start_vlan_id": "<start_vlan_id>",
  "vlan_name_prefix": "<vlan_name_prefix>",
  "vlan_view": "<vlan_view>"
}

# Create operations target the object collection endpoint.
response = wapi.post("vlanrange", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-809-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-809-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "end_vlan_id": "<end_vlan_id>",
  "name": "<name>",
  "pre_create_vlan": "<pre_create_vlan>",
  "start_vlan_id": "<start_vlan_id>",
  "vlan_name_prefix": "<vlan_name_prefix>",
  "vlan_view": "<vlan_view>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/vlanrange"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-809-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-809-go-tab" data-language="go">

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
  "end_vlan_id": "<end_vlan_id>",
  "name": "<name>",
  "pre_create_vlan": "<pre_create_vlan>",
  "start_vlan_id": "<start_vlan_id>",
  "vlan_name_prefix": "<vlan_name_prefix>",
  "vlan_view": "<vlan_view>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("vlanrange", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-809-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-809-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/vlanrange", host);
    let payload: Value = serde_json::from_str(r#"{
  "end_vlan_id": "<end_vlan_id>",
  "name": "<name>",
  "pre_create_vlan": "<pre_create_vlan>",
  "start_vlan_id": "<start_vlan_id>",
  "vlan_name_prefix": "<vlan_name_prefix>",
  "vlan_view": "<vlan_view>"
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
<button id="tabs-810-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-810-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-810-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-810-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-810-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-810-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-810-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-810-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-810-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-810-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-810-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-810-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-810-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-810-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "end_vlan_id": 10 }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-810-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-810-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "end_vlan_id": 10 }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-810-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-810-python-tab" data-language="python">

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
  "end_vlan_id": 10
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-810-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-810-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "end_vlan_id": 10
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-810-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-810-go-tab" data-language="go">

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
  "end_vlan_id": 10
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
<div id="tabs-810-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-810-rust-tab" data-language="rust">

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
  "end_vlan_id": 10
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
<button id="tabs-811-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-811-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-811-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-811-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-811-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-811-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-811-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-811-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-811-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-811-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-811-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-811-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-811-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-811-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-811-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-811-bash-tab" data-language="bash">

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
<div id="tabs-811-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-811-python-tab" data-language="python">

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
<div id="tabs-811-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-811-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-811-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-811-go-tab" data-language="go">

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
<div id="tabs-811-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-811-rust-tab" data-language="rust">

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
    "_ref": "vlanrange/<object-reference>",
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
<tr class="row-odd"><td><p>end_vlan_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt;</p></td>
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
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>pre_create_vlan</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>start_vlan_id</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>vlan_name_prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vlan_view</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>

<section id="delete-arguments-list">
<h2>Delete Arguments List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Argument</p></th>
<th class="head"><p>Type</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>delete_vlans</p></td>
<td><p>Bool</p></td>
</tr>
</tbody>
</table>
</section>
