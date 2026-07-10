---
layout: "layouts/object.njk"
title: "threatprotection:grid:rule : Threat protection custom rule object."
objectName: "threatprotection:grid:rule"
objectTitle: "Threat protection custom rule object"
description: "This object provides information about the threat protection custom rule settings."
sourcePath: "current/10.113.21.71/wapidoc/objects/threatprotection.grid.rule.html"
permalink: "/reference/objects/threatprotection-grid-rule/index.html"
---

## Purpose

This object provides information about the threat protection custom rule settings.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/threatprotection:grid:rule` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/threatprotection:grid:rule` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `template`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-419-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-419-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-419-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-419-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-419-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-419-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-419-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-419-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-419-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-419-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/threatprotection:grid:rule?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-419-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-419-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/threatprotection:grid:rule"
params = {"_return_fields+": "comment", "_max_results": 25}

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
<div id="tabs-419-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-419-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/threatprotection:grid:rule?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-419-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-419-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/threatprotection:grid:rule?_return_fields%2B=comment&_max_results=25"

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

## Create Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-420-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-420-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-420-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-420-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-420-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-420-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-420-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-420-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-420-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-420-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "template": "<template>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/threatprotection:grid:rule"
```

</div>
<div id="tabs-420-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-420-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "template": "<template>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/threatprotection:grid:rule",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-420-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-420-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "template": "<template>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/threatprotection:grid:rule"
```

</div>
<div id="tabs-420-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-420-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "template": "<template>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/threatprotection:grid:rule"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body
```

</div>
</div>

## Success Response

Successful GET searches return a JSON list. Successful POST, PUT, and DELETE operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "threatprotection:grid:rule/<object-reference>",
    "comment": "Example object returned by WAPI"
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

Object references are installation-specific. Search first, store the returned `_ref`, and use that value for read, update, or delete operations.

## Migrated Reference

<section id="threatprotection-grid-rule-threat-protection-custom-rule-object">

<p>This object provides information about the threat protection custom rule
settings.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to threatprotection:grid:rule are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the threatprotection:grid:rule object reference has
the following components:</p>
<blockquote><ul>
<li><p>The name of the threat protection ruleset the custom rule assigned to.</p></li>
<li><p>The name of the threat protection custom rule with its rule config
parameters concatenated.</p></li>
<li><p>The sid of the threat protection custom rule.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>threatprotection:grid:rule/YXRwLmNsdXN0yb3BlcnRpZXMkMA:
UDPAttackCounterMeasures:DDOSPrevention%3A:4916</p>
</dd>
</dl>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>name, ruleset, sid</strong>.</p>
<p>The following fields are required to create this object:</p>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Notes</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>template</p></td>
<td></td>
</tr>
</tbody>
</table>
<section id="allowed-actions">
<h3>allowed_actions</h3>
<dl class="wapi attribute">
<dt id="threatprotection:grid:rule.allowed_actions">
allowed_actions</dt>
<dd></dd></dl>

<p>The list of allowed actions of the custom rule.</p>
<p><strong>Type</strong></p>
<p>Enum values array.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ALERT</p></li>
<li><p>DROP</p></li>
<li><p>PASS</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The allowed_actions cannot be updated.</p>
<p>allowed_actions cannot be written.</p>
</section>
<section id="category">
<h3>category</h3>
<dl class="wapi attribute">
<dt id="threatprotection:grid:rule.category">
category</dt>
<dd></dd></dl>

<p>The rule category the custom rule assigned to.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The category cannot be updated.</p>
<p>category cannot be written.</p>
</section>
<section id="comment">
<h3>comment</h3>
<dl class="wapi attribute">
<dt id="threatprotection:grid:rule.comment">
comment</dt>
<dd></dd></dl>

<p>The human readable comment for the custom rule.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
</section>
<section id="config">
<h3>config</h3>
<dl class="wapi attribute">
<dt id="threatprotection:grid:rule.config">
config</dt>
<dd></dd></dl>

<p>The rule config of the template.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Threat protection rule configuration</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="description">
<h3>description</h3>
<dl class="wapi attribute">
<dt id="threatprotection:grid:rule.description">
description</dt>
<dd></dd></dl>

<p>The description of the custom rule.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The description cannot be updated.</p>
<p>description cannot be written.</p>
</section>
<section id="disabled">
<h3>disabled</h3>
<dl class="wapi attribute">
<dt id="threatprotection:grid:rule.disabled">
disabled</dt>
<dd></dd></dl>

<p>Determines if the custom rule is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="is-factory-reset-enabled">
<h3>is_factory_reset_enabled</h3>
<dl class="wapi attribute">
<dt id="threatprotection:grid:rule.is_factory_reset_enabled">
is_factory_reset_enabled</dt>
<dd></dd></dl>

<p>Determines if factory reset is enabled for the custom rule.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The is_factory_reset_enabled cannot be updated.</p>
<p>is_factory_reset_enabled cannot be written.</p>
</section>
<section id="name">
<h3>name</h3>
<dl class="wapi attribute">
<dt id="threatprotection:grid:rule.name">
name</dt>
<dd></dd></dl>

<p>The name of the rule custom rule concatenated with its rule config
parameters.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p>
<p>name cannot be written.</p>
</section>
<section id="ruleset">
<h3>ruleset</h3>
<dl class="wapi attribute">
<dt id="threatprotection:grid:rule.ruleset">
ruleset</dt>
<dd></dd></dl>

<p>The version of the ruleset the custom rule assigned to.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The ruleset is part of the base object.</p>
<p>The ruleset cannot be updated.</p>
<p>ruleset cannot be written.</p>
</section>
<section id="sid">
<h3>sid</h3>
<dl class="wapi attribute">
<dt id="threatprotection:grid:rule.sid">
sid</dt>
<dd></dd></dl>

<p>The Rule ID.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The sid is part of the base object.</p>
<p>The sid cannot be updated.</p>
<p>sid cannot be written.</p>
</section>
<section id="template">
<h3>template</h3>
<dl class="wapi attribute">
<dt id="threatprotection:grid:rule.template">
template</dt>
<dd></dd></dl>

<p>The threat protection rule template used to create this rule.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="type">
<h3>type</h3>
<dl class="wapi attribute">
<dt id="threatprotection:grid:rule.type">
type</dt>
<dd></dd></dl>

<p>The type of the custom rule.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AUTO</p></li>
<li><p>CUSTOM</p></li>
<li><p>SYSTEM</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The type cannot be updated.</p>
<p>type cannot be written.</p>
</section>
</section>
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
<tr class="row-even"><td><p>allowed_actions</p></td>
<td><p>[Enum]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>category</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>config</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>disabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_factory_reset_enabled</p></td>
<td><p>Bool</p></td>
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
<tr class="row-even"><td><p>ruleset</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>sid</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>template</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
</section>
