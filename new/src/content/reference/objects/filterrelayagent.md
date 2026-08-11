---
layout: "layouts/object.njk"
title: "filterrelayagent : The filter relay agent object."
objectName: "filterrelayagent"
objectTitle: "The filter relay agent object"
description: "The Infoblox appliance can screen address requests through relay agent filters (DHCP option 82) that assist the agents in forwarding address assignments across the proper circuit. When a relay agent receives the DHCPDISCOVER message, it can add one or two agent IDs in the DHCP option 82 suboption fields to the message. If the agent ID strings match those defined in a relay agent filter applied to a DHCP address range, the Infoblox appliance either assigns addresses from that range or denies the request (based on previously configured parameters; that is, the Grant lease and Deny lease parameters)."
sourcePath: "objects/filterrelayagent.html"
permalink: "/reference/objects/filterrelayagent/index.html"
---

<span id="module-filterrelayagent"></span><span id="filterrelayagent-the-filter-relay-agent-object"></span>

## Object reference

<p>References to filterrelayagent are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the filterrelayagent object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of a DHCP relay agent filter object.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>filterrelayagent/ZG5zLmRoY3Bfb3B0aW9uXzgyX2ZpbHRlciRCbG94:Blox</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/filterrelayagent` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/filterrelayagent` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `circuit_id_name`
- `circuit_id_substring_length`
- `circuit_id_substring_offset`
- `is_circuit_id`
- `is_circuit_id_substring`
- `is_remote_id`
- `is_remote_id_substring`
- `name`
- `remote_id_name`
- `remote_id_substring_length`
- `remote_id_substring_offset`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`circuit_id_name`](#field-circuit-id-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | No |
| [`circuit_id_substring_length`](#field-circuit-id-substring-length) | Unsigned integer. | Required | Yes | Yes | No |
| [`circuit_id_substring_offset`](#field-circuit-id-substring-offset) | Unsigned integer. | Required | Yes | Yes | No |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`is_circuit_id`](#field-is-circuit-id) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANY</p></li> <li><p>MATCHES_VALUE</p></li> <li><p>NOT_SET</p></li> </ul> </dd> </dl> | Required | Yes | Yes | No |
| [`is_circuit_id_substring`](#field-is-circuit-id-substring) | Bool. | Required | Yes | Yes | No |
| [`is_remote_id`](#field-is-remote-id) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANY</p></li> <li><p>MATCHES_VALUE</p></li> <li><p>NOT_SET</p></li> </ul> </dd> </dl> | Required | Yes | Yes | No |
| [`is_remote_id_substring`](#field-is-remote-id-substring) | Bool. | Required | Yes | Yes | No |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`remote_id_name`](#field-remote-id-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | No |
| [`remote_id_substring_length`](#field-remote-id-substring-length) | Unsigned integer. | Required | Yes | Yes | No |
| [`remote_id_substring_offset`](#field-remote-id-substring-offset) | Unsigned integer. | Required | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-circuit-id-name">
<span id="circuit-id-name"></span><span id="filterrelayagent-circuit-id-name"></span><span id="filterrelayagent.circuit_id_name"></span>

<h3 id="field-circuit-id-name"><code>circuit_id_name</code></h3>

<p>The circuit_id_name of a DHCP relay agent filter object.
This filter identifies the circuit between the remote host and
the relay agent. For example, the identifier can be the
ingress interface number of the circuit access unit, perhaps
concatenated with the unit ID number and slot number. Also, the
circuit ID can be an ATM virtual circuit ID or cable data virtual
circuit ID.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify circuit_id_name when is_circuit_id is set to “MATCHES_VALUE”.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### circuit_id_name examples

<div class="field-examples" data-field-example="field-circuit-id-name">

Request body example:

```json
{
  "circuit_id_name": "<circuit_id_name>"
}
```

Response field example:

```json
{
  "_ref": "filterrelayagent/<object-reference>",
  "circuit_id_name": "<circuit_id_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-circuit-id-substring-length">
<span id="circuit-id-substring-length"></span><span id="filterrelayagent-circuit-id-substring-length"></span><span id="filterrelayagent.circuit_id_substring_length"></span>

<h3 id="field-circuit-id-substring-length"><code>circuit_id_substring_length</code></h3>

<p>The circuit ID substring length.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify the circuit ID substring length when is_circuit_id_substring is set to true.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### circuit_id_substring_length examples

<div class="field-examples" data-field-example="field-circuit-id-substring-length">

Request body example:

```json
{
  "circuit_id_substring_length": 10
}
```

Response field example:

```json
{
  "_ref": "filterrelayagent/<object-reference>",
  "circuit_id_substring_length": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-circuit-id-substring-offset">
<span id="circuit-id-substring-offset"></span><span id="filterrelayagent-circuit-id-substring-offset"></span><span id="filterrelayagent.circuit_id_substring_offset"></span>

<h3 id="field-circuit-id-substring-offset"><code>circuit_id_substring_offset</code></h3>

<p>The circuit ID substring offset.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify the circuit ID substring offset when is_circuit_id_substring is set to true.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### circuit_id_substring_offset examples

<div class="field-examples" data-field-example="field-circuit-id-substring-offset">

Request body example:

```json
{
  "circuit_id_substring_offset": 10
}
```

Response field example:

```json
{
  "_ref": "filterrelayagent/<object-reference>",
  "circuit_id_substring_offset": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="filterrelayagent-comment"></span><span id="filterrelayagent.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>A descriptive comment of a DHCP relay agent filter object.</p>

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

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/filterrelayagent?comment=%3Ccomment%3E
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
  "_ref": "filterrelayagent/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="filterrelayagent-extattrs"></span><span id="filterrelayagent.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/filterrelayagent?extattrs=%3Cextattrs%3E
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
  "_ref": "filterrelayagent/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-circuit-id">
<span id="is-circuit-id"></span><span id="filterrelayagent-is-circuit-id"></span><span id="filterrelayagent.is_circuit_id"></span>

<h3 id="field-is-circuit-id"><code>is_circuit_id</code></h3>

<p>The circuit ID matching rule of a DHCP relay agent filter object.
The circuit_id value takes effect only if the value is “MATCHES_VALUE”.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANY</p></li> <li><p>MATCHES_VALUE</p></li> <li><p>NOT_SET</p></li> </ul> </dd> </dl> |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify a value for is_circuit_id or is_remote_id if the value is not set to “ANY”.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### is_circuit_id examples

<div class="field-examples" data-field-example="field-is-circuit-id">

Request body example:

```json
{
  "is_circuit_id": "<is_circuit_id>"
}
```

Response field example:

```json
{
  "_ref": "filterrelayagent/<object-reference>",
  "is_circuit_id": "<is_circuit_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-circuit-id-substring">
<span id="is-circuit-id-substring"></span><span id="filterrelayagent-is-circuit-id-substring"></span><span id="filterrelayagent.is_circuit_id_substring"></span>

<h3 id="field-is-circuit-id-substring"><code>is_circuit_id_substring</code></h3>

<p>Determines if the substring of circuit ID, instead of the full
circuit ID, is matched.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify is_circuit_id_substring when is_circuit_id is set to “MATCHES_VALUE”.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### is_circuit_id_substring examples

<div class="field-examples" data-field-example="field-is-circuit-id-substring">

Request body example:

```json
{
  "is_circuit_id_substring": true
}
```

Response field example:

```json
{
  "_ref": "filterrelayagent/<object-reference>",
  "is_circuit_id_substring": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-remote-id">
<span id="is-remote-id"></span><span id="filterrelayagent-is-remote-id"></span><span id="filterrelayagent.is_remote_id"></span>

<h3 id="field-is-remote-id"><code>is_remote_id</code></h3>

<p>The remote ID matching rule of a DHCP relay agent filter object.
The remote_id value takes effect only if the value is Matches_Value.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>ANY</p></li> <li><p>MATCHES_VALUE</p></li> <li><p>NOT_SET</p></li> </ul> </dd> </dl> |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify a value for is_circuit_id or is_remote_id if the value is not set to “ANY”.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### is_remote_id examples

<div class="field-examples" data-field-example="field-is-remote-id">

Request body example:

```json
{
  "is_remote_id": "<is_remote_id>"
}
```

Response field example:

```json
{
  "_ref": "filterrelayagent/<object-reference>",
  "is_remote_id": "<is_remote_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-remote-id-substring">
<span id="is-remote-id-substring"></span><span id="filterrelayagent-is-remote-id-substring"></span><span id="filterrelayagent.is_remote_id_substring"></span>

<h3 id="field-is-remote-id-substring"><code>is_remote_id_substring</code></h3>

<p>Determines if the substring of remote ID, instead of the full
remote ID, is matched.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify is_remote_id_substring when is_remote_id is set to “MATCHES_VALUE”.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### is_remote_id_substring examples

<div class="field-examples" data-field-example="field-is-remote-id-substring">

Request body example:

```json
{
  "is_remote_id_substring": true
}
```

Response field example:

```json
{
  "_ref": "filterrelayagent/<object-reference>",
  "is_remote_id_substring": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="filterrelayagent-name"></span><span id="filterrelayagent.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The name of a DHCP relay agent filter object.</p>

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
GET https://<host>/wapi/v2.13.7/filterrelayagent?name=%3Cname%3E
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
  "_ref": "filterrelayagent/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-remote-id-name">
<span id="remote-id-name"></span><span id="filterrelayagent-remote-id-name"></span><span id="filterrelayagent.remote_id_name"></span>

<h3 id="field-remote-id-name"><code>remote_id_name</code></h3>

<p>The remote ID name attribute of a relay agent filter object.
This filter identifies the remote host. The remote ID name can
represent many different things such as the caller ID telephone
number for a dial-up connection, a user name for logging in to
the ISP, a modem ID, etc. When the remote ID name is defined on
the relay agent, the DHCP server will have a trusted relationship
to identify the remote host. The remote ID name is considered as
a trusted identifier.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify the remote id name when is_remote_id is set to “MATCHES_VALUE”.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### remote_id_name examples

<div class="field-examples" data-field-example="field-remote-id-name">

Request body example:

```json
{
  "remote_id_name": "<remote_id_name>"
}
```

Response field example:

```json
{
  "_ref": "filterrelayagent/<object-reference>",
  "remote_id_name": "<remote_id_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-remote-id-substring-length">
<span id="remote-id-substring-length"></span><span id="filterrelayagent-remote-id-substring-length"></span><span id="filterrelayagent.remote_id_substring_length"></span>

<h3 id="field-remote-id-substring-length"><code>remote_id_substring_length</code></h3>

<p>The remote ID substring length.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify the the remote ID substring length when is_remote_id_substring is set to true.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### remote_id_substring_length examples

<div class="field-examples" data-field-example="field-remote-id-substring-length">

Request body example:

```json
{
  "remote_id_substring_length": 10
}
```

Response field example:

```json
{
  "_ref": "filterrelayagent/<object-reference>",
  "remote_id_substring_length": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-remote-id-substring-offset">
<span id="remote-id-substring-offset"></span><span id="filterrelayagent-remote-id-substring-offset"></span><span id="filterrelayagent.remote_id_substring_offset"></span>

<h3 id="field-remote-id-substring-offset"><code>remote_id_substring_offset</code></h3>

<p>The remote ID substring offset.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>You must specify the the remote ID substring offset when is_remote_id_substring is set to true.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### remote_id_substring_offset examples

<div class="field-examples" data-field-example="field-remote-id-substring-offset">

Request body example:

```json
{
  "remote_id_substring_offset": 10
}
```

Response field example:

```json
{
  "_ref": "filterrelayagent/<object-reference>",
  "remote_id_substring_offset": 10
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-223-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-223-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-223-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-223-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-223-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-223-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-223-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-223-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-223-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-223-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-223-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-223-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-223-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-223-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/filterrelayagent?_return_fields=comment%2Cname&_max_results=25"
```

</div>
<div id="tabs-223-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-223-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/filterrelayagent?_return_fields=comment%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-223-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-223-python-tab" data-language="python">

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
url = f"https://{host}/wapi/v2.13.7/filterrelayagent"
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
<div id="tabs-223-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-223-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/filterrelayagent?_return_fields=comment%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-223-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-223-go-tab" data-language="go">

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

    endpoint := url.URL{Scheme: "https", Host: host, Path: "/wapi/v2.13.7/filterrelayagent"}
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
<div id="tabs-223-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-223-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/filterrelayagent", host);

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
<button id="tabs-224-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-224-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-224-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-224-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-224-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-224-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-224-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-224-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-224-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-224-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-224-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-224-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-224-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-224-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "circuit_id_name": "<circuit_id_name>",   "circuit_id_substring_length": "<circuit_id_substring_length>",   "circuit_id_substring_offset": "<circuit_id_substring_offset>",   "is_circuit_id": "<is_circuit_id>",   "is_circuit_id_substring": "<is_circuit_id_substring>",   "is_remote_id": "<is_remote_id>",   "is_remote_id_substring": "<is_remote_id_substring>",   "name": "<name>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/filterrelayagent"
```

</div>
<div id="tabs-224-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-224-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "circuit_id_name": "<circuit_id_name>",   "circuit_id_substring_length": "<circuit_id_substring_length>",   "circuit_id_substring_offset": "<circuit_id_substring_offset>",   "is_circuit_id": "<is_circuit_id>",   "is_circuit_id_substring": "<is_circuit_id_substring>",   "is_remote_id": "<is_remote_id>",   "is_remote_id_substring": "<is_remote_id_substring>",   "name": "<name>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/filterrelayagent"
```

</div>
<div id="tabs-224-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-224-python-tab" data-language="python">

```python
import os
import requests

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "circuit_id_name": "<circuit_id_name>",
  "circuit_id_substring_length": "<circuit_id_substring_length>",
  "circuit_id_substring_offset": "<circuit_id_substring_offset>",
  "is_circuit_id": "<is_circuit_id>",
  "is_circuit_id_substring": "<is_circuit_id_substring>",
  "is_remote_id": "<is_remote_id>",
  "is_remote_id_substring": "<is_remote_id_substring>",
  "name": "<name>"
}

# Create requests target the object collection endpoint.
response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/filterrelayagent",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-224-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-224-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "circuit_id_name": "<circuit_id_name>",
  "circuit_id_substring_length": "<circuit_id_substring_length>",
  "circuit_id_substring_offset": "<circuit_id_substring_offset>",
  "is_circuit_id": "<is_circuit_id>",
  "is_circuit_id_substring": "<is_circuit_id_substring>",
  "is_remote_id": "<is_remote_id>",
  "is_remote_id_substring": "<is_remote_id_substring>",
  "name": "<name>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/filterrelayagent"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-224-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-224-go-tab" data-language="go">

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
  "circuit_id_name": "<circuit_id_name>",
  "circuit_id_substring_length": "<circuit_id_substring_length>",
  "circuit_id_substring_offset": "<circuit_id_substring_offset>",
  "is_circuit_id": "<is_circuit_id>",
  "is_circuit_id_substring": "<is_circuit_id_substring>",
  "is_remote_id": "<is_remote_id>",
  "is_remote_id_substring": "<is_remote_id_substring>",
  "name": "<name>"
}`)

    ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://"+host+"/wapi/v2.13.7/filterrelayagent", bytes.NewReader(payload))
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
<div id="tabs-224-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-224-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/filterrelayagent", host);
    let payload: Value = serde_json::from_str(r#"{
  "circuit_id_name": "<circuit_id_name>",
  "circuit_id_substring_length": "<circuit_id_substring_length>",
  "circuit_id_substring_offset": "<circuit_id_substring_offset>",
  "is_circuit_id": "<is_circuit_id>",
  "is_circuit_id_substring": "<is_circuit_id_substring>",
  "is_remote_id": "<is_remote_id>",
  "is_remote_id_substring": "<is_remote_id_substring>",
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
<button id="tabs-225-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-225-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-225-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-225-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-225-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-225-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-225-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-225-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-225-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-225-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-225-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-225-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-225-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-225-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "circuit_id_name": "<circuit_id_name>",   "circuit_id_substring_length": 10 }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-225-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-225-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "circuit_id_name": "<circuit_id_name>",   "circuit_id_substring_length": 10 }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-225-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-225-python-tab" data-language="python">

```python
import os
import requests

# PUT requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search.
payload = {
  "circuit_id_name": "<circuit_id_name>",
  "circuit_id_substring_length": 10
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
<div id="tabs-225-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-225-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "circuit_id_name": "<circuit_id_name>",
  "circuit_id_substring_length": 10
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-225-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-225-go-tab" data-language="go">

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
  "circuit_id_name": "<circuit_id_name>",
  "circuit_id_substring_length": 10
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
<div id="tabs-225-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-225-rust-tab" data-language="rust">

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
  "circuit_id_name": "<circuit_id_name>",
  "circuit_id_substring_length": 10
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
<button id="tabs-226-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-226-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-226-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-226-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-226-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-226-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-226-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-226-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-226-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-226-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-226-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-226-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-226-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-226-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-226-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-226-bash-tab" data-language="bash">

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
<div id="tabs-226-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-226-python-tab" data-language="python">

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
<div id="tabs-226-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-226-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-226-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-226-go-tab" data-language="go">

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
<div id="tabs-226-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-226-rust-tab" data-language="rust">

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
    "_ref": "filterrelayagent/<object-reference>",
    "circuit_id_name": "<circuit_id_name>"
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
<tr class="row-even"><td><p>circuit_id_name</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>circuit_id_substring_length</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>circuit_id_substring_offset</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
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
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>is_circuit_id</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_circuit_id_substring</p></td>
<td><p>Bool</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>is_remote_id</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_remote_id_substring</p></td>
<td><p>Bool</p></td>
<td><p>Y*</p></td>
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
<tr class="row-even"><td><p>remote_id_name</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>remote_id_substring_length</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>remote_id_substring_offset</p></td>
<td><p>Unsigned int</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
