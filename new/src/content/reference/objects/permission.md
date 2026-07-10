---
layout: "layouts/object.njk"
title: "permission : Permissions object."
objectName: "permission"
objectTitle: "Permissions object"
description: "Limited-access admin groups can access certain DHCP resources only if their administrative permissions are defined. By default, the appliance denies access when a limited-access admin group does not have defined permissions. You can grant admin groups read-only or read/write permission, or deny access by using this object."
sourcePath: "current/10.113.21.71/wapidoc/objects/permission.html"
permalink: "/reference/objects/permission/index.html"
---

## Purpose

Limited-access admin groups can access certain DHCP resources only if their administrative permissions are defined. By default, the appliance denies access when a limited-access admin group does not have defined permissions. You can grant admin groups read-only or read/write permission, or deny access by using this object.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/permission` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/permission` | Create an object when required fields are supplied. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

- `group`
- `object`
- `permission`
- `resource_type`
- `role`

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-278-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-278-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-278-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-278-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-278-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-278-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-278-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-278-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-278-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-278-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/permission?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-278-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-278-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/permission"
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
<div id="tabs-278-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-278-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/permission?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-278-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-278-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/permission?_return_fields%2B=comment&_max_results=25"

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
<button id="tabs-279-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-279-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-279-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-279-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-279-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-279-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-279-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-279-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-279-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-279-curl-tab" data-language="curl">

```bash
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "group": "<group>",   "object": "<object>",   "permission": "<permission>",   "resource_type": "<resource_type>",   "role": "<role>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/permission"
```

</div>
<div id="tabs-279-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-279-python-tab" data-language="python" hidden>

```python
import os
import requests

payload = {
  "group": "<group>",
  "object": "<object>",
  "permission": "<permission>",
  "resource_type": "<resource_type>",
  "role": "<role>"
}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}/wapi/v2.13.7/permission",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-279-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-279-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

payload='{   "group": "<group>",   "object": "<object>",   "permission": "<permission>",   "resource_type": "<resource_type>",   "role": "<role>" }'

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/permission"
```

</div>
<div id="tabs-279-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-279-powershell-tab" data-language="powershell" hidden>

