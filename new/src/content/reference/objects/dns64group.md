---
layout: "layouts/object.njk"
title: "dns64group : DNS64 synthesis group object."
objectName: "dns64group"
objectTitle: "DNS64 synthesis group object"
description: "To support the increasing number of IPv6 and dual-stack networks, Infoblox DNS servers now support DNS64, a mechanism that synthesizes AAAA records from A records when no AAAA records exist."
sourcePath: "objects/dns64group.html"
permalink: "/reference/objects/dns64group/index.html"
---

<span id="module-dns64group"></span><span id="dns64group-dns64-synthesis-group-object"></span>

## Purpose

To support the increasing number of IPv6 and dual-stack networks, Infoblox DNS servers now support DNS64, a mechanism that synthesizes AAAA records from A records when no AAAA records exist.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/dns64group` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/dns64group` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`

<span id="object-reference"></span>

## Object References

<p>References to dns64group are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the DNS64 synthesis group object reference has
the following components:</p>
<blockquote><ul>
<li><p>The name of the DNS64 synthesis group object.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>dns64group/
ZG5zLm9wdGlvbl9kZWZpbml0aW9uJGluZm8uLmZhbHNlLjI1Mg:group1</p>
</dd>
</dl>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`clients`](#field-clients) | A/An Address ac struct array. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_dnssec_dns64`](#field-enable-dnssec-dns64) | Bool. | Optional/conditional | Yes | Yes | No |
| [`exclude`](#field-exclude) | A/An Address ac struct array. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see the following information . | Optional/conditional | Yes | Yes | Yes |
| [`mapped`](#field-mapped) | A/An Address ac struct array. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`prefix`](#field-prefix) | String. | Optional/conditional | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-clients">
<span id="clients"></span><span id="dns64group-clients"></span><span id="dns64group.clients"></span>

<h3 id="field-clients"><code>clients</code></h3>

<p>Access Control settings that contain IPv4 and IPv6 DNS clients and
networks to which the DNS server is allowed to send synthesized AAAA
records with the specified IPv6 prefix.</p>

| Attribute | Value |
|---|---|
| Type | A/An Address ac struct array. |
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



#### clients Examples

<div class="field-examples" data-field-example="field-clients">

Request body example:

```json
{
  "clients": ["<clients>"]
}
```

Response field example:

```json
{
  "_ref": "dns64group/<object-reference>",
  "clients": ["<clients>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="dns64group-comment"></span><span id="dns64group.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The descriptive comment for the DNS64 synthesis group object.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p></div>

#### comment Examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dns64group?comment=%3Ccomment%3E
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
  "_ref": "dns64group/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="dns64group-disable"></span><span id="dns64group.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether the DNS64 synthesis group is disabled.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The disable is part of the base object.</p></div>

#### disable Examples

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
  "_ref": "dns64group/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-dnssec-dns64">
<span id="enable-dnssec-dns64"></span><span id="dns64group-enable-dnssec-dns64"></span><span id="dns64group.enable_dnssec_dns64"></span>

<h3 id="field-enable-dnssec-dns64"><code>enable_dnssec_dns64</code></h3>

<p>Determines whether the DNS64 synthesis of AAAA records is enabled for
DNS64 synthesis groups that request DNSSEC data.</p>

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



#### enable_dnssec_dns64 Examples

<div class="field-examples" data-field-example="field-enable-dnssec-dns64">

Request body example:

```json
{
  "enable_dnssec_dns64": true
}
```

Response field example:

```json
{
  "_ref": "dns64group/<object-reference>",
  "enable_dnssec_dns64": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-exclude">
<span id="exclude"></span><span id="dns64group-exclude"></span><span id="dns64group.exclude"></span>

<h3 id="field-exclude"><code>exclude</code></h3>

<p>Access Control settings that contain IPv6 addresses or prefix ranges
that cannot be used by IPv6-only hosts, such as IP addresses in the
::ffff:0:0/96 network. When DNS server retrieves an AAAA record that
contains an IPv6 address that matches an excluded address, it does not
return the AAAA record. Instead it synthesizes an AAAA record from the
A record.</p>

| Attribute | Value |
|---|---|
| Type | A/An Address ac struct array. |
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



#### exclude Examples

<div class="field-examples" data-field-example="field-exclude">

Request body example:

```json
{
  "exclude": ["<exclude>"]
}
```

Response field example:

```json
{
  "_ref": "dns64group/<object-reference>",
  "exclude": ["<exclude>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="dns64group-extattrs"></span><span id="dns64group.extattrs"></span>

<h3 id="field-extattrs"><code>extattrs</code></h3>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/reference/extensible-attribute-reference/#extattrs-values">the following information</a>.</p>

| Attribute | Value |
|---|---|
| Type | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see the following information . |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>For how to search extensible attributes, see <a href="/reference/extensible-attribute-reference/#extattrs-search">the following information</a>.</p></div>



#### extattrs Examples

<div class="field-examples" data-field-example="field-extattrs">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dns64group?extattrs=%3Cextattrs%3E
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
  "_ref": "dns64group/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mapped">
<span id="mapped"></span><span id="dns64group-mapped"></span><span id="dns64group.mapped"></span>

<h3 id="field-mapped"><code>mapped</code></h3>

<p>Access Control settings that contain IPv4 addresses and networks for
which the DNS server can synthesize AAAA records with the specified
prefix.</p>

| Attribute | Value |
|---|---|
| Type | A/An Address ac struct array. |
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



#### mapped Examples

<div class="field-examples" data-field-example="field-mapped">

Request body example:

```json
{
  "mapped": ["<mapped>"]
}
```

Response field example:

```json
{
  "_ref": "dns64group/<object-reference>",
  "mapped": ["<mapped>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="dns64group-name"></span><span id="dns64group.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the DNS64 synthesis group object.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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

#### name Examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dns64group?name=%3Cname%3E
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
  "_ref": "dns64group/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-prefix">
<span id="prefix"></span><span id="dns64group-prefix"></span><span id="dns64group.prefix"></span>

<h3 id="field-prefix"><code>prefix</code></h3>

<p>The IPv6 prefix used for the synthesized AAAA records. The prefix
length must be /32, /40, /48, /56, /64 or /96, and all bits beyond the
specified length must be zero.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | 64:ff9b::/96 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>64:ff9b::/96</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### prefix Examples

<div class="field-examples" data-field-example="field-prefix">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/dns64group?prefix=%3Cprefix%3E
```

Request body example:

```json
{
  "prefix": "<prefix>"
}
```

Response field example:

```json
{
  "_ref": "dns64group/<object-reference>",
  "prefix": "<prefix>"
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-102-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-102-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-102-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-102-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-102-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-102-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-102-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-102-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-102-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-102-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dns64group?_return_fields=comment%2Cdisable%2Cname&_max_results=25"
```

</div>
<div id="tabs-102-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-102-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/dns64group"
params = {"_return_fields": "comment,disable,name", "_max_results": 25}

response = requests.get(
    url,
    params=params,
    auth=(username, password),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-102-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-102-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dns64group?_return_fields=comment%2Cdisable%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-102-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-102-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/dns64group?_return_fields=comment%2Cdisable%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' }
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
</div>

### Create Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-103-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-103-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-103-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-103-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-103-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-103-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-103-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-103-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-103-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/dns64group"
```

</div>
<div id="tabs-103-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "name": "<name>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/dns64group",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-103-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/dns64group"
```

</div>
<div id="tabs-103-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-103-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "name": "<name>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/dns64group"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-104-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-104-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-104-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-104-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-104-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-104-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-104-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-104-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-104-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-104-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "clients": ["<clients>"],   "comment": "<comment>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-104-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-104-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "clients": ["<clients>"],
  "comment": "<comment>"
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
<div id="tabs-104-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-104-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "clients": ["<clients>"],   "comment": "<comment>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-104-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-104-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "clients": ["<clients>"],
  "comment": "<comment>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>



## Success Response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "dns64group/<object-reference>",
    "clients": ["<clients>"]
  }
]
```

## Error Guidance

| Status | Common Cause | Action |
|---|---|---|
| 400 | Invalid field, invalid search modifier, malformed JSON, or unsupported operation. | Check field names, required fields, and object restrictions. |
| 401 | Missing or incorrect credentials. | Verify authentication variables and account status. |
| 403 | User lacks permission for this object or operation. | Review WAPI user permissions. |
| 404 | Object reference was not found. | Search again and use the returned `_ref`. |
| 500 | Appliance-side failure. | Retry if safe and collect the returned error body for troubleshooting. |

## Pagination, Filtering, And Return Fields

Use `_return_fields` to restrict fields, `_return_fields+` to add fields, `_max_results` to limit results, and `_paging=1&_return_as_object=1` for large result sets.

## Object Reference Handling

Object references are installation-specific. Search first, store the returned `_ref`, and use that value for read, update, or delete operations where those methods are documented above.

## Additional Object-Specific Notes

<h1>dns64group : DNS64 synthesis group object.</h1>
<p>To support the increasing number of IPv6 and dual-stack networks, Infoblox
DNS servers now support DNS64, a mechanism that synthesizes AAAA records
from A records when no AAAA records exist.</p>
<p>The DNS64 synthesis group specifies the IPv6 prefix for the synthesized
AAAA records. The Infoblox DNS server provides a default DNS64 synthesis
group with the well-known prefix 64:ff9b::/96 which is reserved for
representing IPv4 addresses in the IPv6 address space.</p>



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
<tr class="row-even"><td><p>clients</p></td>
<td><p>[struct]</p></td>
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
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_dnssec_dns64</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>exclude</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>mapped</p></td>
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
<tr class="row-even"><td><p>prefix</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
</tbody>
</table>
</section>
