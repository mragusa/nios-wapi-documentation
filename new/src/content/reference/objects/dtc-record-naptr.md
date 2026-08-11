---
layout: "layouts/object.njk"
title: "dtc:record:naptr : DTC NAPTR Record object."
objectName: "dtc:record:naptr"
objectTitle: "DTC NAPTR Record object"
description: "A DTC NAPTR object represents a DNS Traffic Control Naming Authority Pointer (DTC NAPTR) resource record. This resource record specifies a regular expression-based rewrite rule that, when applied to an existing string, produces a new domain name or URI."
sourcePath: "objects/dtc.record.naptr.html"
permalink: "/reference/objects/dtc-record-naptr/index.html"
---

<span id="module-dtc:record:naptr"></span><span id="dtc-record-naptr-dtc-naptr-record-object"></span>

<section id="note">
<h2>Note</h2>
<p>Parameter dtc_server is required for object searches.</p>
</section>

## Object reference

<p>References to dtc:record:naptr are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the DTC NAPTR Record object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the DTC Server object with which the record is associated</p></li>
<li><p>The order parameter of the record</p></li>
<li><p>The preference of the record</p></li>
<li><p>The replacement field of the record</p></li>
</ul>
</blockquote>
<p>Example: dtc:record:naptr/ZG5zLmJpbmRfY25h:dtcserver/111/222/replacement</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/dtc:record:naptr` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/dtc:record:naptr` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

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
- `order`
- `preference`
- `replacement`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dtc_server`](#field-dtc-server) | String. | Required | Yes | Yes | Yes |
| [`flags`](#field-flags) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`order`](#field-order) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`preference`](#field-preference) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`regexp`](#field-regexp) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`replacement`](#field-replacement) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`services`](#field-services) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`ttl`](#field-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`use_ttl`](#field-use-ttl) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="dtc-record-naptr-comment"></span><span id="dtc:record:naptr.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the record; maximum 256 characters.</p>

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



#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:record:naptr?comment=%3Ccomment%3E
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
  "_ref": "dtc:record:naptr/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="dtc-record-naptr-disable"></span><span id="dtc:record:naptr.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines if the record is disabled or not.
False means that the record is enabled.</p>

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
  "_ref": "dtc:record:naptr/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dtc-server">
<span id="dtc-server"></span><span id="dtc-record-naptr-dtc-server"></span><span id="dtc:record:naptr.dtc_server"></span>

<h3 id="field-dtc-server"><code>dtc_server</code></h3>

<p>The name of the DTC Server object with which the DTC record
is associated.</p>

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

<p>The dtc_server is part of the base object.</p>
<p>The dtc_server cannot be updated.</p></div>

#### dtc_server examples

<div class="field-examples" data-field-example="field-dtc-server">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:record:naptr?dtc_server=%3Cdtc_server%3E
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
  "_ref": "dtc:record:naptr/<object-reference>",
  "dtc_server": "<dtc_server>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-flags">
<span id="flags"></span><span id="dtc-record-naptr-flags"></span><span id="dtc:record:naptr.flags"></span>

<h3 id="field-flags"><code>flags</code></h3>

<p>The flags used to control the interpretation of the fields for an NAPTR
record object. Supported values for the flags field are “U”, “S”, “P”
and “A”.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | An empty string |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>An empty string</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### flags examples

<div class="field-examples" data-field-example="field-flags">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:record:naptr?flags=%3Cflags%3E
```

Request body example:

```json
{
  "flags": "<flags>"
}
```

Response field example:

```json
{
  "_ref": "dtc:record:naptr/<object-reference>",
  "flags": "<flags>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-order">
<span id="order"></span><span id="dtc-record-naptr-order"></span><span id="dtc:record:naptr.order"></span>

<h3 id="field-order"><code>order</code></h3>

<p>The order parameter of the NAPTR records. This parameter specifies the
order in which the NAPTR rules are applied when multiple rules are
present. Valid values are from 0 to 65535 (inclusive),
in <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> format.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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

<p>The order is part of the base object.</p></div>

#### order examples

<div class="field-examples" data-field-example="field-order">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:record:naptr?order=%3Corder%3E
```

