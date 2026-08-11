---
layout: "layouts/object.njk"
title: "threatprotection:profile : The Threat Protection profile object."
objectName: "threatprotection:profile"
objectTitle: "The Threat Protection profile object"
description: "The Threat Protection profile object facilitates configuring groups of Threat Protection members that have similar traffic properties. A member can be either associated with a Threat Protection profile or inherit the ruleset from the Grid or override the ruleset individually at the member level."
sourcePath: "objects/threatprotection.profile.html"
permalink: "/reference/objects/threatprotection-profile/index.html"
---

<span id="module-threatprotection:profile"></span><span id="threatprotection-profile-the-threat-protection-profile-object"></span>

## Object reference

<p>References to threatprotection:profile are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the Threat Protection profile object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the Threat Protection profile.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>threatprotection:profile/YXRwLmNsdXN0ZXJfYXRwX3Byb3BlcnRpZXMkMA:profile</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/threatprotection:profile` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/threatprotection:profile` | Create operation against the object collection. Request body contains writable fields. |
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
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `name`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`current_ruleset`](#field-current-ruleset) | String. | Optional/conditional | Yes | Yes | Yes |
| [`disable_multiple_dns_tcp_request`](#field-disable-multiple-dns-tcp-request) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`events_per_second_per_rule`](#field-events-per-second-per-rule) | Unsigned integer. | Optional/conditional | Yes | Yes | Yes |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`members`](#field-members) | String array. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`source_member`](#field-source-member) | String. | Optional/conditional | No | Yes | No |
| [`source_profile`](#field-source-profile) | String. | Optional/conditional | No | Yes | No |
| [`use_current_ruleset`](#field-use-current-ruleset) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_disable_multiple_dns_tcp_request`](#field-use-disable-multiple-dns-tcp-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_events_per_second_per_rule`](#field-use-events-per-second-per-rule) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="threatprotection-profile-comment"></span><span id="threatprotection:profile.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The comment for the Threat Protection profile.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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
GET https://<host>/wapi/v2.13.7/threatprotection:profile?comment=%3Ccomment%3E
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
  "_ref": "threatprotection:profile/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-current-ruleset">
<span id="current-ruleset"></span><span id="threatprotection-profile-current-ruleset"></span><span id="threatprotection:profile.current_ruleset"></span>

<h3 id="field-current-ruleset"><code>current_ruleset</code></h3>

<p>The current Threat Protection profile ruleset.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>current_ruleset is associated with the field <a href="/reference/objects/threatprotection-profile/#threatprotection-profile-use-current-ruleset">use_current_ruleset</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### current_ruleset examples

<div class="field-examples" data-field-example="field-current-ruleset">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/threatprotection:profile?current_ruleset=%3Ccurrent_ruleset%3E
```

Request body example:

```json
{
  "current_ruleset": "<current_ruleset>"
}
```

Response field example:

```json
{
  "_ref": "threatprotection:profile/<object-reference>",
  "current_ruleset": "<current_ruleset>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-multiple-dns-tcp-request">
<span id="disable-multiple-dns-tcp-request"></span><span id="threatprotection-profile-disable-multiple-dns-tcp-request"></span><span id="threatprotection:profile.disable_multiple_dns_tcp_request"></span>

<h3 id="field-disable-multiple-dns-tcp-request"><code>disable_multiple_dns_tcp_request</code></h3>

<p>Determines if multiple BIND responses via TCP connection are disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>disable_multiple_dns_tcp_request is associated with the field <a href="/reference/objects/threatprotection-profile/#threatprotection-profile-use-disable-multiple-dns-tcp-request">use_disable_multiple_dns_tcp_request</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### disable_multiple_dns_tcp_request examples

<div class="field-examples" data-field-example="field-disable-multiple-dns-tcp-request">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/threatprotection:profile?disable_multiple_dns_tcp_request=%3Cdisable_multiple_dns_tcp_request%3E
```

Request body example:

```json
{
  "disable_multiple_dns_tcp_request": true
}
```

Response field example:

```json
{
  "_ref": "threatprotection:profile/<object-reference>",
  "disable_multiple_dns_tcp_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-events-per-second-per-rule">
<span id="events-per-second-per-rule"></span><span id="threatprotection-profile-events-per-second-per-rule"></span><span id="threatprotection:profile.events_per_second_per_rule"></span>

<h3 id="field-events-per-second-per-rule"><code>events_per_second_per_rule</code></h3>

<p>The number of events logged per second per rule.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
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
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>events_per_second_per_rule is associated with the field <a href="/reference/objects/threatprotection-profile/#threatprotection-profile-use-events-per-second-per-rule">use_events_per_second_per_rule</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### events_per_second_per_rule examples

<div class="field-examples" data-field-example="field-events-per-second-per-rule">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/threatprotection:profile?events_per_second_per_rule=%3Cevents_per_second_per_rule%3E
```

Request body example:

```json
{
  "events_per_second_per_rule": 10
}
```

Response field example:

```json
{
  "_ref": "threatprotection:profile/<object-reference>",
  "events_per_second_per_rule": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="threatprotection-profile-extattrs"></span><span id="threatprotection:profile.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/threatprotection:profile?extattrs=%3Cextattrs%3E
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
  "_ref": "threatprotection:profile/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-members">
<span id="members"></span><span id="threatprotection-profile-members"></span><span id="threatprotection:profile.members"></span>

<h3 id="field-members"><code>members</code></h3>

<p>The list of members that are associated with the profile.</p>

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
  "_ref": "threatprotection:profile/<object-reference>",
  "members": ["<members>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="threatprotection-profile-name"></span><span id="threatprotection:profile.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of the Threat Protection profile.</p>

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
GET https://<host>/wapi/v2.13.7/threatprotection:profile?name=%3Cname%3E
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
  "_ref": "threatprotection:profile/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-source-member">
<span id="source-member"></span><span id="threatprotection-profile-source-member"></span><span id="threatprotection:profile.source_member"></span>

<h3 id="field-source-member"><code>source_member</code></h3>

<p>The source member. It can be used only during the create operation for
cloning a profile from an existing member.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The source_member cannot be updated.</p>
<p>source_member is not readable.</p></div>

#### source_member examples

<div class="field-examples" data-field-example="field-source-member">

Request body example:

```json
{
  "source_member": "<source_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-source-profile">
<span id="source-profile"></span><span id="threatprotection-profile-source-profile"></span><span id="threatprotection:profile.source_profile"></span>

<h3 id="field-source-profile"><code>source_profile</code></h3>

<p>The source profile. It can be used only during the create operation for
cloning a profile from an existing profile.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The source_profile cannot be updated.</p>
<p>source_profile is not readable.</p></div>

#### source_profile examples

<div class="field-examples" data-field-example="field-source-profile">

Request body example:

```json
{
  "source_profile": "<source_profile>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-current-ruleset">
<span id="use-current-ruleset"></span><span id="threatprotection-profile-use-current-ruleset"></span><span id="threatprotection:profile.use_current_ruleset"></span>

<h3 id="field-use-current-ruleset"><code>use_current_ruleset</code></h3>

<p>Use flag for: current_ruleset</p>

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



#### use_current_ruleset examples

<div class="field-examples" data-field-example="field-use-current-ruleset">

Request body example:

```json
{
  "use_current_ruleset": true
}
```

Response field example:

```json
{
  "_ref": "threatprotection:profile/<object-reference>",
  "use_current_ruleset": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-disable-multiple-dns-tcp-request">
<span id="use-disable-multiple-dns-tcp-request"></span><span id="threatprotection-profile-use-disable-multiple-dns-tcp-request"></span><span id="threatprotection:profile.use_disable_multiple_dns_tcp_request"></span>

<h3 id="field-use-disable-multiple-dns-tcp-request"><code>use_disable_multiple_dns_tcp_request</code></h3>

<p>Use flag for: disable_multiple_dns_tcp_request</p>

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



#### use_disable_multiple_dns_tcp_request examples

<div class="field-examples" data-field-example="field-use-disable-multiple-dns-tcp-request">

Request body example:

```json
{
  "use_disable_multiple_dns_tcp_request": true
}
```

Response field example:

```json
{
  "_ref": "threatprotection:profile/<object-reference>",
  "use_disable_multiple_dns_tcp_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-events-per-second-per-rule">
<span id="use-events-per-second-per-rule"></span><span id="threatprotection-profile-use-events-per-second-per-rule"></span><span id="threatprotection:profile.use_events_per_second_per_rule"></span>

<h3 id="field-use-events-per-second-per-rule"><code>use_events_per_second_per_rule</code></h3>

<p>Use flag for: events_per_second_per_rule</p>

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



#### use_events_per_second_per_rule examples

<div class="field-examples" data-field-example="field-use-events-per-second-per-rule">

Request body example:

```json
{
  "use_events_per_second_per_rule": true
}
```

Response field example:

```json
{
  "_ref": "threatprotection:profile/<object-reference>",
  "use_events_per_second_per_rule": true
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-775-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-775-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-775-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-775-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-775-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-775-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-775-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-775-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-775-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-775-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-775-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-775-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-775-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-775-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/threatprotection:profile?_return_fields=comment%2Cname&_max_results=25"
```

</div>
<div id="tabs-775-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-775-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/threatprotection:profile?_return_fields=comment%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-775-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-775-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/threatprotection:profile"
params = {"_return_fields": "comment,name", "_max_results": 25}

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
<div id="tabs-775-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-775-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/threatprotection:profile?_return_fields=comment%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-775-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-775-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/threatprotection:profile"}
    query := endpoint.Query()
    query.Set("_return_fields", "comment,name")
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
<div id="tabs-775-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-775-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/threatprotection:profile", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,name"), ("_max_results", "25")])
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
<button id="tabs-776-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-776-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-776-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-776-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-776-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-776-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-776-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-776-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-776-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-776-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-776-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-776-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-776-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-776-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/threatprotection:profile"
```

</div>
<div id="tabs-776-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-776-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "name": "<name>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/threatprotection:profile"
```

</div>
<div id="tabs-776-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-776-python-tab" data-language="python">

```python
import os
import requests

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "name": "<name>"
}

# Create requests target the object collection endpoint.
response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/threatprotection:profile",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-776-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-776-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "name": "<name>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/threatprotection:profile"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-776-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-776-go-tab" data-language="go">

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
  "name": "<name>"
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/threatprotection:profile", bytes.NewReader(payload))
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
<div id="tabs-776-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-776-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/threatprotection:profile", host);
    let payload: Value = serde_json::from_str(r#"{
  "name": "<name>"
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
<button id="tabs-777-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-777-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-777-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-777-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-777-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-777-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-777-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-777-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-777-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-777-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-777-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-777-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-777-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-777-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "comment": "<comment>",   "current_ruleset": "<current_ruleset>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-777-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-777-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "comment": "<comment>",   "current_ruleset": "<current_ruleset>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-777-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-777-python-tab" data-language="python">

```python
import os
import requests

# PUT requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search.
payload = {
  "comment": "<comment>",
  "current_ruleset": "<current_ruleset>"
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
<div id="tabs-777-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-777-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "comment": "<comment>",
  "current_ruleset": "<current_ruleset>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-777-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-777-go-tab" data-language="go">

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
  "current_ruleset": "<current_ruleset>"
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
<div id="tabs-777-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-777-rust-tab" data-language="rust">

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
  "current_ruleset": "<current_ruleset>"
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
<button id="tabs-778-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-778-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-778-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-778-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-778-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-778-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-778-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-778-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-778-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-778-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-778-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-778-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-778-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-778-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-778-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-778-bash-tab" data-language="bash">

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
<div id="tabs-778-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-778-python-tab" data-language="python">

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
<div id="tabs-778-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-778-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-778-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-778-go-tab" data-language="go">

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
<div id="tabs-778-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-778-rust-tab" data-language="rust">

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
    "_ref": "threatprotection:profile/<object-reference>",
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
<tr class="row-odd"><td><p>current_ruleset</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>disable_multiple_dns_tcp_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>events_per_second_per_rule</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>&lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>members</p></td>
<td><p>[String]</p></td>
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
<tr class="row-odd"><td><p>source_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>source_profile</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_current_ruleset</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_disable_multiple_dns_tcp_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_events_per_second_per_rule</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
