---
layout: "layouts/object.njk"
title: "allrpzrecords : DNS All RPZ Records object."
objectName: "allrpzrecords"
objectTitle: "DNS All RPZ Records object"
description: "A synthetic object used to return record object types that belong to a Response Policy Zone."
sourcePath: "objects/allrpzrecords.html"
permalink: "/reference/objects/allrpzrecords/index.html"
---

<span id="module-allrpzrecords"></span><span id="allrpzrecords-dns-all-rpz-records-object"></span>

## Object reference

<p>References to allrpzrecords are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the allrpzrecords object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the record associated with the allrpzrecords object.</p></li>
</ul>
</blockquote>
<p>Example: allrpzrecords/ZG5zLm5ldHdvcmtfdmlldyQxMTk/default:</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/allrpzrecords` | Collection query. Returns matching objects; request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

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
<li><p>Read by object reference</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`alert_type`](#field-alert-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DOMAIN_MATCH</p></li> <li><p>INFECTION_MATCH</p></li> <li><p>MALWARE_CALLBACK</p></li> <li><p>MALWARE_OBJECT</p></li> <li><p>WEB_INFECTION</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | No | No |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | No | No |
| [`expiration_time`](#field-expiration-time) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`last_updated`](#field-last-updated) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`record`](#field-record) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`rpz_rule`](#field-rpz-rule) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>BlockNoDataClientIpaddr</p></li> <li><p>BlockNoDataDomain</p></li> <li><p>BlockNoDataIpaddr</p></li> <li><p>BlockNxdomainClientIpaddr</p></li> <li><p>BlockNxdomainDomain</p></li> <li><p>BlockNxdomainIpaddr</p></li> <li><p>PassthruClientIpaddr</p></li> <li><p>PassthruDomain</p></li> <li><p>PassthruIpaddr</p></li> <li><p>SubstituteAAAARecord</p></li> <li><p>SubstituteARecord</p></li> <li><p>SubstituteCName</p></li> <li><p>SubstituteClientIPAddressCname</p></li> <li><p>SubstituteHTTPSRecord</p></li> <li><p>SubstituteIPAddressCname</p></li> <li><p>SubstituteIPv4AddressRecord</p></li> <li><p>SubstituteIPv6AddressRecord</p></li> <li><p>SubstituteMXRecord</p></li> <li><p>SubstituteNAPTRRecord</p></li> <li><p>SubstitutePTRRecord</p></li> <li><p>SubstituteSRVRecord</p></li> <li><p>SubstituteSVCBRecord</p></li> <li><p>SubstituteTXTRecord</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
| [`ttl`](#field-ttl) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`type`](#field-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>record:rpz:a</p></li> <li><p>record:rpz:a:ipaddress</p></li> <li><p>record:rpz:aaaa</p></li> <li><p>record:rpz:aaaa:ipaddress</p></li> <li><p>record:rpz:cname</p></li> <li><p>record:rpz:cname:clientipaddress</p></li> <li><p>record:rpz:cname:ipaddress</p></li> <li><p>record:rpz:cname:ipaddressdn</p></li> <li><p>record:rpz:https</p></li> <li><p>record:rpz:mx</p></li> <li><p>record:rpz:naptr</p></li> <li><p>record:rpz:ptr</p></li> <li><p>record:rpz:srv</p></li> <li><p>record:rpz:svcb</p></li> <li><p>record:rpz:txt</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
| [`view`](#field-view) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |
| [`zone`](#field-zone) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-alert-type">
<span id="alert-type"></span><span id="allrpzrecords-alert-type"></span><span id="allrpzrecords.alert_type"></span>

<h3 id="field-alert-type"><code>alert_type</code></h3>

<p>The alert type of the record associated with the allrpzrecords object.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DOMAIN_MATCH</p></li> <li><p>INFECTION_MATCH</p></li> <li><p>MALWARE_CALLBACK</p></li> <li><p>MALWARE_OBJECT</p></li> <li><p>WEB_INFECTION</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The alert_type cannot be updated.</p>
<p>alert_type cannot be written.</p></div>

#### alert_type examples

<div class="field-examples" data-field-example="field-alert-type">

Response field example:

```json
{
  "_ref": "allrpzrecords/<object-reference>",
  "alert_type": "<alert_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="allrpzrecords-comment"></span><span id="allrpzrecords.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The descriptive comment of the record associated with the allrpzrecords
object.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p>
<p>The comment cannot be updated.</p>
<p>comment cannot be written.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Response field example:

```json
{
  "_ref": "allrpzrecords/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="allrpzrecords-disable"></span><span id="allrpzrecords.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>The disable flag of the record associated with the allrpzrecords object
(if present).</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The disable cannot be updated.</p>
<p>disable cannot be written.</p></div>

#### disable examples

<div class="field-examples" data-field-example="field-disable">

Response field example:

```json
{
  "_ref": "allrpzrecords/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-expiration-time">
<span id="expiration-time"></span><span id="allrpzrecords-expiration-time"></span><span id="allrpzrecords.expiration_time"></span>

<h3 id="field-expiration-time"><code>expiration_time</code></h3>

<p>The expiration time of the record associated with the allrpzrecords
object.</p>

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

<p>The expiration_time cannot be updated.</p>
<p>expiration_time cannot be written.</p></div>

#### expiration_time examples

<div class="field-examples" data-field-example="field-expiration-time">

Response field example:

```json
{
  "_ref": "allrpzrecords/<object-reference>",
  "expiration_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-updated">
<span id="last-updated"></span><span id="allrpzrecords-last-updated"></span><span id="allrpzrecords.last_updated"></span>

<h3 id="field-last-updated"><code>last_updated</code></h3>

<p>The time when the record associated with the allrpzrecords object
was last updated.</p>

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

<p>The last_updated cannot be updated.</p>
<p>last_updated cannot be written.</p></div>

#### last_updated examples

<div class="field-examples" data-field-example="field-last-updated">

Response field example:

```json
{
  "_ref": "allrpzrecords/<object-reference>",
  "last_updated": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="allrpzrecords-name"></span><span id="allrpzrecords.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the record associated with the allrpzrecords object.
Note that this value might be different than the value of the name
field for the associated record.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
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
GET https://<host>/wapi/v2.13.7/allrpzrecords?name=%3Cname%3E
```

Response field example:

```json
{
  "_ref": "allrpzrecords/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-record">
<span id="record"></span><span id="allrpzrecords-record"></span><span id="allrpzrecords.record"></span>

<h3 id="field-record"><code>record</code></h3>

<p>The record object associated with the allrpzrecords object.</p>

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

<p>The record cannot be updated.</p>
<p>record cannot be written.</p></div>

#### record examples

<div class="field-examples" data-field-example="field-record">

Response field example:

```json
{
  "_ref": "allrpzrecords/<object-reference>",
  "record": "<record>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-rule">
<span id="rpz-rule"></span><span id="allrpzrecords-rpz-rule"></span><span id="allrpzrecords.rpz_rule"></span>

<h3 id="field-rpz-rule"><code>rpz_rule</code></h3>

<p>The RPZ rule type of the record associated with the allrpzrecrods
object.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>BlockNoDataClientIpaddr</p></li> <li><p>BlockNoDataDomain</p></li> <li><p>BlockNoDataIpaddr</p></li> <li><p>BlockNxdomainClientIpaddr</p></li> <li><p>BlockNxdomainDomain</p></li> <li><p>BlockNxdomainIpaddr</p></li> <li><p>PassthruClientIpaddr</p></li> <li><p>PassthruDomain</p></li> <li><p>PassthruIpaddr</p></li> <li><p>SubstituteAAAARecord</p></li> <li><p>SubstituteARecord</p></li> <li><p>SubstituteCName</p></li> <li><p>SubstituteClientIPAddressCname</p></li> <li><p>SubstituteHTTPSRecord</p></li> <li><p>SubstituteIPAddressCname</p></li> <li><p>SubstituteIPv4AddressRecord</p></li> <li><p>SubstituteIPv6AddressRecord</p></li> <li><p>SubstituteMXRecord</p></li> <li><p>SubstituteNAPTRRecord</p></li> <li><p>SubstitutePTRRecord</p></li> <li><p>SubstituteSRVRecord</p></li> <li><p>SubstituteSVCBRecord</p></li> <li><p>SubstituteTXTRecord</p></li> </ul> </dd> </dl> |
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

<p>The rpz_rule cannot be updated.</p>
<p>rpz_rule cannot be written.</p></div>

#### rpz_rule examples

<div class="field-examples" data-field-example="field-rpz-rule">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/allrpzrecords?rpz_rule=%3Crpz_rule%3E
```

Response field example:

```json
{
  "_ref": "allrpzrecords/<object-reference>",
  "rpz_rule": "<rpz_rule>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ttl">
<span id="ttl"></span><span id="allrpzrecords-ttl"></span><span id="allrpzrecords.ttl"></span>

<h3 id="field-ttl"><code>ttl</code></h3>

<p>The TTL value of the record associated with the allrpzrecords object
(if present).</p>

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

<p>The ttl cannot be updated.</p>
<p>ttl cannot be written.</p></div>

#### ttl examples

<div class="field-examples" data-field-example="field-ttl">

Response field example:

```json
{
  "_ref": "allrpzrecords/<object-reference>",
  "ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-type">
<span id="type"></span><span id="allrpzrecords-type"></span><span id="allrpzrecords.type"></span>

<h3 id="field-type"><code>type</code></h3>

<p>The type of record associated with the allrpzrecords object.
This is a descriptive string that identifies the record to which
this allrpzrecords object refers.
(Examples: ‘record:rpz:a’, ‘record:rpz:mx’, etc.)</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>record:rpz:a</p></li> <li><p>record:rpz:a:ipaddress</p></li> <li><p>record:rpz:aaaa</p></li> <li><p>record:rpz:aaaa:ipaddress</p></li> <li><p>record:rpz:cname</p></li> <li><p>record:rpz:cname:clientipaddress</p></li> <li><p>record:rpz:cname:ipaddress</p></li> <li><p>record:rpz:cname:ipaddressdn</p></li> <li><p>record:rpz:https</p></li> <li><p>record:rpz:mx</p></li> <li><p>record:rpz:naptr</p></li> <li><p>record:rpz:ptr</p></li> <li><p>record:rpz:srv</p></li> <li><p>record:rpz:svcb</p></li> <li><p>record:rpz:txt</p></li> </ul> </dd> </dl> |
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

<p>The type is part of the base object.</p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p></div>

#### type examples

<div class="field-examples" data-field-example="field-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/allrpzrecords?type=%3Ctype%3E
```

Response field example:

```json
{
  "_ref": "allrpzrecords/<object-reference>",
  "type": "<type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-view">
<span id="view"></span><span id="allrpzrecords-view"></span><span id="allrpzrecords.view"></span>

<h3 id="field-view"><code>view</code></h3>

<p>The DNS view name of the record associated with the allrpzrecords
object.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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

<p>The view is part of the base object.</p>
<p>The view cannot be updated.</p>
<p>view cannot be written.</p></div>

#### view examples

<div class="field-examples" data-field-example="field-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/allrpzrecords?view=%3Cview%3E
```

Response field example:

```json
{
  "_ref": "allrpzrecords/<object-reference>",
  "view": "<view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone">
<span id="zone"></span><span id="allrpzrecords-zone"></span><span id="allrpzrecords.zone"></span>

<h3 id="field-zone"><code>zone</code></h3>

<p>The Response Policy Zone name of the record associated with the
allrpzrecords object.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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

<p>The zone is part of the base object.</p>
<p>The zone cannot be updated.</p>
<p>zone cannot be written.</p></div>

#### zone examples

<div class="field-examples" data-field-example="field-zone">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/allrpzrecords?zone=%3Czone%3E
```

Response field example:

```json
{
  "_ref": "allrpzrecords/<object-reference>",
  "zone": "<zone>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-25-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-25-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-25-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-25-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-25-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-25-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-25-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-25-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-25-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-25-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-25-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-25-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-25-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-25-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/allrpzrecords?_return_fields=comment%2Cname%2Ctype%2Cview&_max_results=25"
```

</div>
<div id="tabs-25-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-25-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/allrpzrecords?_return_fields=comment%2Cname%2Ctype%2Cview&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-25-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-25-python-tab" data-language="python">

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
    "allrpzrecords",
    params={"_return_fields": "comment,name,type,view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-25-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-25-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/allrpzrecords?_return_fields=comment%2Cname%2Ctype%2Cview&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-25-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-25-go-tab" data-language="go">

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

    object := newWAPIObject("allrpzrecords", []string{"comment", "name", "type", "view"}, nil)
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
<div id="tabs-25-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-25-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/allrpzrecords", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,name,type,view"), ("_max_results", "25")])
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

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "allrpzrecords/<object-reference>",
    "alert_type": "<alert_type>"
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
<tr class="row-even"><td><p>alert_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>expiration_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_updated</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>record</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_rule</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>zone</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
