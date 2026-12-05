---
layout: "layouts/object.njk"
title: "record:ds : DNS DS record object."
objectName: "record:ds"
objectTitle: "DNS DS record object"
description: "The DS key record is a part of the DNS security extension records. The DS RR contains a hash of a child zone’s KSK and can be used as a trust anchor in some security-aware resolvers and to create a secure delegation point for a signed subzone in DNS servers. It is used to authorize the DNSKEY records of the child zone and thus to establish the DNSSEC chain of trust."
sourcePath: "objects/record.ds.html"
permalink: "/reference/objects/record-ds/index.html"
---

<span id="module-record:ds"></span><span id="record-ds-dns-ds-record-object"></span>

## Object reference

<p>References to record:ds are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a DNS DS object reference has the following components:</p>
<blockquote><ul>
<li><p>The name of the record.</p></li>
<li><p>The name of the view.</p></li>
</ul>
</blockquote>
<p>Example: record:ds/ZG5zLmJpsaG9zdA:us.example.com/default.external</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/record:ds` | Collection query. Returns matching objects; request body is not used. |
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
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`algorithm`](#field-algorithm) | String. Valid values are: DSA ECDSAP256SHA256 ECDSAP384SHA384 NSEC3DSA NSEC3RSASHA1 RSAMD5 RSASHA1 RSASHA256 RSASHA512 | Optional/conditional | Yes | No | Yes |
| [`cloud_info`](#field-cloud-info) | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`creation_time`](#field-creation-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`creator`](#field-creator) | String. Valid values are: SYSTEM | Optional/conditional | Yes | No | Yes |
| [`digest`](#field-digest) | String. | Optional/conditional | Yes | No | No |
| [`digest_type`](#field-digest-type) | String. Valid values are: SHA1 SHA256 | Optional/conditional | Yes | No | Yes |
| [`dns_name`](#field-dns-name) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | No |
| [`key_tag`](#field-key-tag) | Unsigned integer. | Optional/conditional | Yes | No | Yes |
| [`last_queried`](#field-last-queried) | Timestamp. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String. | Optional/conditional | Yes | No | Yes |
| [`ttl`](#field-ttl) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`use_ttl`](#field-use-ttl) | Bool. | Optional/conditional | Yes | No | No |
| [`view`](#field-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`zone`](#field-zone) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-algorithm">
<span id="algorithm"></span><span id="record-ds-algorithm"></span><span id="record:ds.algorithm"></span>

<h3 id="field-algorithm"><code>algorithm</code></h3>

<p>The algorithm of the DNSKEY RR to which this DS RR refers.
It uses the same algorithm values and types as the corresponding DNSKEY RR.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: DSA ECDSAP256SHA256 ECDSAP384SHA384 NSEC3DSA NSEC3RSASHA1 RSAMD5 RSASHA1 RSASHA256 RSASHA512 |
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

<p>The algorithm cannot be updated.</p>
<p>algorithm cannot be written.</p></div>

#### algorithm examples

<div class="field-examples" data-field-example="field-algorithm">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:ds?algorithm=%3Calgorithm%3E
```

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "algorithm": "<algorithm>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-info">
<span id="cloud-info"></span><span id="record-ds-cloud-info"></span><span id="record:ds.cloud_info"></span>

<h3 id="field-cloud-info"><code>cloud_info</code></h3>

<p>Structure containing all cloud API related information for this object.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The cloud_info cannot be updated.</p>
<p>cloud_info cannot be written.</p></div>

#### cloud_info examples

