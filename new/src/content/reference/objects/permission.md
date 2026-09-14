---
layout: "layouts/object.njk"
title: "permission : Permissions object."
objectName: "permission"
objectTitle: "Permissions object"
description: "Limited-access admin groups can access certain DHCP resources only if their administrative permissions are defined. By default, the appliance denies access when a limited-access admin group does not have defined permissions. You can grant admin groups read-only or read/write permission, or deny access by using this object."
sourcePath: "objects/permission.html"
permalink: "/reference/objects/permission/index.html"
---

<span id="module-permission"></span><span id="permission-permissions-object"></span>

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

<section id="legacy-examples">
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

## Object reference

<p>References to permission are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a permission object reference has the following
components:</p>
<blockquote><ul>
<li><p>Group name</p></li>
<li><p>Permission</p></li>
</ul>
</blockquote>
<p>Example: permission:cname/ZG5zLmJpbmRfY25h:group1/WRITE</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/permission` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/permission` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `group`
- `object`
- `permission`
- `resource_type`
- `role`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`group`](#field-group) | String. | Required | Yes | Yes | Yes |
| [`object`](#field-object) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Required | Yes | Yes | Yes |
| [`permission`](#field-permission) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DENY</p></li> <li><p>READ</p></li> <li><p>WRITE</p></li> </ul> </dd> </dl> | Required | Yes | Yes | Yes |
| [`resource_type`](#field-resource-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>A</p></li> <li><p>AAAA</p></li> <li><p>AAA_EXTERNAL_SERVICE</p></li> <li><p>ADD_A_RR_WITH_EMPTY_HOSTNAME</p></li> <li><p>ALIAS</p></li> <li><p>BFD_TEMPLATE</p></li> <li><p>BULKHOST</p></li> <li><p>CAA</p></li> <li><p>CA_CERTIFICATE</p></li> <li><p>CLUSTER</p></li> <li><p>CNAME</p></li> <li><p>CSV_IMPORT_TASK</p></li> <li><p>DASHBOARD_TASK</p></li> <li><p>DATACOLLECTOR_CLUSTER</p></li> <li><p>DEFINED_ACL</p></li> <li><p>DELETED_OBJS_INFO_TRACKING</p></li> <li><p>DEVICE</p></li> <li><p>DHCP_FINGERPRINT</p></li> <li><p>DHCP_LEASE_HISTORY</p></li> <li><p>DHCP_MAC_FILTER</p></li> <li><p>DNAME</p></li> <li><p>DNS64_SYNTHESIS_GROUP</p></li> <li><p>FILE_DIST_DIRECTORY</p></li> <li><p>FIREEYE_PUBLISH_ALERT</p></li> <li><p>FIXED_ADDRESS</p></li> <li><p>FIXED_ADDRESS_TEMPLATE</p></li> <li><p>GRID_AAA_PROPERTIES</p></li> <li><p>GRID_ANALYTICS_PROPERTIES</p></li> <li><p>GRID_DHCP_PROPERTIES</p></li> <li><p>GRID_DNS_PROPERTIES</p></li> <li><p>GRID_FILE_DIST_PROPERTIES</p></li> <li><p>GRID_REPORTING_PROPERTIES</p></li> <li><p>GRID_SECURITY_PROPERTIES</p></li> <li><p>HOST</p></li> <li><p>HOST_ADDRESS</p></li> <li><p>HSM_GROUP</p></li> <li><p>HTTPS</p></li> <li><p>IDNS_CERTIFICATE</p></li> <li><p>IDNS_GEO_IP</p></li> <li><p>IDNS_LBDN</p></li> <li><p>IDNS_LBDN_RECORD</p></li> <li><p>IDNS_MONITOR</p></li> <li><p>IDNS_POOL</p></li> <li><p>IDNS_SERVER</p></li> <li><p>IDNS_TOPOLOGY</p></li> <li><p>IMC_AVP</p></li> <li><p>IMC_PROPERTIES</p></li> <li><p>IMC_SITE</p></li> <li><p>IPV6_DHCP_LEASE_HISTORY</p></li> <li><p>IPV6_FIXED_ADDRESS</p></li> <li><p>IPV6_FIXED_ADDRESS_TEMPLATE</p></li> <li><p>IPV6_HOST_ADDRESS</p></li> <li><p>IPV6_NETWORK</p></li> <li><p>IPV6_NETWORK_CONTAINER</p></li> <li><p>IPV6_NETWORK_TEMPLATE</p></li> <li><p>IPV6_RANGE</p></li> <li><p>IPV6_RANGE_TEMPLATE</p></li> <li><p>IPV6_SHARED_NETWORK</p></li> <li><p>IPV6_TEMPLATE</p></li> <li><p>KERBEROS_KEY</p></li> <li><p>MEMBER</p></li> <li><p>MEMBER_ANALYTICS_PROPERTIES</p></li> <li><p>MEMBER_CLOUD</p></li> <li><p>MEMBER_DHCP_PROPERTIES</p></li> <li><p>MEMBER_DNS_PROPERTIES</p></li> <li><p>MEMBER_FILE_DIST_PROPERTIES</p></li> <li><p>MEMBER_SECURITY_PROPERTIES</p></li> <li><p>MSSERVER</p></li> <li><p>MS_ADSITES_DOMAIN</p></li> <li><p>MS_SUPERSCOPE</p></li> <li><p>MX</p></li> <li><p>NAPTR</p></li> <li><p>NETWORK</p></li> <li><p>NETWORK_CONTAINER</p></li> <li><p>NETWORK_DISCOVERY</p></li> <li><p>NETWORK_TEMPLATE</p></li> <li><p>NETWORK_VIEW</p></li> <li><p>OCSP_SERVICE</p></li> <li><p>OPTION_SPACE</p></li> <li><p>PORT_CONTROL</p></li> <li><p>PTR</p></li> <li><p>RANGE</p></li> <li><p>RANGE_TEMPLATE</p></li> <li><p>RECLAMATION</p></li> <li><p>REPORTING_DASHBOARD</p></li> <li><p>REPORTING_SEARCH</p></li> <li><p>RESPONSE_POLICY_RULE</p></li> <li><p>RESPONSE_POLICY_ZONE</p></li> <li><p>RESTART_SERVICE</p></li> <li><p>RESTORABLE_OPERATION</p></li> <li><p>ROAMING_HOST</p></li> <li><p>RULESET</p></li> <li><p>SAML_AUTH_SERVICE</p></li> <li><p>SCHEDULE_TASK</p></li> <li><p>SG_IPV4_NETWORK</p></li> <li><p>SG_IPV6_NETWORK</p></li> <li><p>SG_NETWORK_VIEW</p></li> <li><p>SHARED_A</p></li> <li><p>SHARED_AAAA</p></li> <li><p>SHARED_CNAME</p></li> <li><p>SHARED_MX</p></li> <li><p>SHARED_NETWORK</p></li> <li><p>SHARED_RECORD_GROUP</p></li> <li><p>SHARED_SRV</p></li> <li><p>SHARED_TXT</p></li> <li><p>SRV</p></li> <li><p>SUB_GRID</p></li> <li><p>SUB_GRID_NETWORK_VIEW_PARENT</p></li> <li><p>SUPER_HOST</p></li> <li><p>SVCB</p></li> <li><p>TEMPLATE</p></li> <li><p>TENANT</p></li> <li><p>TLSA</p></li> <li><p>TXT</p></li> <li><p>Unknown</p></li> <li><p>VIEW</p></li> <li><p>VLAN_OBJECTS</p></li> <li><p>VLAN_RANGE</p></li> <li><p>VLAN_VIEW</p></li> <li><p>ZONE</p></li> </ul> </dd> </dl> | Required | Yes | Yes | Yes |
| [`role`](#field-role) | String. | Required | Yes | Yes | Yes |

<section class="field-detail" aria-labelledby="field-group">
<span id="group"></span><span id="permission-group"></span><span id="permission.group"></span>

<h3 id="field-group"><code>group</code></h3>

<p>The name of the admin group this permission applies to.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>One of group or role is required.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The group is part of the base object.</p></div>

#### group examples

<div class="field-examples" data-field-example="field-group">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/permission?group=%3Cgroup%3E
```

Request body example:

```json
{
  "group": "<group>"
}
```

Response field example:

```json
{
  "_ref": "permission/<object-reference>",
  "group": "<group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-object">
<span id="object"></span><span id="permission-object"></span><span id="permission.object"></span>

<h3 id="field-object"><code>object</code></h3>

<p>A reference to a WAPI object, which will be the object this permission
applies to.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>At least one of object or resource_type is required.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### object examples

<div class="field-examples" data-field-example="field-object">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/permission?object=%3Cobject%3E
```

Request body example:

```json
{
  "object": "<object>"
}
```

Response field example:

```json
{
  "_ref": "permission/<object-reference>",
  "object": "<object>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-permission">
<span id="permission"></span><span id="permission-permission"></span><span id="permission.permission"></span>

<h3 id="field-permission"><code>permission</code></h3>

<p>The type of permission.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>DENY</p></li> <li><p>READ</p></li> <li><p>WRITE</p></li> </ul> </dd> </dl> |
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

<p>The permission is part of the base object.</p></div>

#### permission examples

<div class="field-examples" data-field-example="field-permission">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/permission?permission=%3Cpermission%3E
```

Request body example:

```json
{
  "permission": "<permission>"
}
```

Response field example:

```json
{
  "_ref": "permission/<object-reference>",
  "permission": "<permission>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-resource-type">
<span id="resource-type"></span><span id="permission-resource-type"></span><span id="permission.resource_type"></span>

<h3 id="field-resource-type"><code>resource_type</code></h3>

<p>The type of resource this permission applies to. If ‘object’ is set,
the permission is going to apply to child objects of the specified
type, for example if ‘object’ was set to an authoritative zone
reference and ‘resource_type’ was set to ‘A’, the permission would
apply to A Resource Records within the specified zone.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>A</p></li> <li><p>AAAA</p></li> <li><p>AAA_EXTERNAL_SERVICE</p></li> <li><p>ADD_A_RR_WITH_EMPTY_HOSTNAME</p></li> <li><p>ALIAS</p></li> <li><p>BFD_TEMPLATE</p></li> <li><p>BULKHOST</p></li> <li><p>CAA</p></li> <li><p>CA_CERTIFICATE</p></li> <li><p>CLUSTER</p></li> <li><p>CNAME</p></li> <li><p>CSV_IMPORT_TASK</p></li> <li><p>DASHBOARD_TASK</p></li> <li><p>DATACOLLECTOR_CLUSTER</p></li> <li><p>DEFINED_ACL</p></li> <li><p>DELETED_OBJS_INFO_TRACKING</p></li> <li><p>DEVICE</p></li> <li><p>DHCP_FINGERPRINT</p></li> <li><p>DHCP_LEASE_HISTORY</p></li> <li><p>DHCP_MAC_FILTER</p></li> <li><p>DNAME</p></li> <li><p>DNS64_SYNTHESIS_GROUP</p></li> <li><p>FILE_DIST_DIRECTORY</p></li> <li><p>FIREEYE_PUBLISH_ALERT</p></li> <li><p>FIXED_ADDRESS</p></li> <li><p>FIXED_ADDRESS_TEMPLATE</p></li> <li><p>GRID_AAA_PROPERTIES</p></li> <li><p>GRID_ANALYTICS_PROPERTIES</p></li> <li><p>GRID_DHCP_PROPERTIES</p></li> <li><p>GRID_DNS_PROPERTIES</p></li> <li><p>GRID_FILE_DIST_PROPERTIES</p></li> <li><p>GRID_REPORTING_PROPERTIES</p></li> <li><p>GRID_SECURITY_PROPERTIES</p></li> <li><p>HOST</p></li> <li><p>HOST_ADDRESS</p></li> <li><p>HSM_GROUP</p></li> <li><p>HTTPS</p></li> <li><p>IDNS_CERTIFICATE</p></li> <li><p>IDNS_GEO_IP</p></li> <li><p>IDNS_LBDN</p></li> <li><p>IDNS_LBDN_RECORD</p></li> <li><p>IDNS_MONITOR</p></li> <li><p>IDNS_POOL</p></li> <li><p>IDNS_SERVER</p></li> <li><p>IDNS_TOPOLOGY</p></li> <li><p>IMC_AVP</p></li> <li><p>IMC_PROPERTIES</p></li> <li><p>IMC_SITE</p></li> <li><p>IPV6_DHCP_LEASE_HISTORY</p></li> <li><p>IPV6_FIXED_ADDRESS</p></li> <li><p>IPV6_FIXED_ADDRESS_TEMPLATE</p></li> <li><p>IPV6_HOST_ADDRESS</p></li> <li><p>IPV6_NETWORK</p></li> <li><p>IPV6_NETWORK_CONTAINER</p></li> <li><p>IPV6_NETWORK_TEMPLATE</p></li> <li><p>IPV6_RANGE</p></li> <li><p>IPV6_RANGE_TEMPLATE</p></li> <li><p>IPV6_SHARED_NETWORK</p></li> <li><p>IPV6_TEMPLATE</p></li> <li><p>KERBEROS_KEY</p></li> <li><p>MEMBER</p></li> <li><p>MEMBER_ANALYTICS_PROPERTIES</p></li> <li><p>MEMBER_CLOUD</p></li> <li><p>MEMBER_DHCP_PROPERTIES</p></li> <li><p>MEMBER_DNS_PROPERTIES</p></li> <li><p>MEMBER_FILE_DIST_PROPERTIES</p></li> <li><p>MEMBER_SECURITY_PROPERTIES</p></li> <li><p>MSSERVER</p></li> <li><p>MS_ADSITES_DOMAIN</p></li> <li><p>MS_SUPERSCOPE</p></li> <li><p>MX</p></li> <li><p>NAPTR</p></li> <li><p>NETWORK</p></li> <li><p>NETWORK_CONTAINER</p></li> <li><p>NETWORK_DISCOVERY</p></li> <li><p>NETWORK_TEMPLATE</p></li> <li><p>NETWORK_VIEW</p></li> <li><p>OCSP_SERVICE</p></li> <li><p>OPTION_SPACE</p></li> <li><p>PORT_CONTROL</p></li> <li><p>PTR</p></li> <li><p>RANGE</p></li> <li><p>RANGE_TEMPLATE</p></li> <li><p>RECLAMATION</p></li> <li><p>REPORTING_DASHBOARD</p></li> <li><p>REPORTING_SEARCH</p></li> <li><p>RESPONSE_POLICY_RULE</p></li> <li><p>RESPONSE_POLICY_ZONE</p></li> <li><p>RESTART_SERVICE</p></li> <li><p>RESTORABLE_OPERATION</p></li> <li><p>ROAMING_HOST</p></li> <li><p>RULESET</p></li> <li><p>SAML_AUTH_SERVICE</p></li> <li><p>SCHEDULE_TASK</p></li> <li><p>SG_IPV4_NETWORK</p></li> <li><p>SG_IPV6_NETWORK</p></li> <li><p>SG_NETWORK_VIEW</p></li> <li><p>SHARED_A</p></li> <li><p>SHARED_AAAA</p></li> <li><p>SHARED_CNAME</p></li> <li><p>SHARED_MX</p></li> <li><p>SHARED_NETWORK</p></li> <li><p>SHARED_RECORD_GROUP</p></li> <li><p>SHARED_SRV</p></li> <li><p>SHARED_TXT</p></li> <li><p>SRV</p></li> <li><p>SUB_GRID</p></li> <li><p>SUB_GRID_NETWORK_VIEW_PARENT</p></li> <li><p>SUPER_HOST</p></li> <li><p>SVCB</p></li> <li><p>TEMPLATE</p></li> <li><p>TENANT</p></li> <li><p>TLSA</p></li> <li><p>TXT</p></li> <li><p>Unknown</p></li> <li><p>VIEW</p></li> <li><p>VLAN_OBJECTS</p></li> <li><p>VLAN_RANGE</p></li> <li><p>VLAN_VIEW</p></li> <li><p>ZONE</p></li> </ul> </dd> </dl> |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>At least one of object or resource_type is required.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The resource_type is part of the base object.</p></div>

#### resource_type examples

<div class="field-examples" data-field-example="field-resource-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/permission?resource_type=%3Cresource_type%3E
```

Request body example:

```json
{
  "resource_type": "<resource_type>"
}
```

Response field example:

```json
{
  "_ref": "permission/<object-reference>",
  "resource_type": "<resource_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-role">
<span id="role"></span><span id="permission-role"></span><span id="permission.role"></span>

<h3 id="field-role"><code>role</code></h3>

<p>The name of the role this permission applies to.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>One of group or role is required.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The role is part of the base object.</p></div>

#### role examples

<div class="field-examples" data-field-example="field-role">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/permission?role=%3Crole%3E
```

Request body example:

```json
{
  "role": "<role>"
}
```

Response field example:

```json
{
  "_ref": "permission/<object-reference>",
  "role": "<role>"
}
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-504-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-504-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-504-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-504-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-504-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-504-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-504-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-504-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-504-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-504-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-504-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-504-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-504-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-504-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/permission?_return_fields=group%2Cpermission%2Cresource_type%2Crole&_max_results=25"
```

</div>
<div id="tabs-504-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-504-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/permission?_return_fields=group%2Cpermission%2Cresource_type%2Crole&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-504-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-504-python-tab" data-language="python">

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
    "permission",
    params={"_return_fields": "group,permission,resource_type,role", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-504-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-504-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/permission?_return_fields=group%2Cpermission%2Cresource_type%2Crole&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-504-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-504-go-tab" data-language="go">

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

    object := newWAPIObject("permission", []string{"group", "permission", "resource_type", "role"}, nil)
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
<div id="tabs-504-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-504-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/permission", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "group,permission,resource_type,role"), ("_max_results", "25")])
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
<button id="tabs-505-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-505-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-505-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-505-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-505-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-505-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-505-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-505-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-505-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-505-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-505-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-505-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-505-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-505-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "group": "<group>",   "object": "<object>",   "permission": "<permission>",   "resource_type": "<resource_type>",   "role": "<role>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/permission"
```

</div>
<div id="tabs-505-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-505-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "group": "<group>",   "object": "<object>",   "permission": "<permission>",   "resource_type": "<resource_type>",   "role": "<role>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/permission"
```

</div>
<div id="tabs-505-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-505-python-tab" data-language="python">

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

# Replace placeholder payload values with valid data for your Grid.
payload = {
  "group": "<group>",
  "object": "<object>",
  "permission": "<permission>",
  "resource_type": "<resource_type>",
  "role": "<role>"
}

# Create operations target the object collection endpoint.
response = wapi.post("permission", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-505-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-505-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "group": "<group>",
  "object": "<object>",
  "permission": "<permission>",
  "resource_type": "<resource_type>",
  "role": "<role>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/permission"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-505-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-505-go-tab" data-language="go">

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

    payloadJSON := `{
  "group": "<group>",
  "object": "<object>",
  "permission": "<permission>",
  "resource_type": "<resource_type>",
  "role": "<role>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("permission", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-505-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-505-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/permission", host);
    let payload: Value = serde_json::from_str(r#"{
  "group": "<group>",
  "object": "<object>",
  "permission": "<permission>",
  "resource_type": "<resource_type>",
  "role": "<role>"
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
<button id="tabs-506-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-506-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-506-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-506-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-506-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-506-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-506-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-506-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-506-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-506-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-506-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-506-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-506-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-506-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "group": "<group>",   "object": "<object>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-506-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-506-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "group": "<group>",   "object": "<object>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-506-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-506-python-tab" data-language="python">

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

# PUT requires a concrete object reference, not an object collection URL.
# Set WAPI_OBJECT_REF to the _ref returned by a prior search.
payload = {
  "group": "<group>",
  "object": "<object>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-506-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-506-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "group": "<group>",
  "object": "<object>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-506-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-506-go-tab" data-language="go">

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
    payloadJSON := `{
  "group": "<group>",
  "object": "<object>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    ref, err := conn.UpdateObject(newWAPIObject("object-reference", nil, payload), objectRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-506-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-506-rust-tab" data-language="rust">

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
  "group": "<group>",
  "object": "<object>"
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
<button id="tabs-507-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-507-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-507-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-507-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-507-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-507-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-507-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-507-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-507-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-507-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-507-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-507-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-507-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-507-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-507-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-507-bash-tab" data-language="bash">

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
<div id="tabs-507-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-507-python-tab" data-language="python">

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
<div id="tabs-507-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-507-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-507-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-507-go-tab" data-language="go">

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
<div id="tabs-507-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-507-rust-tab" data-language="rust">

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
    "_ref": "permission/<object-reference>",
    "group": "<group>"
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