Request body example:

```json
{
  "order": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:record:naptr/<object-reference>",
  "order": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-preference">
<span id="preference"></span><span id="dtc-record-naptr-preference"></span><span id="dtc:record:naptr.preference"></span>

<h3 id="field-preference"><code>preference</code></h3>

<p>The preference of the NAPTR record. The preference field determines the
order the NAPTR records are processed when multiple records with the
same order parameter are present. Valid values are from 0 to 65535
(inclusive), in <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> format.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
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

<p>The preference is part of the base object.</p></div>

#### preference examples

<div class="field-examples" data-field-example="field-preference">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:record:naptr?preference=%3Cpreference%3E
```

Request body example:

```json
{
  "preference": 10
}
```

Response field example:

```json
{
  "_ref": "dtc:record:naptr/<object-reference>",
  "preference": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-regexp">
<span id="regexp"></span><span id="dtc-record-naptr-regexp"></span><span id="dtc:record:naptr.regexp"></span>

<h3 id="field-regexp"><code>regexp</code></h3>

<p>The regular expression-based rewriting rule of the NAPTR record. This
should be a POSIX compliant regular expression, including the
substitution rule and flags. Refer to RFC 2915 for the field syntax
details.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | An empty string |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>An empty string</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The regexp is part of the base object.</p></div>

#### regexp examples

<div class="field-examples" data-field-example="field-regexp">

Request body example:

```json
{
  "regexp": "<regexp>"
}
```

Response field example:

```json
{
  "_ref": "dtc:record:naptr/<object-reference>",
  "regexp": "<regexp>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-replacement">
<span id="replacement"></span><span id="dtc-record-naptr-replacement"></span><span id="dtc:record:naptr.replacement"></span>

<h3 id="field-replacement"><code>replacement</code></h3>

<p>The replacement field of the NAPTR record object. For nonterminal NAPTR
records, this field specifies the next domain name to look up.
This value can be in unicode format.</p>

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

<p>The replacement is part of the base object.</p></div>

#### replacement examples

<div class="field-examples" data-field-example="field-replacement">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:record:naptr?replacement=%3Creplacement%3E
```

Request body example:

```json
{
  "replacement": "<replacement>"
}
```

Response field example:

```json
{
  "_ref": "dtc:record:naptr/<object-reference>",
  "replacement": "<replacement>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-services">
<span id="services"></span><span id="dtc-record-naptr-services"></span><span id="dtc:record:naptr.services"></span>

<h3 id="field-services"><code>services</code></h3>

<p>The services field of the NAPTR record object; maximum 128 characters.
The services field contains protocol and service identifiers, such as
“http+E2U” or “SIPS+D2T”.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | An empty string |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>An empty string</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The services is part of the base object.</p></div>

#### services examples

<div class="field-examples" data-field-example="field-services">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dtc:record:naptr?services=%3Cservices%3E
```

Request body example:

```json
{
  "services": "<services>"
}
```

Response field example:

```json
{
  "_ref": "dtc:record:naptr/<object-reference>",
  "services": "<services>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ttl">
<span id="ttl"></span><span id="dtc-record-naptr-ttl"></span><span id="dtc:record:naptr.ttl"></span>

<h3 id="field-ttl"><code>ttl</code></h3>

<p>The Time to Live (TTL) value.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ttl is associated with the field <a href="/reference/objects/dtc-record-naptr/#dtc-record-naptr-use-ttl">use_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "dtc:record:naptr/<object-reference>",
  "ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ttl">
<span id="use-ttl"></span><span id="dtc-record-naptr-use-ttl"></span><span id="dtc:record:naptr.use_ttl"></span>

<h3 id="field-use-ttl"><code>use_ttl</code></h3>

<p>Use flag for: ttl</p>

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
  "_ref": "dtc:record:naptr/<object-reference>",
  "use_ttl": true
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-177-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-177-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-177-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-177-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-177-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-177-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-177-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-177-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-177-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-177-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-177-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-177-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-177-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-177-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:record:naptr?_return_fields=dtc_server%2Corder%2Cpreference%2Cregexp&_max_results=25"
```

</div>
<div id="tabs-177-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-177-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:record:naptr?_return_fields=dtc_server%2Corder%2Cpreference%2Cregexp&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-177-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-177-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/dtc:record:naptr"
params = {"_return_fields": "dtc_server,order,preference,regexp", "_max_results": 25}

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
<div id="tabs-177-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-177-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/dtc:record:naptr?_return_fields=dtc_server%2Corder%2Cpreference%2Cregexp&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-177-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-177-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/dtc:record:naptr"}
    query := endpoint.Query()
    query.Set("_return_fields", "dtc_server,order,preference,regexp")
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
<div id="tabs-177-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-177-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc:record:naptr", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "dtc_server,order,preference,regexp"), ("_max_results", "25")])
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
<button id="tabs-178-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-178-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-178-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-178-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-178-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-178-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-178-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-178-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-178-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-178-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-178-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-178-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-178-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-178-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "dtc_server": "<dtc_server>",   "order": "<order>",   "preference": "<preference>",   "replacement": "<replacement>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:record:naptr"
```

</div>
<div id="tabs-178-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-178-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "dtc_server": "<dtc_server>",   "order": "<order>",   "preference": "<preference>",   "replacement": "<replacement>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dtc:record:naptr"
```

</div>
<div id="tabs-178-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-178-python-tab" data-language="python">

```python
import os
import requests

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "dtc_server": "<dtc_server>",
  "order": "<order>",
  "preference": "<preference>",
  "replacement": "<replacement>"
}

# Create requests target the object collection endpoint.
response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/dtc:record:naptr",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-178-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-178-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "dtc_server": "<dtc_server>",
  "order": "<order>",
  "preference": "<preference>",
  "replacement": "<replacement>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dtc:record:naptr"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-178-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-178-go-tab" data-language="go">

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
  "dtc_server": "<dtc_server>",
  "order": "<order>",
  "preference": "<preference>",
  "replacement": "<replacement>"
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/dtc:record:naptr", bytes.NewReader(payload))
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
<div id="tabs-178-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-178-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/dtc:record:naptr", host);
    let payload: Value = serde_json::from_str(r#"{
  "dtc_server": "<dtc_server>",
  "order": "<order>",
  "preference": "<preference>",
  "replacement": "<replacement>"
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
<button id="tabs-179-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-179-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-179-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-179-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-179-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-179-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-179-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-179-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-179-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-179-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-179-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-179-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-179-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-179-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "disable": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-179-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-179-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "disable": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-179-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-179-python-tab" data-language="python">

```python
import os
import requests

# PUT requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search.
payload = {
  "comment": "<comment>",
  "disable": True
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
<div id="tabs-179-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-179-powershell-tab" data-language="powershell">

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
<div id="tabs-179-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-179-go-tab" data-language="go">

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
  "disable": true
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
<div id="tabs-179-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-179-rust-tab" data-language="rust">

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
<button id="tabs-180-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-180-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-180-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-180-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-180-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-180-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-180-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-180-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-180-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-180-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-180-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-180-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-180-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-180-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-180-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-180-bash-tab" data-language="bash">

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
<div id="tabs-180-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-180-python-tab" data-language="python">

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
<div id="tabs-180-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-180-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-180-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-180-go-tab" data-language="go">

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
<div id="tabs-180-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-180-rust-tab" data-language="rust">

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
    "_ref": "dtc:record:naptr/<object-reference>",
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
<tr class="row-odd"><td><p>flags</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>order</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>preference</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>regexp</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>replacement</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>services</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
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
</tbody>
</table>
</section>
