---
layout: "layouts/object.njk"
title: "threatprotection:profile:rule : Threat Protection Profile Rule object."
objectName: "threatprotection:profile:rule"
objectTitle: "Threat Protection Profile Rule object"
description: "This object provides information about the Threat protection profile rule settings."
sourcePath: "current/10.113.21.71/wapidoc/objects/threatprotection.profile.rule.html"
permalink: "/reference/objects/threatprotection-profile-rule/index.html"
---

## Purpose

This object provides information about the Threat protection profile rule settings.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/threatprotection:profile:rule` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/threatprotection:profile:rule` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-423-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-423-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-423-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-423-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-423-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-423-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-423-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-423-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-423-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-423-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/threatprotection:profile:rule?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-423-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-423-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/threatprotection:profile:rule"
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
<div id="tabs-423-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-423-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/threatprotection:profile:rule?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-423-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-423-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/threatprotection:profile:rule?_return_fields%2B=comment&_max_results=25"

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

This object is documented as not supporting create operations in the current WAPI reference. Use the read/search example to inspect existing objects.

## Success Response

Successful GET searches return a JSON list. Successful POST, PUT, and DELETE operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "threatprotection:profile:rule/<object-reference>",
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

<section id="threatprotection-profile-rule-threat-protection-profile-rule-object">

<p>This object provides information about the Threat protection profile rule
settings.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to threatprotection:profile:rule are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the threat protection profile rule object reference has
the following components:</p>
<blockquote><ul>
<li><p>Name of the Atp Rule object</p></li>
</ul>
</blockquote>
<p>Example: threatprotection:profile:rule/ZG5zLm5ldHdvcmtfdmlldyQxMTk:rulename</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>profile, rule</strong>.</p>
<section id="config">
<h3>config</h3>
<dl class="wapi attribute">
<dt id="threatprotection:profile:rule.config">
config</dt>
<dd></dd></dl>

<p>The threat protection rule configuration.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Threat protection rule configuration</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>config is associated with the field <a href="#legacy-link-#threatprotection-profile-rule-use-config">use_config</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="disable">
<h3>disable</h3>
<dl class="wapi attribute">
<dt id="threatprotection:profile:rule.disable">
disable</dt>
<dd></dd></dl>

<p>Determines if the rule is enabled or not for the profile.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>disable is associated with the field <a href="#legacy-link-#threatprotection-profile-rule-use-disable">use_disable</a> (see <a href="/reference/glossary/">use flag</a>).</p>
</section>
<section id="profile">
<h3>profile</h3>
<dl class="wapi attribute">
<dt id="threatprotection:profile:rule.profile">
profile</dt>
<dd></dd></dl>

<p>The name of the Threat protection profile.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The profile is part of the base object.</p>
<p>The profile cannot be updated.</p>
<p>profile cannot be written.</p>
</section>
<section id="rule">
<h3>rule</h3>
<dl class="wapi attribute">
<dt id="threatprotection:profile:rule.rule">
rule</dt>
<dd></dd></dl>

<p>The rule object name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The rule is part of the base object.</p>
<p>The rule cannot be updated.</p>
<p>rule cannot be written.</p>
</section>
<section id="sid">
<h3>sid</h3>
<dl class="wapi attribute">
<dt id="threatprotection:profile:rule.sid">
sid</dt>
<dd></dd></dl>

<p>The snort rule ID.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The sid cannot be updated.</p>
<p>sid cannot be written.</p>
</section>
<section id="use-config">
<h3>use_config</h3>
<dl class="wapi attribute">
<dt id="threatprotection:profile:rule.use_config">
use_config</dt>
<dd></dd></dl>

<p>Use flag for: config</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="use-disable">
<h3>use_disable</h3>
<dl class="wapi attribute">
<dt id="threatprotection:profile:rule.use_disable">
use_disable</dt>
<dd></dd></dl>

<p>Use flag for: disable</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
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
<tr class="row-even"><td><p>config</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>profile</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>rule</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>sid</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>use_config</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
</section>
