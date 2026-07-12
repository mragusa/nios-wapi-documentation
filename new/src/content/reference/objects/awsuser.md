---
layout: "layouts/object.njk"
title: "awsuser : AWS User object."
objectName: "awsuser"
objectTitle: "AWS User object"
description: "An AWS user object represents a specific access key and secret key pair credentials of an AWS user."
sourcePath: "objects/awsuser.html"
permalink: "/reference/objects/awsuser/index.html"
---

<span id="module-awsuser"></span><span id="awsuser-aws-user-object"></span>

## Purpose

An AWS user object represents a specific access key and secret key pair credentials of an AWS user.

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/awsuser` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/awsuser` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `access_key_id`
- `account_id`
- `name`
- `secret_access_key`

<span id="object-reference"></span>

## Object References

<p>References to awsuser are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the name server group object reference has the
following components:</p>
<ul>
<li><p>Access key ID of the AWS user</p></li>
</ul>
<p>Example: awsuser/ZG5zLmJpbmRfY25h:AKIAIY5E3YKTIIDGJKKQ</p>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`access_key_id`](#field-access-key-id) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`account_id`](#field-account-id) | String. | Required | Yes | Yes | Yes |
| [`govcloud_enabled`](#field-govcloud-enabled) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`last_used`](#field-last-used) | Timestamp. | Optional/conditional | Yes | No | No |
| [`name`](#field-name) | String. | Required | Yes | Yes | Yes |
| [`nios_user_name`](#field-nios-user-name) | String. | Optional/conditional | Yes | Yes | Yes |
| [`secret_access_key`](#field-secret-access-key) | String. Values with leading or trailing white space are not valid for this field. | Required | No | Yes | No |
| [`status`](#field-status) | String. Valid values are: SUCCESSFUL UNSUCCESSFUL UNUSED | Optional/conditional | Yes | No | Yes |

<section class="field-detail" aria-labelledby="field-access-key-id">
<span id="access-key-id"></span><span id="awsuser-access-key-id"></span><span id="awsuser.access_key_id"></span>

<h3 id="field-access-key-id"><code>access_key_id</code></h3>

<p>The unique Access Key ID of this AWS user.
Maximum 255 characters.</p>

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
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The access_key_id is part of the base object.</p></div>

#### access_key_id Examples

<div class="field-examples" data-field-example="field-access-key-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsuser?access_key_id=%3Caccess_key_id%3E
```

Request body example:

```json
{
  "access_key_id": "<access_key_id>"
}
```

Response field example:

```json
{
  "_ref": "awsuser/<object-reference>",
  "access_key_id": "<access_key_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-account-id">
<span id="account-id"></span><span id="awsuser-account-id"></span><span id="awsuser.account_id"></span>

<h3 id="field-account-id"><code>account_id</code></h3>

<p>The AWS Account ID of this AWS user.
Maximum 64 characters.</p>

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

<p>The account_id is part of the base object.</p></div>

#### account_id Examples

<div class="field-examples" data-field-example="field-account-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsuser?account_id=%3Caccount_id%3E
```

Request body example:

```json
{
  "account_id": "<account_id>"
}
```

Response field example:

```json
{
  "_ref": "awsuser/<object-reference>",
  "account_id": "<account_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-govcloud-enabled">
<span id="govcloud-enabled"></span><span id="awsuser-govcloud-enabled"></span><span id="awsuser.govcloud_enabled"></span>

<h3 id="field-govcloud-enabled"><code>govcloud_enabled</code></h3>

<p>Indicates if gov cloud is enabled or disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The govcloud_enabled is part of the base object.</p></div>

#### govcloud_enabled Examples

<div class="field-examples" data-field-example="field-govcloud-enabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsuser?govcloud_enabled=%3Cgovcloud_enabled%3E
```

Request body example:

```json
{
  "govcloud_enabled": true
}
```

Response field example:

```json
{
  "_ref": "awsuser/<object-reference>",
  "govcloud_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-used">
<span id="last-used"></span><span id="awsuser-last-used"></span><span id="awsuser.last_used"></span>

<h3 id="field-last-used"><code>last_used</code></h3>

<p>The timestamp when this AWS user credentials was last used.</p>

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

<p>The last_used cannot be updated.</p>
<p>last_used cannot be written.</p></div>

#### last_used Examples

<div class="field-examples" data-field-example="field-last-used">

Response field example:

```json
{
  "_ref": "awsuser/<object-reference>",
  "last_used": "<last_used>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="awsuser-name"></span><span id="awsuser.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The AWS user name.
Maximum 64 characters.</p>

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
GET https://<host>/wapi/v2.13.7/awsuser?name=%3Cname%3E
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
  "_ref": "awsuser/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nios-user-name">
<span id="nios-user-name"></span><span id="awsuser-nios-user-name"></span><span id="awsuser.nios_user_name"></span>

<h3 id="field-nios-user-name"><code>nios_user_name</code></h3>

<p>The NIOS user name mapped to this AWS user.
Maximum 64 characters.</p>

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



#### nios_user_name Examples

<div class="field-examples" data-field-example="field-nios-user-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsuser?nios_user_name=%3Cnios_user_name%3E
```

Request body example:

```json
{
  "nios_user_name": "<nios_user_name>"
}
```

Response field example:

```json
{
  "_ref": "awsuser/<object-reference>",
  "nios_user_name": "<nios_user_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-secret-access-key">
<span id="secret-access-key"></span><span id="awsuser-secret-access-key"></span><span id="awsuser.secret_access_key"></span>

<h3 id="field-secret-access-key"><code>secret_access_key</code></h3>

<p>The Secret Access Key for the Access Key ID of this user.
Maximum 255 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>secret_access_key is not readable.</p></div>

#### secret_access_key Examples

<div class="field-examples" data-field-example="field-secret-access-key">

Request body example:

```json
{
  "secret_access_key": "<secret_access_key>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="awsuser-status"></span><span id="awsuser.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>Indicate the validity status of this AWS user.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: SUCCESSFUL UNSUCCESSFUL UNUSED |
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

<p>The status cannot be updated.</p>
<p>status cannot be written.</p></div>

#### status Examples

<div class="field-examples" data-field-example="field-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/awsuser?status=%3Cstatus%3E
```

Response field example:

```json
{
  "_ref": "awsuser/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

## Examples

### Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-30-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-30-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-30-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-30-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-30-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-30-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-30-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-30-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-30-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-30-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsuser?_return_fields=access_key_id%2Caccount_id%2Cgovcloud_enabled%2Cname&_max_results=25"
```

</div>
<div id="tabs-30-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-30-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/awsuser"
params = {"_return_fields": "access_key_id,account_id,govcloud_enabled,name", "_max_results": 25}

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
<div id="tabs-30-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-30-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsuser?_return_fields=access_key_id%2Caccount_id%2Cgovcloud_enabled%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-30-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-30-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/awsuser?_return_fields=access_key_id%2Caccount_id%2Cgovcloud_enabled%2Cname&_max_results=25"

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
<button id="tabs-31-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-31-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-31-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-31-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-31-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-31-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-31-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-31-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-31-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-31-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "access_key_id": "<access_key_id>",   "account_id": "<account_id>",   "name": "<name>",   "secret_access_key": "<secret_access_key>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsuser"
```

</div>
<div id="tabs-31-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-31-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>",
  "name": "<name>",
  "secret_access_key": "<secret_access_key>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/awsuser",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-31-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-31-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "access_key_id": "<access_key_id>",   "account_id": "<account_id>",   "name": "<name>",   "secret_access_key": "<secret_access_key>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/awsuser"
```

</div>
<div id="tabs-31-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-31-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>",
  "name": "<name>",
  "secret_access_key": "<secret_access_key>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/awsuser"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

### Update Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-32-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-32-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-32-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-32-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-32-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-32-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-32-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-32-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-32-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-32-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "access_key_id": "<access_key_id>",   "account_id": "<account_id>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-32-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-32-python-tab" data-language="python">

```python
import os
import requests

payload = {
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>"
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
<div id="tabs-32-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-32-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "access_key_id": "<access_key_id>",   "account_id": "<account_id>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-32-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-32-powershell-tab" data-language="powershell">

```powershell
$Body = @'
{
  "access_key_id": "<access_key_id>",
  "account_id": "<account_id>"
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
    "_ref": "awsuser/<object-reference>",
    "access_key_id": "<access_key_id>"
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

<h1>awsuser : AWS User object.</h1>
<p>An AWS user object represents a specific access key
and secret key pair credentials of an AWS user.</p>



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
<tr class="row-even"><td><p>access_key_id</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>account_id</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>govcloud_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>last_used</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>nios_user_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>secret_access_key</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