<div class="field-examples" data-field-example="field-cloud-info">

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "cloud_info": {"value":"<cloud_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="record-ds-comment"></span><span id="record:ds.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The comment for the record.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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

<p>The comment cannot be updated.</p>
<p>comment cannot be written.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:ds?comment=%3Ccomment%3E
```

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-creation-time">
<span id="creation-time"></span><span id="record-ds-creation-time"></span><span id="record:ds.creation_time"></span>

<h3 id="field-creation-time"><code>creation_time</code></h3>

<p>The creation time of the record.</p>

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

<p>The creation_time cannot be updated.</p>
<p>creation_time cannot be written.</p></div>

#### creation_time examples

<div class="field-examples" data-field-example="field-creation-time">

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "creation_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-creator">
<span id="creator"></span><span id="record-ds-creator"></span><span id="record:ds.creator"></span>

<h3 id="field-creator"><code>creator</code></h3>

<p>Creator of the record.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: SYSTEM |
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

<p>The creator cannot be updated.</p>
<p>creator cannot be written.</p></div>

#### creator examples

<div class="field-examples" data-field-example="field-creator">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:ds?creator=%3Ccreator%3E
```

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "creator": "<creator>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-digest">
<span id="digest"></span><span id="record-ds-digest"></span><span id="record:ds.digest"></span>

<h3 id="field-digest"><code>digest</code></h3>

<p>The digest of the DNSKEY resource record that is stored in a DS Record object.</p>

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

<p>The digest cannot be updated.</p>
<p>digest cannot be written.</p></div>

#### digest examples

<div class="field-examples" data-field-example="field-digest">

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "digest": "<digest>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-digest-type">
<span id="digest-type"></span><span id="record-ds-digest-type"></span><span id="record:ds.digest_type"></span>

<h3 id="field-digest-type"><code>digest_type</code></h3>

<p>The algorithm used to construct the digest.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: SHA1 SHA256 |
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

<p>The digest_type cannot be updated.</p>
<p>digest_type cannot be written.</p></div>

#### digest_type examples

<div class="field-examples" data-field-example="field-digest-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:ds?digest_type=%3Cdigest_type%3E
```

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "digest_type": "<digest_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns-name">
<span id="dns-name"></span><span id="record-ds-dns-name"></span><span id="record:ds.dns_name"></span>

<h3 id="field-dns-name"><code>dns_name</code></h3>

<p>The name for the DS record in punycode format.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The dns_name cannot be updated.</p>
<p>dns_name cannot be written.</p></div>

#### dns_name examples

<div class="field-examples" data-field-example="field-dns-name">

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "dns_name": "<dns_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-key-tag">
<span id="key-tag"></span><span id="record-ds-key-tag"></span><span id="record:ds.key_tag"></span>

<h3 id="field-key-tag"><code>key_tag</code></h3>

<p>The key tag value that is used to determine which key to use to verify
signatures.</p>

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
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The key_tag cannot be updated.</p>
<p>key_tag cannot be written.</p></div>

#### key_tag examples

<div class="field-examples" data-field-example="field-key-tag">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:ds?key_tag=%3Ckey_tag%3E
```

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "key_tag": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-queried">
<span id="last-queried"></span><span id="record-ds-last-queried"></span><span id="record:ds.last_queried"></span>

<h3 id="field-last-queried"><code>last_queried</code></h3>

<p>The time of the last DNS query in <a href="/reference/glossary/#glossary-epoch">Epoch seconds</a> format.</p>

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

<p>The last_queried cannot be updated.</p>
<p>last_queried cannot be written.</p></div>

#### last_queried examples

<div class="field-examples" data-field-example="field-last-queried">

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "last_queried": "<last_queried>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="record-ds-name"></span><span id="record:ds.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the DNS DS record in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> format.</p>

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
GET https://<host>/wapi/v2.13.7/record:ds?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ttl">
<span id="ttl"></span><span id="record-ds-ttl"></span><span id="record:ds.ttl"></span>

<h3 id="field-ttl"><code>ttl</code></h3>

<p>The Time To Live (TTL) value for the record. A <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> that represents
the duration, in seconds, for which the record is valid (cached). Zero
indicates that the record should not be cached.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ttl is associated with the field <a href="/reference/objects/record-ds/#record-ds-use-ttl">use_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p>
<p>The ttl cannot be updated.</p>
<p>ttl cannot be written.</p></div>

#### ttl examples

<div class="field-examples" data-field-example="field-ttl">

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ttl">
<span id="use-ttl"></span><span id="record-ds-use-ttl"></span><span id="record:ds.use_ttl"></span>

<h3 id="field-use-ttl"><code>use_ttl</code></h3>

<p>Use flag for: ttl</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The use_ttl cannot be updated.</p>
<p>use_ttl cannot be written.</p></div>

#### use_ttl examples

<div class="field-examples" data-field-example="field-use-ttl">

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "use_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-view">
<span id="view"></span><span id="record-ds-view"></span><span id="record:ds.view"></span>

<h3 id="field-view"><code>view</code></h3>

<p>The name of the DNS View in which the record resides. Example: “external”.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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

<p>The view is part of the base object.</p>
<p>The view cannot be updated.</p>
<p>view cannot be written.</p></div>

#### view examples

<div class="field-examples" data-field-example="field-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:ds?view=%3Cview%3E
```

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "view": "<view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone">
<span id="zone"></span><span id="record-ds-zone"></span><span id="record:ds.zone"></span>

<h3 id="field-zone"><code>zone</code></h3>

<p>The name of the zone in which the record resides. Example: “zone.com”.
If a view is not specified when searching by zone, the default view is used.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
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

<p>The zone cannot be updated.</p>
<p>zone cannot be written.</p></div>

#### zone examples

<div class="field-examples" data-field-example="field-zone">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/record:ds?zone=%3Czone%3E
```

Response field example:

```json
{
  "_ref": "record:ds/<object-reference>",
  "zone": "<zone>"
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-551-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-551-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-551-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-551-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-551-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-551-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-551-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-551-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-551-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-551-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-551-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-551-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-551-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-551-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:ds?_return_fields=name%2Cview&_max_results=25"
```

</div>
<div id="tabs-551-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-551-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/record:ds?_return_fields=name%2Cview&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-551-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-551-python-tab" data-language="python">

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
    "record:ds",
    params={"_return_fields": "name,view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-551-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-551-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/record:ds?_return_fields=name%2Cview&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-551-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-551-go-tab" data-language="go">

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

    object := newWAPIObject("record:ds", []string{"name", "view"}, nil)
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
<div id="tabs-551-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-551-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/record:ds", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "name,view"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/record:ds?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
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
<button id="tabs-552-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-552-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-552-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-552-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-552-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-552-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-552-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-552-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-552-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-552-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-552-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-552-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-552-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-552-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-552-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-552-bash-tab" data-language="bash">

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
<div id="tabs-552-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-552-python-tab" data-language="python">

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
<div id="tabs-552-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-552-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-552-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-552-go-tab" data-language="go">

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
<div id="tabs-552-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-552-rust-tab" data-language="rust">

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
    "_ref": "record:ds/<object-reference>",
    "algorithm": "<algorithm>"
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
<tr class="row-even"><td><p>algorithm</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>creation_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>creator</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>digest</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>digest_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>dns_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>key_tag</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>last_queried</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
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