```powershell
$Body = @'
{
  "group": "<group>",
  "object": "<object>",
  "permission": "<permission>",
  "resource_type": "<resource_type>",
  "role": "<role>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/permission"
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
    "_ref": "permission/<object-reference>",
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

<section id="permission-permissions-object">

<p>Limited-access admin groups can access certain DHCP resources only if their
administrative permissions are defined. By default, the appliance denies
access when a limited-access admin group does not have defined
permissions. You can grant admin groups read-only or read/write permission,
or deny access by using this object.</p>
<section id="note">
<h2>Note</h2>
<p>Only supported resource_type and object combinations are allowed. Refer to
the Infoblox NIOS Administrator Guide for more information.</p>
<p>For example, the following resource types are not supported when creating
a global permission:</p>
<blockquote><ul>
<li><p>FILE_DIST_DIRECTORY</p></li>
<li><p>FIXED_ADDRESS_TEMPLATE</p></li>
<li><p>IPV6_NETWORK_CONTAINER</p></li>
<li><p>IPV6_FIXED_ADDRESS_TEMPLATE</p></li>
<li><p>IPV6_NETWORK_TEMPLATE</p></li>
<li><p>IPV6_RANGE_TEMPLATE</p></li>
<li><p>MEMBER_AAA_PROPERTIES</p></li>
<li><p>MEMBER_DHCP_PROPERTIES</p></li>
<li><p>MEMBER_DNS_PROPERTIES</p></li>
<li><p>MEMBER_FILE_DIST_PROPERTIES</p></li>
<li><p>MEMBER_SECURITY_PROPERTIES</p></li>
<li><p>NETWORK_CONTAINER</p></li>
<li><p>NETWORK_TEMPLATE</p></li>
<li><p>RANGE_TEMPLATE</p></li>
<li><p>RESTART_SERVICE</p></li>
<li><p>SUB_GRID_NETWORK_VIEW_PARENT</p></li>
</ul>
</blockquote>
</section>
<section id="examples">
<h2>Examples</h2>
<p>To create object permission for a specific zone, send the reference in the
object field:
{“group”: “1”, “permission”: “READ”,
“object”: “zone_auth/ZG5zLnpvbmUkLl9kZWZhdWx0LmF6:az/default”}</p>
<p>To create global permission for all IPv6 Network objects, send IPV6_NETWORK
in the resource_type field:
{“group”: “1”, “permission”: “READ”, “resource_type”: “IPV6_NETWORK”}</p>
<p>To create permission for all IPv4 DHCP ranges inside a specific network
container, send the reference in the object field and RANGE in the
resource_type field:
{“group”: “1”, “permission”: “READ”, “object”:
“networkcontainer/ZG5zLm5ldHdvcmtfY29Iui4yMC4wLzI0LzA:2.2.20.0/24/default”,
“resource_type”: “RANGE”}</p>
</section>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to permission are <a href="/getting-started/overview/">object references</a>.
The <em>name</em> part of a permission object reference has the following
components:</p>
<blockquote><ul>
<li><p>Group name</p></li>
<li><p>Permission</p></li>
</ul>
</blockquote>
<p>Example: permission:cname/ZG5zLmJpbmRfY25h:group1/WRITE</p>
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
<p>The basic version of the object contains the field(s): <strong>group, permission, resource_type, role</strong>.</p>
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
<tr class="row-even"><td><p>group</p></td>
<td><p>One of group or role is required.</p></td>
</tr>
<tr class="row-odd"><td><p>object</p></td>
<td><p>At least one of object or resource_type is required.</p></td>
</tr>
<tr class="row-even"><td><p>permission</p></td>
<td></td>
</tr>
<tr class="row-odd"><td><p>resource_type</p></td>
<td><p>At least one of object or resource_type is required.</p></td>
</tr>
<tr class="row-even"><td><p>role</p></td>
<td><p>One of group or role is required.</p></td>
</tr>
</tbody>
</table>
<section id="group">
<h3>group</h3>
<dl class="wapi attribute">
<dt id="permission.group">
group</dt>
<dd></dd></dl>

<p>The name of the admin group this permission applies to.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>One of group or role is required.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The group is part of the base object.</p>
</section>
<section id="object">
<h3>object</h3>
<dl class="wapi attribute">
<dt id="permission.object">
object</dt>
<dd></dd></dl>

<p>A reference to a WAPI object, which will be the object this permission
applies to.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>At least one of object or resource_type is required.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
</section>
<section id="permission">
<h3>permission</h3>
<dl class="wapi attribute">
<dt id="permission.permission">
permission</dt>
<dd></dd></dl>

<p>The type of permission.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>DENY</p></li>
<li><p>READ</p></li>
<li><p>WRITE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The field is required on creation.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The permission is part of the base object.</p>
</section>
<section id="resource-type">
<h3>resource_type</h3>
<dl class="wapi attribute">
<dt id="permission.resource_type">
resource_type</dt>
<dd></dd></dl>

<p>The type of resource this permission applies to. If ‘object’ is set,
the permission is going to apply to child objects of the specified
type, for example if ‘object’ was set to an authoritative zone
reference and ‘resource_type’ was set to ‘A’, the permission would
apply to A Resource Records within the specified zone.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>A</p></li>
<li><p>AAAA</p></li>
<li><p>AAA_EXTERNAL_SERVICE</p></li>
<li><p>ADD_A_RR_WITH_EMPTY_HOSTNAME</p></li>
<li><p>ALIAS</p></li>
<li><p>BFD_TEMPLATE</p></li>
<li><p>BULKHOST</p></li>
<li><p>CAA</p></li>
<li><p>CA_CERTIFICATE</p></li>
<li><p>CLUSTER</p></li>
<li><p>CNAME</p></li>
<li><p>CSV_IMPORT_TASK</p></li>
<li><p>DASHBOARD_TASK</p></li>
<li><p>DATACOLLECTOR_CLUSTER</p></li>
<li><p>DEFINED_ACL</p></li>
<li><p>DELETED_OBJS_INFO_TRACKING</p></li>
<li><p>DEVICE</p></li>
<li><p>DHCP_FINGERPRINT</p></li>
<li><p>DHCP_LEASE_HISTORY</p></li>
<li><p>DHCP_MAC_FILTER</p></li>
<li><p>DNAME</p></li>
<li><p>DNS64_SYNTHESIS_GROUP</p></li>
<li><p>FILE_DIST_DIRECTORY</p></li>
<li><p>FIREEYE_PUBLISH_ALERT</p></li>
<li><p>FIXED_ADDRESS</p></li>
<li><p>FIXED_ADDRESS_TEMPLATE</p></li>
<li><p>GRID_AAA_PROPERTIES</p></li>
<li><p>GRID_ANALYTICS_PROPERTIES</p></li>
<li><p>GRID_DHCP_PROPERTIES</p></li>
<li><p>GRID_DNS_PROPERTIES</p></li>
<li><p>GRID_FILE_DIST_PROPERTIES</p></li>
<li><p>GRID_REPORTING_PROPERTIES</p></li>
<li><p>GRID_SECURITY_PROPERTIES</p></li>
<li><p>HOST</p></li>
<li><p>HOST_ADDRESS</p></li>
<li><p>HSM_GROUP</p></li>
<li><p>HTTPS</p></li>
<li><p>IDNS_CERTIFICATE</p></li>
<li><p>IDNS_GEO_IP</p></li>
<li><p>IDNS_LBDN</p></li>
<li><p>IDNS_LBDN_RECORD</p></li>
<li><p>IDNS_MONITOR</p></li>
<li><p>IDNS_POOL</p></li>
<li><p>IDNS_SERVER</p></li>
<li><p>IDNS_TOPOLOGY</p></li>
<li><p>IMC_AVP</p></li>
<li><p>IMC_PROPERTIES</p></li>
<li><p>IMC_SITE</p></li>
<li><p>IPV6_DHCP_LEASE_HISTORY</p></li>
<li><p>IPV6_FIXED_ADDRESS</p></li>
<li><p>IPV6_FIXED_ADDRESS_TEMPLATE</p></li>
<li><p>IPV6_HOST_ADDRESS</p></li>
<li><p>IPV6_NETWORK</p></li>
<li><p>IPV6_NETWORK_CONTAINER</p></li>
<li><p>IPV6_NETWORK_TEMPLATE</p></li>
<li><p>IPV6_RANGE</p></li>
<li><p>IPV6_RANGE_TEMPLATE</p></li>
<li><p>IPV6_SHARED_NETWORK</p></li>
<li><p>IPV6_TEMPLATE</p></li>
<li><p>KERBEROS_KEY</p></li>
<li><p>MEMBER</p></li>
<li><p>MEMBER_ANALYTICS_PROPERTIES</p></li>
<li><p>MEMBER_CLOUD</p></li>
<li><p>MEMBER_DHCP_PROPERTIES</p></li>
<li><p>MEMBER_DNS_PROPERTIES</p></li>
<li><p>MEMBER_FILE_DIST_PROPERTIES</p></li>
<li><p>MEMBER_SECURITY_PROPERTIES</p></li>
<li><p>MSSERVER</p></li>
<li><p>MS_ADSITES_DOMAIN</p></li>
<li><p>MS_SUPERSCOPE</p></li>
<li><p>MX</p></li>
<li><p>NAPTR</p></li>
<li><p>NETWORK</p></li>
<li><p>NETWORK_CONTAINER</p></li>
<li><p>NETWORK_DISCOVERY</p></li>
<li><p>NETWORK_TEMPLATE</p></li>
<li><p>NETWORK_VIEW</p></li>
<li><p>OCSP_SERVICE</p></li>
<li><p>OPTION_SPACE</p></li>
<li><p>PORT_CONTROL</p></li>
<li><p>PTR</p></li>
<li><p>RANGE</p></li>
<li><p>RANGE_TEMPLATE</p></li>
<li><p>RECLAMATION</p></li>
<li><p>REPORTING_DASHBOARD</p></li>
<li><p>REPORTING_SEARCH</p></li>
<li><p>RESPONSE_POLICY_RULE</p></li>
<li><p>RESPONSE_POLICY_ZONE</p></li>
<li><p>RESTART_SERVICE</p></li>
<li><p>RESTORABLE_OPERATION</p></li>
<li><p>ROAMING_HOST</p></li>
<li><p>RULESET</p></li>
<li><p>SAML_AUTH_SERVICE</p></li>
<li><p>SCHEDULE_TASK</p></li>
<li><p>SG_IPV4_NETWORK</p></li>
<li><p>SG_IPV6_NETWORK</p></li>
<li><p>SG_NETWORK_VIEW</p></li>
<li><p>SHARED_A</p></li>
<li><p>SHARED_AAAA</p></li>
<li><p>SHARED_CNAME</p></li>
<li><p>SHARED_MX</p></li>
<li><p>SHARED_NETWORK</p></li>
<li><p>SHARED_RECORD_GROUP</p></li>
<li><p>SHARED_SRV</p></li>
<li><p>SHARED_TXT</p></li>
<li><p>SRV</p></li>
<li><p>SUB_GRID</p></li>
<li><p>SUB_GRID_NETWORK_VIEW_PARENT</p></li>
<li><p>SUPER_HOST</p></li>
<li><p>SVCB</p></li>
<li><p>TEMPLATE</p></li>
<li><p>TENANT</p></li>
<li><p>TLSA</p></li>
<li><p>TXT</p></li>
<li><p>Unknown</p></li>
<li><p>VIEW</p></li>
<li><p>VLAN_OBJECTS</p></li>
<li><p>VLAN_RANGE</p></li>
<li><p>VLAN_VIEW</p></li>
<li><p>ZONE</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>At least one of object or resource_type is required.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The resource_type is part of the base object.</p>
</section>
<section id="role">
<h3>role</h3>
<dl class="wapi attribute">
<dt id="permission.role">
role</dt>
<dd></dd></dl>

<p>The name of the role this permission applies to.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>One of group or role is required.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The role is part of the base object.</p>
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
<tr class="row-even"><td><p>group</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>object</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>permission</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>resource_type</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>role</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>
</section>
