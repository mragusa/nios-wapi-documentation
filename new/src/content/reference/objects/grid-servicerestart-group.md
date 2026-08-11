---
layout: "layouts/object.njk"
title: "grid:servicerestart:group : Service Restart Group object."
objectName: "grid:servicerestart:group"
objectTitle: "Service Restart Group object"
description: "The Grid Service Restart Group object provides the following information about the restart: applicable services, members, restart order, and periodicity."
sourcePath: "objects/grid.servicerestart.group.html"
permalink: "/reference/objects/grid-servicerestart-group/index.html"
---

<span id="module-grid:servicerestart:group"></span><span id="grid-servicerestart-group-service-restart-group-object"></span>

## Object reference

<p>References to grid:servicerestart:group are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the Service Restart Group object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the Service Restart Group</p></li>
</ul>
</blockquote>
<p>Example: grid:servicerestart:group/ZG5zLmJpbmRfY25h:restartgroup1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:servicerestart:group` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/grid:servicerestart:group` | Create operation against the object collection. Request body contains writable fields. |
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

- `name`
- `service`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`is_default`](#field-is-default) | Bool. | Optional/conditional | Yes | No | Yes |
| [`last_updated_time`](#field-last-updated-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`members`](#field-members) | String array. | Optional/conditional | Yes | Yes | No |
| [`mode`](#field-mode) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>SEQUENTIAL</p></li> <li><p>SIMULTANEOUS</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`position`](#field-position) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`recurring_schedule`](#field-recurring-schedule) | A/An <a href="/reference/structs/#struct-grid-servicerestart-group-schedule">Restart Group Schedule</a> struct. | Optional/conditional | Yes | Yes | No |
| [`requests`](#field-requests) | A/An <a href="#legacy-link">grid:servicerestart:request</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`service`](#field-service) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DHCP</p></li> <li><p>DNS</p></li> </ul> </dd> </dl> | Required | Yes | Yes | Yes |
| [`status`](#field-status) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="grid-servicerestart-group-comment"></span><span id="grid:servicerestart:group.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the Restart Group; maximum 256 characters.</p>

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
GET https://<host>/wapi/v2.13.7/grid:servicerestart:group?comment=%3Ccomment%3E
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
  "_ref": "grid:servicerestart:group/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="grid-servicerestart-group-extattrs"></span><span id="grid:servicerestart:group.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/grid:servicerestart:group?extattrs=%3Cextattrs%3E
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
  "_ref": "grid:servicerestart:group/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-default">
<span id="is-default"></span><span id="grid-servicerestart-group-is-default"></span><span id="grid:servicerestart:group.is_default"></span>

<h3 id="field-is-default"><code>is_default</code></h3>

<p>Determines if this Restart Group is the default group.</p>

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

<p>The is_default cannot be updated.</p>
<p>is_default cannot be written.</p></div>

#### is_default examples

<div class="field-examples" data-field-example="field-is-default">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:servicerestart:group?is_default=%3Cis_default%3E
```

Response field example:

```json
{
  "_ref": "grid:servicerestart:group/<object-reference>",
  "is_default": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-updated-time">
<span id="last-updated-time"></span><span id="grid-servicerestart-group-last-updated-time"></span><span id="grid:servicerestart:group.last_updated_time"></span>

<h3 id="field-last-updated-time"><code>last_updated_time</code></h3>

<p>The timestamp when the status of the latest request has changed.</p>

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

<p>The last_updated_time cannot be updated.</p>
<p>last_updated_time cannot be written.</p></div>

#### last_updated_time examples

<div class="field-examples" data-field-example="field-last-updated-time">

Response field example:

```json
{
  "_ref": "grid:servicerestart:group/<object-reference>",
  "last_updated_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-members">
<span id="members"></span><span id="grid-servicerestart-group-members"></span><span id="grid:servicerestart:group.members"></span>

<h3 id="field-members"><code>members</code></h3>

<p>The list of members belonging to the group.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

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
  "_ref": "grid:servicerestart:group/<object-reference>",
  "members": ["<members>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mode">
<span id="mode"></span><span id="grid-servicerestart-group-mode"></span><span id="grid:servicerestart:group.mode"></span>

<h3 id="field-mode"><code>mode</code></h3>

<p>The default restart method for this Restart Group.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>SEQUENTIAL</p></li> <li><p>SIMULTANEOUS</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | SIMULTANEOUS |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>SIMULTANEOUS</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### mode examples

<div class="field-examples" data-field-example="field-mode">

Request body example:

```json
{
  "mode": "<mode>"
}
```

Response field example:

```json
{
  "_ref": "grid:servicerestart:group/<object-reference>",
  "mode": "<mode>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="grid-servicerestart-group-name"></span><span id="grid:servicerestart:group.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of this Restart Group.</p>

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
GET https://<host>/wapi/v2.13.7/grid:servicerestart:group?name=%3Cname%3E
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
  "_ref": "grid:servicerestart:group/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-position">
<span id="position"></span><span id="grid-servicerestart-group-position"></span><span id="grid:servicerestart:group.position"></span>

<h3 id="field-position"><code>position</code></h3>

<p>The order to restart.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The position cannot be updated.</p>
<p>position cannot be written.</p></div>

#### position examples

<div class="field-examples" data-field-example="field-position">

Response field example:

```json
{
  "_ref": "grid:servicerestart:group/<object-reference>",
  "position": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recurring-schedule">
<span id="recurring-schedule"></span><span id="grid-servicerestart-group-recurring-schedule"></span><span id="grid:servicerestart:group.recurring_schedule"></span>

<h3 id="field-recurring-schedule"><code>recurring_schedule</code></h3>

<p>The recurring schedule for restart of a group.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-grid-servicerestart-group-schedule">Restart Group Schedule</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | See the Restart Group Schedule Setting struct for default values |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>See the Restart Group Schedule Setting struct for default values</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### recurring_schedule examples

<div class="field-examples" data-field-example="field-recurring-schedule">

Request body example:

```json
{
  "recurring_schedule": {"value":"<recurring_schedule>"}
}
```

Response field example:

```json
{
  "_ref": "grid:servicerestart:group/<object-reference>",
  "recurring_schedule": {"value":"<recurring_schedule>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-requests">
<span id="requests"></span><span id="grid-servicerestart-group-requests"></span><span id="grid:servicerestart:group.requests"></span>

<h3 id="field-requests"><code>requests</code></h3>

<p>The list of requests associated with a restart group.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="#legacy-link">grid:servicerestart:request</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The requests cannot be updated.</p>
<p>requests cannot be written.</p></div>

#### requests examples

<div class="field-examples" data-field-example="field-requests">

Response field example:

```json
{
  "_ref": "grid:servicerestart:group/<object-reference>",
  "requests": ["<requests>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-service">
<span id="service"></span><span id="grid-servicerestart-group-service"></span><span id="grid:servicerestart:group.service"></span>

<h3 id="field-service"><code>service</code></h3>

<p>The applicable service for this Restart Group.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DHCP</p></li> <li><p>DNS</p></li> </ul> </dd> </dl> |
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

<p>The service is part of the base object.</p></div>

#### service examples

<div class="field-examples" data-field-example="field-service">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/grid:servicerestart:group?service=%3Cservice%3E
```

Request body example:

```json
{
  "service": "<service>"
}
```

Response field example:

```json
{
  "_ref": "grid:servicerestart:group/<object-reference>",
  "service": "<service>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="grid-servicerestart-group-status"></span><span id="grid:servicerestart:group.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>The restart status for a restart group.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The status cannot be updated.</p>
<p>status cannot be written.</p></div>

#### status examples

<div class="field-examples" data-field-example="field-status">

Response field example:

```json
{
  "_ref": "grid:servicerestart:group/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-278-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-278-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-278-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-278-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-278-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-278-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-278-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-278-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-278-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-278-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-278-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-278-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-278-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-278-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:group?_return_fields=comment%2Cname%2Cservice&_max_results=25"
```

</div>
<div id="tabs-278-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-278-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:group?_return_fields=comment%2Cname%2Cservice&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-278-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-278-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/grid:servicerestart:group"
params = {"_return_fields": "comment,name,service", "_max_results": 25}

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
<div id="tabs-278-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-278-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:servicerestart:group?_return_fields=comment%2Cname%2Cservice&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-278-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-278-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/grid:servicerestart:group"}
    query := endpoint.Query()
    query.Set("_return_fields", "comment,name,service")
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
<div id="tabs-278-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-278-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:servicerestart:group", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,name,service"), ("_max_results", "25")])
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
<button id="tabs-279-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-279-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-279-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-279-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-279-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-279-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-279-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-279-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-279-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-279-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-279-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-279-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-279-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-279-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "service": "<service>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:group"
```

</div>
<div id="tabs-279-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-279-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "name": "<name>",   "service": "<service>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:servicerestart:group"
```

</div>
<div id="tabs-279-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-279-python-tab" data-language="python">

```python
import os
import requests

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "name": "<name>",
  "service": "<service>"
}

# Create requests target the object collection endpoint.
response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/grid:servicerestart:group",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-279-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-279-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "name": "<name>",
  "service": "<service>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/grid:servicerestart:group"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-279-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-279-go-tab" data-language="go">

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
  "name": "<name>",
  "service": "<service>"
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/grid:servicerestart:group", bytes.NewReader(payload))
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
<div id="tabs-279-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-279-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:servicerestart:group", host);
    let payload: Value = serde_json::from_str(r#"{
  "name": "<name>",
  "service": "<service>"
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
<button id="tabs-280-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-280-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-280-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-280-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-280-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-280-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-280-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-280-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-280-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-280-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-280-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-280-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-280-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-280-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "extattrs": "<extattrs>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-280-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-280-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "extattrs": "<extattrs>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-280-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-280-python-tab" data-language="python">

```python
import os
import requests

# PUT requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search.
payload = {
  "comment": "<comment>",
  "extattrs": "<extattrs>"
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
<div id="tabs-280-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-280-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "extattrs": "<extattrs>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-280-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-280-go-tab" data-language="go">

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
  "extattrs": "<extattrs>"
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
<div id="tabs-280-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-280-rust-tab" data-language="rust">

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
  "extattrs": "<extattrs>"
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
<button id="tabs-281-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-281-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-281-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-281-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-281-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-281-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-281-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-281-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-281-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-281-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-281-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-281-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-281-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-281-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-281-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-281-bash-tab" data-language="bash">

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
<div id="tabs-281-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-281-python-tab" data-language="python">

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
<div id="tabs-281-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-281-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-281-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-281-go-tab" data-language="go">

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
<div id="tabs-281-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-281-rust-tab" data-language="rust">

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
    "_ref": "grid:servicerestart:group/<object-reference>",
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
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>is_default</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>last_updated_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>members</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mode</p></td>
<td><p>String</p></td>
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
<tr class="row-odd"><td><p>position</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>recurring_schedule</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>requests</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>service</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
