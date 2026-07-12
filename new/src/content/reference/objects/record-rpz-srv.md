---
layout: "layouts/object.njk"
title: "record:rpz:srv : Response Policy Zone Substitute SRV Record Rule object."
objectName: "record:rpz:srv"
objectTitle: "Response Policy Zone Substitute SRV Record Rule object"
description: "An RPZ Substitute (SRV Record) Rule object represents the substitution rule for DNS SRV records."
sourcePath: "objects/record.rpz.srv.html"
permalink: "/reference/objects/record-rpz-srv/index.html"
---

<span id="module-record:rpz:srv"></span><span id="record-rpz-srv-response-policy-zone-substitute-srv-record-rule-object"></span>

## Purpose

An RPZ Substitute (SRV Record) Rule object represents the substitution rule for DNS SRV records.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/record:rpz:srv` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/record:rpz:srv` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `name`
- `port`
- `priority`
- `rp_zone`
- `target`
- `weight`

<span id="object-reference"></span>

## Object References

<p>References to record:rpz:srv are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a Substitute (SRV Record) Rule object reference has the
following components:</p>
<blockquote><ul>
<li><p>Name of the record</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: record:rpz:srv/ZG5zLmhvc3RjkuMC4xLg:some.name.com/default</p>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Permissions</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see the following information . | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`port`](#field-port) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`priority`](#field-priority) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`rp_zone`](#field-rp-zone) | String. | Required | Yes | Yes | No |
| [`target`](#field-target) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`ttl`](#field-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`use_ttl`](#field-use-ttl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`view`](#field-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`weight`](#field-weight) | Unsigned integer. | Required | Yes | Yes | Yes |
| [`zone`](#field-zone) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="record-rpz-srv-comment"></span><span id="record:rpz:srv.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The comment for the record; maximum 256 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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



#### comment Examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:rpz:srv?comment=%3Ccomment%3E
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
  "_ref": "record:rpz:srv/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="record-rpz-srv-disable"></span><span id="record:rpz:srv.disable"></span>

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
  "_ref": "record:rpz:srv/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="record-rpz-srv-extattrs"></span><span id="record:rpz:srv.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/record:rpz:srv?extattrs=%3Cextattrs%3E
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
  "_ref": "record:rpz:srv/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="record-rpz-srv-name"></span><span id="record:rpz:srv.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name for a record in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> format.
This value cannot be in unicode format.</p>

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
GET https://<host>/wapi/v2.13.7/record:rpz:srv?name=%3Cname%3E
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
  "_ref": "record:rpz:srv/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port">
<span id="port"></span><span id="record-rpz-srv-port"></span><span id="record:rpz:srv.port"></span>

<h3 id="field-port"><code>port</code></h3>

<p>The port of the Substitute (SRV Record) Rule. Valid values are from 0 to 65535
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
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The port is part of the base object.</p></div>

#### port Examples

<div class="field-examples" data-field-example="field-port">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:rpz:srv?port=%3Cport%3E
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
  "_ref": "record:rpz:srv/<object-reference>",
  "port": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-priority">
<span id="priority"></span><span id="record-rpz-srv-priority"></span><span id="record:rpz:srv.priority"></span>

<h3 id="field-priority"><code>priority</code></h3>

<p>The priority of the Substitute (SRV Record) Rule. Valid values are from 0 to
65535 (inclusive), in <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> format.</p>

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

<p>The priority is part of the base object.</p></div>

#### priority Examples

<div class="field-examples" data-field-example="field-priority">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:rpz:srv?priority=%3Cpriority%3E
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
  "_ref": "record:rpz:srv/<object-reference>",
  "priority": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rp-zone">
<span id="rp-zone"></span><span id="record-rpz-srv-rp-zone"></span><span id="record:rpz:srv.rp_zone"></span>

<h3 id="field-rp-zone"><code>rp_zone</code></h3>

<p>The name of a response policy zone in which the record resides.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### rp_zone Examples

<div class="field-examples" data-field-example="field-rp-zone">

Request body example:

```json
{
  "rp_zone": "<rp_zone>"
}
```

Response field example:

```json
{
  "_ref": "record:rpz:srv/<object-reference>",
  "rp_zone": "<rp_zone>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-target">
<span id="target"></span><span id="record-rpz-srv-target"></span><span id="record:rpz:srv.target"></span>

<h3 id="field-target"><code>target</code></h3>

<p>The target of the Substitute (SRV Record) Rule in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> format.
This value can be in unicode format.</p>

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
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The target is part of the base object.</p></div>

#### target Examples

<div class="field-examples" data-field-example="field-target">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:rpz:srv?target=%3Ctarget%3E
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
  "_ref": "record:rpz:srv/<object-reference>",
  "target": "<target>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ttl">
<span id="ttl"></span><span id="record-rpz-srv-ttl"></span><span id="record:rpz:srv.ttl"></span>

<h3 id="field-ttl"><code>ttl</code></h3>

<p>The Time To Live (TTL) value for record. A <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> that represents
the duration, in seconds, for which the record is valid (cached). Zero
indicates that the record should not be cached.</p>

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

<p>ttl is associated with the field <a href="/reference/objects/record-rpz-srv/#record-rpz-srv-use-ttl">use_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ttl Examples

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
  "_ref": "record:rpz:srv/<object-reference>",
  "ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ttl">
<span id="use-ttl"></span><span id="record-rpz-srv-use-ttl"></span><span id="record:rpz:srv.use_ttl"></span>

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



#### use_ttl Examples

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
  "_ref": "record:rpz:srv/<object-reference>",
  "use_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-view">
<span id="view"></span><span id="record-rpz-srv-view"></span><span id="record:rpz:srv.view"></span>

<h3 id="field-view"><code>view</code></h3>

<p>The name of the DNS View in which the record resides. Example: “external”.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | The default DNS view |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default DNS view</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The view is part of the base object.</p></div>

#### view Examples

<div class="field-examples" data-field-example="field-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:rpz:srv?view=%3Cview%3E
```

Request body example:

```json
{
  "view": "<view>"
}
```

Response field example:

```json
{
  "_ref": "record:rpz:srv/<object-reference>",
  "view": "<view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-weight">
<span id="weight"></span><span id="record-rpz-srv-weight"></span><span id="record:rpz:srv.weight"></span>

<h3 id="field-weight"><code>weight</code></h3>

<p>The weight of the Substitute (SRV Record) Rule. Valid values are from 0 to
65535 (inclusive), in <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> format.</p>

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

<p>The weight is part of the base object.</p></div>

#### weight Examples

<div class="field-examples" data-field-example="field-weight">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:rpz:srv?weight=%3Cweight%3E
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
  "_ref": "record:rpz:srv/<object-reference>",
  "weight": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone">
<span id="zone"></span><span id="record-rpz-srv-zone"></span><span id="record:rpz:srv.zone"></span>

<h3 id="field-zone"><code>zone</code></h3>

<p>The name of the zone in which the record resides. Example: “zone.com”.
If a view is not specified when searching by zone, the default view is used.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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

<p>The zone cannot be updated.</p>
<p>zone cannot be written.</p></div>

#### zone Examples

<div class="field-examples" data-field-example="field-zone">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:rpz:srv?zone=%3Czone%3E
```

Response field example:

```json
{
  "_ref": "record:rpz:srv/<object-reference>",
  "zone": "<zone>"
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-503-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-503-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-503-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-503-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-503-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-503-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-503-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-503-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-503-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-503-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:rpz:srv?_return_fields=name%2Cport%2Cpriority%2Ctarget&_max_results=25"
```

</div>
<div id="tabs-503-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-503-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/record:rpz:srv"
params = {"_return_fields": "name,port,priority,target", "_max_results": 25}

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
<div id="tabs-503-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-503-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:rpz:srv?_return_fields=name%2Cport%2Cpriority%2Ctarget&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-503-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-503-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/record:rpz:srv?_return_fields=name%2Cport%2Cpriority%2Ctarget&_max_results=25"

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
<button id="tabs-504-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-504-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-504-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-504-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-504-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-504-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-504-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-504-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-504-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-504-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>",   "port": "<port>",   "priority": "<priority>",   "rp_zone": "<rp_zone>",   "target": "<target>",   "weight": "<weight>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:rpz:srv"
```

</div>
<div id="tabs-504-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-504-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "name": "<name>",
  "port": "<port>",
  "priority": "<priority>",
  "rp_zone": "<rp_zone>",
  "target": "<target>",
  "weight": "<weight>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/record:rpz:srv",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-504-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-504-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "name": "<name>",   "port": "<port>",   "priority": "<priority>",   "rp_zone": "<rp_zone>",   "target": "<target>",   "weight": "<weight>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:rpz:srv"
```

</div>
<div id="tabs-504-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-504-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "name": "<name>",
  "port": "<port>",
  "priority": "<priority>",
  "rp_zone": "<rp_zone>",
  "target": "<target>",
  "weight": "<weight>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/record:rpz:srv"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-505-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-505-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-505-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-505-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-505-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-505-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-505-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-505-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-505-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-505-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "disable": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-505-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-505-python-tab" data-language="python">

```python
import os
import requests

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
<div id="tabs-505-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-505-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "comment": "<comment>",   "disable": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-505-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-505-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "comment": "<comment>",
  "disable": true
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
    "_ref": "record:rpz:srv/<object-reference>",
    "comment": "<comment>"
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

<h1>record:rpz:srv : Response Policy Zone Substitute SRV Record Rule object.</h1>
<p>An RPZ Substitute (SRV Record) Rule object represents the substitution rule
for DNS SRV records.</p>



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
<tr class="row-even"><td><p>port</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>priority</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>rp_zone</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>target</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>weight</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
