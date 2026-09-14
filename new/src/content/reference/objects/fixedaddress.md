---
layout: "layouts/object.njk"
title: "fixedaddress : DHCP Fixed Address object."
objectName: "fixedaddress"
objectTitle: "DHCP Fixed Address object"
description: "A fixed address is a specific IP address that a DHCP server always assigns when a lease request comes from a particular MAC address of the client."
sourcePath: "objects/fixedaddress.html"
permalink: "/reference/objects/fixedaddress/index.html"
---

<span id="module-fixedaddress"></span><span id="fixedaddress-dhcp-fixed-address-object"></span>

## Object reference

<p>References to fixedaddress are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of a DHCP Fixed Address object reference has the following
components:</p>
<blockquote><ul>
<li><p>IP address of the fixed address</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: fixedaddress/ZG5zLmJpbmRfY25h:12.0.10.1/external</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/fixedaddress` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/fixedaddress` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

The legacy reference does not list object-level restrictions for this object.

## Required fields for create

- `agent_circuit_id`
- `agent_remote_id`
- `dhcp_client_identifier`
- `ipv4addr`
- `mac`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`agent_circuit_id`](#field-agent-circuit-id) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | No |
| [`agent_remote_id`](#field-agent-remote-id) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | No |
| [`allow_telnet`](#field-allow-telnet) | Bool. | Optional/conditional | Yes | Yes | No |
| [`always_update_dns`](#field-always-update-dns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`bootfile`](#field-bootfile) | String. | Optional/conditional | Yes | Yes | No |
| [`bootserver`](#field-bootserver) | String. | Optional/conditional | Yes | Yes | No |
| [`cli_credentials`](#field-cli-credentials) | A/An <a href="/reference/structs/#struct-discovery-clicredential">CLI credential</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`client_identifier_prepend_zero`](#field-client-identifier-prepend-zero) | Bool. | Optional/conditional | Yes | Yes | No |
| [`cloud_info`](#field-cloud-info) | A/An <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`ddns_domainname`](#field-ddns-domainname) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ddns_hostname`](#field-ddns-hostname) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`deny_bootp`](#field-deny-bootp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`device_description`](#field-device-description) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`device_location`](#field-device-location) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`device_type`](#field-device-type) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`device_vendor`](#field-device-vendor) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`dhcp_client_identifier`](#field-dhcp-client-identifier) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | No |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`disable_discovery`](#field-disable-discovery) | Bool. | Optional/conditional | Yes | Yes | No |
| [`discover_now_status`](#field-discover-now-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETE</p></li> <li><p>FAILED</p></li> <li><p>NONE</p></li> <li><p>PENDING</p></li> <li><p>RUNNING</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`discovered_data`](#field-discovered-data) | A/An <a href="/reference/structs/#struct-discoverydata">Discovered data</a> struct. | Optional/conditional | Yes | No | No |
| [`enable_ddns`](#field-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_immediate_discovery`](#field-enable-immediate-discovery) | Bool. | Optional/conditional | No | Yes | No |
| [`enable_pxe_lease_time`](#field-enable-pxe-lease-time) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`ignore_dhcp_option_list_request`](#field-ignore-dhcp-option-list-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ipv4addr`](#field-ipv4addr) | <p>String.</p> <blockquote><blockquote><p>The field also supports automatic selection of the next available address in the specified network or range. You can specify the network or range in the following ways:</p> <p>Using a network or range WAPI reference:</p> <ul> <li><p>func:nextavailableip:&lt;reference&gt;</p></li> </ul> <p>Using a network lookup (if the view is not specified, the default view will be used):</p> <ul> <li><p>func:nextavailableip:&lt;network&gt;[,&lt;network view&gt;]</p></li> </ul> <p>Using a range lookup (if the view is not specified, the default view will be used):</p> <ul> <li><p>func:nextavailableip:&lt;start_addr-end_addr&gt;[,&lt;network view&gt;]</p></li> </ul> <p>Scheduled and approval operations are not supported when using the automatic IP selection.</p> <p>If you specify a network view for automatic IP selection, you should also add a network_view field in the object to be inserted with the same network view because the network view for automatic IP selection is not used for the actual object insertion.</p> <p>NOTE: Automatic selection is supported only for JSON and XML requests.</p> <p>Examples:</p> <ul> <li><p>func:nextavailableip:network/ZG54dfgsrDFEFfsfsLzA:10.0.0.0/8/default</p></li> <li><p>func:nextavailableip:10.0.0.0/8</p></li> <li><p>func:nextavailableip:10.0.0.0/8,external</p></li> <li><p>func:nextavailableip:10.0.0.3-10.0.0.10</p></li> </ul> </blockquote> <p>This field can also be retrieved from a function call as part of an object insertion. The supported function calls for this field are:</p> <blockquote><ul> <li><p><a href="/reference/objects/network/#network-next-available-ip">the next_available_ip function call in object network</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li> <li><p><a href="/reference/objects/range/#range-next-available-ip">the next_available_ip function call in object range</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li> </ul> </blockquote> <p>To find out if the function can be called when _object_parameters matches multiple objects, see the function documentation.</p> <p>The default parameters are passed to the specified function call and can be overridden by passing different values for the same parameter in _parameters.</p> <p>To execute the function call, a dictionary must be set in this field with the following parameters:</p> <blockquote><table class="docutils align-default"> <colgroup> <col /> <col /> <col /> </colgroup> <thead> <tr class="row-odd"><th class="head"><p>Mandatory</p></th> <th class="head"><p>Name</p></th> <th class="head"><p>Comment</p></th> </tr> </thead> <tbody> <tr class="row-even"><td><p>Y</p></td> <td><p><strong>_object_function</strong></p></td> <td><p>The name of the function.</p></td> </tr> <tr class="row-odd"><td><p>Y</p></td> <td><p><strong>_result_field</strong></p></td> <td><p>The field in which the function returns its result.</p></td> </tr> <tr class="row-even"><td><p>See comment</p></td> <td><p><strong>_object</strong></p></td> <td><p>The WAPI object type on which the function calls. Either _object or _object_ref must be set.</p></td> </tr> <tr class="row-odd"><td><p>See comment</p></td> <td><p><strong>_object_ref</strong></p></td> <td><p>A WAPI object reference on which the function calls. Either _object or _object_ref must be set.</p></td> </tr> <tr class="row-even"><td><p>N</p></td> <td><p><strong>_parameters</strong></p></td> <td><p>The parameters to be passed to the function.</p></td> </tr> <tr class="row-odd"><td><p>See comment</p></td> <td><p><strong>_object_parameters</strong></p></td> <td><p>The parameters used for the object search, mandatory if _object is set.</p></td> </tr> </tbody> </table> </blockquote> <p>As part of the insertion, the object identified by _object and _object_parameters will be fetched, and the function identified by _object_function will be called with the parameters specified in _parameters. The result of this function will be retrieved and the field of this function specified in _result_field will be extracted and used as the value for this field.</p> <p>Note that if the function call returns a list, and the field requires a single value, the first value on the list will be used.</p> <p>The following example uses a value for the ‘next_available_ip’ field in the 9.0.0.0/8 network, excluding IP addresses 9.0.0.1 and 9.0.0.2:</p> <pre class="code-block"><code>{ &#39;_object_function&#39;: &#39;next_available_ip&#39;, &#39;_parameters&#39;: { &#39;exclude&#39;: [&#39;9.0.0.1&#39;, &#39;9.0.0.2&#39;], }, &#39;_result_field&#39;: &#39;ips&#39;, &#39;_object&#39;: &#39;network&#39;, &#39;_object_parameters&#39;: { &#39;network&#39;: &#39;9.0.0.0/8&#39;, &#39;network_view&#39;: &#39;newdefaultnv&#39;, } } </code></pre> <p>Note this function call might not be valid for this particular field, this is just an example.</p> </blockquote> | Required | Yes | Yes | Yes |
| [`is_invalid_mac`](#field-is-invalid-mac) | Bool. | Optional/conditional | Yes | No | No |
| [`logic_filter_rules`](#field-logic-filter-rules) | A/An <a href="/reference/structs/#struct-logicfilterrule">Logic Filter rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`mac`](#field-mac) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`match_client`](#field-match-client) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CIRCUIT_ID</p></li> <li><p>CLIENT_ID</p></li> <li><p>MAC_ADDRESS</p></li> <li><p>REMOTE_ID</p></li> <li><p>RESERVED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | Yes |
| [`ms_ad_user_data`](#field-ms-ad-user-data) | A/An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. | Optional/conditional | Yes | No | No |
| [`ms_options`](#field-ms-options) | A/An <a href="/reference/structs/#struct-msdhcpoption">Microsoft DHCP Options</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ms_server`](#field-ms-server) | A/An <a href="/reference/structs/#struct-msdhcpserver">MS DHCP server</a> struct. | Optional/conditional | Yes | Yes | Yes |
| [`name`](#field-name) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`network`](#field-network) | String. | Optional/conditional | Yes | Yes | Yes |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | Yes | Yes |
| [`nextserver`](#field-nextserver) | String. | Optional/conditional | Yes | Yes | No |
| [`options`](#field-options) | A/An <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`pxe_lease_time`](#field-pxe-lease-time) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`reserved_interface`](#field-reserved-interface) | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`restart_if_needed`](#field-restart-if-needed) | Bool. | Optional/conditional | No | Yes | No |
| [`snmp3_credential`](#field-snmp3-credential) | A/An <a href="/reference/structs/#struct-discovery-snmp3credential">SNMP v3 Credential</a> struct. | Optional/conditional | Yes | Yes | No |
| [`snmp_credential`](#field-snmp-credential) | A/An <a href="/reference/structs/#struct-discovery-snmpcredential">SNMP Credential</a> struct. | Optional/conditional | Yes | Yes | No |
| [`template`](#field-template) | String. | Optional/conditional | No | Yes | No |
| [`use_bootfile`](#field-use-bootfile) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_bootserver`](#field-use-bootserver) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_cli_credentials`](#field-use-cli-credentials) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_domainname`](#field-use-ddns-domainname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_deny_bootp`](#field-use-deny-bootp) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_ddns`](#field-use-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ignore_dhcp_option_list_request`](#field-use-ignore-dhcp-option-list-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_logic_filter_rules`](#field-use-logic-filter-rules) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ms_options`](#field-use-ms-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_nextserver`](#field-use-nextserver) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_options`](#field-use-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_pxe_lease_time`](#field-use-pxe-lease-time) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_snmp3_credential`](#field-use-snmp3-credential) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_snmp_credential`](#field-use-snmp-credential) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-agent-circuit-id">
<span id="agent-circuit-id"></span><span id="fixedaddress-agent-circuit-id"></span><span id="fixedaddress.agent_circuit_id"></span>

<h3 id="field-agent-circuit-id"><code>agent_circuit_id</code></h3>

<p>The agent circuit ID for the fixed address.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when match_client is set to CIRCUIT_ID.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### agent_circuit_id examples

<div class="field-examples" data-field-example="field-agent-circuit-id">

Request body example:

```json
{
  "agent_circuit_id": "<agent_circuit_id>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "agent_circuit_id": "<agent_circuit_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-agent-remote-id">
<span id="agent-remote-id"></span><span id="fixedaddress-agent-remote-id"></span><span id="fixedaddress.agent_remote_id"></span>

<h3 id="field-agent-remote-id"><code>agent_remote_id</code></h3>

<p>The agent remote ID for the fixed address.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when match_client is set to REMOTE_ID.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### agent_remote_id examples

<div class="field-examples" data-field-example="field-agent-remote-id">

Request body example:

```json
{
  "agent_remote_id": "<agent_remote_id>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "agent_remote_id": "<agent_remote_id>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-allow-telnet">
<span id="allow-telnet"></span><span id="fixedaddress-allow-telnet"></span><span id="fixedaddress.allow_telnet"></span>

<h3 id="field-allow-telnet"><code>allow_telnet</code></h3>

<p>This field controls whether the credential is used for both the Telnet
and SSH credentials. If set to False, the credential is used only for
SSH.</p>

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



#### allow_telnet examples

<div class="field-examples" data-field-example="field-allow-telnet">

Request body example:

```json
{
  "allow_telnet": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "allow_telnet": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-always-update-dns">
<span id="always-update-dns"></span><span id="fixedaddress-always-update-dns"></span><span id="fixedaddress.always_update_dns"></span>

<h3 id="field-always-update-dns"><code>always_update_dns</code></h3>

<p>This field controls whether only the DHCP server is allowed to update
DNS, regardless of the DHCP client requests.</p>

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



#### always_update_dns examples

<div class="field-examples" data-field-example="field-always-update-dns">

Request body example:

```json
{
  "always_update_dns": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "always_update_dns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bootfile">
<span id="bootfile"></span><span id="fixedaddress-bootfile"></span><span id="fixedaddress.bootfile"></span>

<h3 id="field-bootfile"><code>bootfile</code></h3>

<p>The bootfile name for the fixed address. You can configure the DHCP
server to support clients that use the boot file name option in their
DHCPREQUEST messages.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>bootfile is associated with the field <a href="/reference/objects/fixedaddress/#fixedaddress-use-bootfile">use_bootfile</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### bootfile examples

<div class="field-examples" data-field-example="field-bootfile">

Request body example:

```json
{
  "bootfile": "<bootfile>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "bootfile": "<bootfile>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-bootserver">
<span id="bootserver"></span><span id="fixedaddress-bootserver"></span><span id="fixedaddress.bootserver"></span>

<h3 id="field-bootserver"><code>bootserver</code></h3>

<p>The bootserver address for the fixed address. You can specify the name
and/or IP address of the boot server that the host needs to boot.</p>
<p>The boot server <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> or name in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> format.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>bootserver is associated with the field <a href="/reference/objects/fixedaddress/#fixedaddress-use-bootserver">use_bootserver</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### bootserver examples

<div class="field-examples" data-field-example="field-bootserver">

Request body example:

```json
{
  "bootserver": "<bootserver>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "bootserver": "<bootserver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cli-credentials">
<span id="cli-credentials"></span><span id="fixedaddress-cli-credentials"></span><span id="fixedaddress.cli_credentials"></span>

<h3 id="field-cli-credentials"><code>cli_credentials</code></h3>

<p>The CLI credentials for the fixed address.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discovery-clicredential">CLI credential</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### cli_credentials examples

<div class="field-examples" data-field-example="field-cli-credentials">

Request body example:

```json
{
  "cli_credentials": ["<cli_credentials>"]
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "cli_credentials": ["<cli_credentials>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-client-identifier-prepend-zero">
<span id="client-identifier-prepend-zero"></span><span id="fixedaddress-client-identifier-prepend-zero"></span><span id="fixedaddress.client_identifier_prepend_zero"></span>

<h3 id="field-client-identifier-prepend-zero"><code>client_identifier_prepend_zero</code></h3>

<p>This field controls whether there is a prepend for the
dhcp-client-identifier of a fixed address.</p>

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



#### client_identifier_prepend_zero examples

<div class="field-examples" data-field-example="field-client-identifier-prepend-zero">

Request body example:

```json
{
  "client_identifier_prepend_zero": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "client_identifier_prepend_zero": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-info">
<span id="cloud-info"></span><span id="fixedaddress-cloud-info"></span><span id="fixedaddress.cloud_info"></span>

<h3 id="field-cloud-info"><code>cloud_info</code></h3>

<p>Structure containing all cloud API related information for this object.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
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
  "_ref": "fixedaddress/<object-reference>",
  "cloud_info": {"value":"<cloud_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="fixedaddress-comment"></span><span id="fixedaddress.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the fixed address; maximum 256 characters.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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



#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?comment=%3Ccomment%3E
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
  "_ref": "fixedaddress/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-domainname">
<span id="ddns-domainname"></span><span id="fixedaddress-ddns-domainname"></span><span id="fixedaddress.ddns_domainname"></span>

<h3 id="field-ddns-domainname"><code>ddns_domainname</code></h3>

<p>The dynamic DNS domain name the appliance uses specifically for DDNS
updates for this fixed address.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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

<p>ddns_domainname is associated with the field <a href="/reference/objects/fixedaddress/#fixedaddress-use-ddns-domainname">use_ddns_domainname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_domainname examples

<div class="field-examples" data-field-example="field-ddns-domainname">

Request body example:

```json
{
  "ddns_domainname": "<ddns_domainname>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "ddns_domainname": "<ddns_domainname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-hostname">
<span id="ddns-hostname"></span><span id="fixedaddress-ddns-hostname"></span><span id="fixedaddress.ddns_hostname"></span>

<h3 id="field-ddns-hostname"><code>ddns_hostname</code></h3>

<p>The DDNS host name for this fixed address.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ddns_hostname examples

<div class="field-examples" data-field-example="field-ddns-hostname">

Request body example:

```json
{
  "ddns_hostname": "<ddns_hostname>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "ddns_hostname": "<ddns_hostname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-deny-bootp">
<span id="deny-bootp"></span><span id="fixedaddress-deny-bootp"></span><span id="fixedaddress.deny_bootp"></span>

<h3 id="field-deny-bootp"><code>deny_bootp</code></h3>

<p>If set to true, BOOTP settings are disabled and BOOTP requests will be
denied.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>deny_bootp is associated with the field <a href="/reference/objects/fixedaddress/#fixedaddress-use-deny-bootp">use_deny_bootp</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### deny_bootp examples

<div class="field-examples" data-field-example="field-deny-bootp">

Request body example:

```json
{
  "deny_bootp": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "deny_bootp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-device-description">
<span id="device-description"></span><span id="fixedaddress-device-description"></span><span id="fixedaddress.device_description"></span>

<h3 id="field-device-description"><code>device_description</code></h3>

<p>The description of the device.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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



#### device_description examples

<div class="field-examples" data-field-example="field-device-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?device_description=%3Cdevice_description%3E
```

Request body example:

```json
{
  "device_description": "<device_description>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "device_description": "<device_description>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-device-location">
<span id="device-location"></span><span id="fixedaddress-device-location"></span><span id="fixedaddress.device_location"></span>

<h3 id="field-device-location"><code>device_location</code></h3>

<p>The location of the device.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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



#### device_location examples

<div class="field-examples" data-field-example="field-device-location">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?device_location=%3Cdevice_location%3E
```

Request body example:

```json
{
  "device_location": "<device_location>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "device_location": "<device_location>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-device-type">
<span id="device-type"></span><span id="fixedaddress-device-type"></span><span id="fixedaddress.device_type"></span>

<h3 id="field-device-type"><code>device_type</code></h3>

<p>The type of the device.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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



#### device_type examples

<div class="field-examples" data-field-example="field-device-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?device_type=%3Cdevice_type%3E
```

Request body example:

```json
{
  "device_type": "<device_type>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "device_type": "<device_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-device-vendor">
<span id="device-vendor"></span><span id="fixedaddress-device-vendor"></span><span id="fixedaddress.device_vendor"></span>

<h3 id="field-device-vendor"><code>device_vendor</code></h3>

<p>The vendor of the device.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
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



#### device_vendor examples

<div class="field-examples" data-field-example="field-device-vendor">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?device_vendor=%3Cdevice_vendor%3E
```

Request body example:

```json
{
  "device_vendor": "<device_vendor>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "device_vendor": "<device_vendor>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dhcp-client-identifier">
<span id="dhcp-client-identifier"></span><span id="fixedaddress-dhcp-client-identifier"></span><span id="fixedaddress.dhcp_client_identifier"></span>

<h3 id="field-dhcp-client-identifier"><code>dhcp_client_identifier</code></h3>

<p>The DHCP client ID for the fixed address.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when match_client is set to CLIENT_ID.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dhcp_client_identifier examples

<div class="field-examples" data-field-example="field-dhcp-client-identifier">

Request body example:

```json
{
  "dhcp_client_identifier": "<dhcp_client_identifier>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "dhcp_client_identifier": "<dhcp_client_identifier>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="fixedaddress-disable"></span><span id="fixedaddress.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether a fixed address is disabled or not. When this is set
to False, the fixed address is enabled.</p>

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



#### disable examples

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
  "_ref": "fixedaddress/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-discovery">
<span id="disable-discovery"></span><span id="fixedaddress-disable-discovery"></span><span id="fixedaddress.disable_discovery"></span>

<h3 id="field-disable-discovery"><code>disable_discovery</code></h3>

<p>Determines if the discovery for this fixed address is disabled or not.
False means that the discovery is enabled.</p>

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



#### disable_discovery examples

<div class="field-examples" data-field-example="field-disable-discovery">

Request body example:

```json
{
  "disable_discovery": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "disable_discovery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discover-now-status">
<span id="discover-now-status"></span><span id="fixedaddress-discover-now-status"></span><span id="fixedaddress.discover_now_status"></span>

<h3 id="field-discover-now-status"><code>discover_now_status</code></h3>

<p>The discovery status of this fixed address.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETE</p></li> <li><p>FAILED</p></li> <li><p>NONE</p></li> <li><p>PENDING</p></li> <li><p>RUNNING</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The discover_now_status cannot be updated.</p>
<p>discover_now_status cannot be written.</p></div>

#### discover_now_status examples

<div class="field-examples" data-field-example="field-discover-now-status">

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "discover_now_status": "<discover_now_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data">
<span id="discovered-data"></span><span id="fixedaddress-discovered-data"></span><span id="fixedaddress.discovered_data"></span>

<h3 id="field-discovered-data"><code>discovered_data</code></h3>

<p>The discovered data for this fixed address.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discoverydata">Discovered data</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The discovered_data cannot be updated.</p>
<p>discovered_data cannot be written.</p></div>

#### discovered_data examples

<div class="field-examples" data-field-example="field-discovered-data">

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "discovered_data": {"value":"<discovered_data>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ddns">
<span id="enable-ddns"></span><span id="fixedaddress-enable-ddns"></span><span id="fixedaddress.enable_ddns"></span>

<h3 id="field-enable-ddns"><code>enable_ddns</code></h3>

<p>The dynamic DNS updates flag of a DHCP Fixed Address object. If set to
True, the DHCP server sends DDNS updates to DNS servers in the same
Grid, and to external DNS servers.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>enable_ddns is associated with the field <a href="/reference/objects/fixedaddress/#fixedaddress-use-enable-ddns">use_enable_ddns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_ddns examples

<div class="field-examples" data-field-example="field-enable-ddns">

Request body example:

```json
{
  "enable_ddns": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-immediate-discovery">
<span id="enable-immediate-discovery"></span><span id="fixedaddress-enable-immediate-discovery"></span><span id="fixedaddress.enable_immediate_discovery"></span>

<h3 id="field-enable-immediate-discovery"><code>enable_immediate_discovery</code></h3>

<p>Determines if the discovery for the fixed address should be immediately
enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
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

<p>enable_immediate_discovery is not readable.</p></div>

#### enable_immediate_discovery examples

<div class="field-examples" data-field-example="field-enable-immediate-discovery">

Request body example:

```json
{
  "enable_immediate_discovery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-pxe-lease-time">
<span id="enable-pxe-lease-time"></span><span id="fixedaddress-enable-pxe-lease-time"></span><span id="fixedaddress.enable_pxe_lease_time"></span>

<h3 id="field-enable-pxe-lease-time"><code>enable_pxe_lease_time</code></h3>

<p>Set this to True if you want the DHCP server to use a different lease
time for PXE clients.</p>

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



#### enable_pxe_lease_time examples

<div class="field-examples" data-field-example="field-enable-pxe-lease-time">

Request body example:

```json
{
  "enable_pxe_lease_time": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "enable_pxe_lease_time": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="fixedaddress-extattrs"></span><span id="fixedaddress.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/fixedaddress?extattrs=%3Cextattrs%3E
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
  "_ref": "fixedaddress/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ignore-dhcp-option-list-request">
<span id="ignore-dhcp-option-list-request"></span><span id="fixedaddress-ignore-dhcp-option-list-request"></span><span id="fixedaddress.ignore_dhcp_option_list_request"></span>

<h3 id="field-ignore-dhcp-option-list-request"><code>ignore_dhcp_option_list_request</code></h3>

<p>If this field is set to False, the appliance returns all DHCP options
the client is eligible to receive, rather than only the list of options
the client has requested.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>ignore_dhcp_option_list_request is associated with the field <a href="/reference/objects/fixedaddress/#fixedaddress-use-ignore-dhcp-option-list-request">use_ignore_dhcp_option_list_request</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ignore_dhcp_option_list_request examples

<div class="field-examples" data-field-example="field-ignore-dhcp-option-list-request">

Request body example:

```json
{
  "ignore_dhcp_option_list_request": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "ignore_dhcp_option_list_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ipv4addr">
<span id="ipv4addr"></span><span id="fixedaddress-ipv4addr"></span><span id="fixedaddress.ipv4addr"></span>

<h3 id="field-ipv4addr"><code>ipv4addr</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> of the fixed address.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <blockquote><blockquote><p>The field also supports automatic selection of the next available address in the specified network or range. You can specify the network or range in the following ways:</p> <p>Using a network or range WAPI reference:</p> <ul> <li><p>func:nextavailableip:&lt;reference&gt;</p></li> </ul> <p>Using a network lookup (if the view is not specified, the default view will be used):</p> <ul> <li><p>func:nextavailableip:&lt;network&gt;[,&lt;network view&gt;]</p></li> </ul> <p>Using a range lookup (if the view is not specified, the default view will be used):</p> <ul> <li><p>func:nextavailableip:&lt;start_addr-end_addr&gt;[,&lt;network view&gt;]</p></li> </ul> <p>Scheduled and approval operations are not supported when using the automatic IP selection.</p> <p>If you specify a network view for automatic IP selection, you should also add a network_view field in the object to be inserted with the same network view because the network view for automatic IP selection is not used for the actual object insertion.</p> <p>NOTE: Automatic selection is supported only for JSON and XML requests.</p> <p>Examples:</p> <ul> <li><p>func:nextavailableip:network/ZG54dfgsrDFEFfsfsLzA:10.0.0.0/8/default</p></li> <li><p>func:nextavailableip:10.0.0.0/8</p></li> <li><p>func:nextavailableip:10.0.0.0/8,external</p></li> <li><p>func:nextavailableip:10.0.0.3-10.0.0.10</p></li> </ul> </blockquote> <p>This field can also be retrieved from a function call as part of an object insertion. The supported function calls for this field are:</p> <blockquote><ul> <li><p><a href="/reference/objects/network/#network-next-available-ip">the next_available_ip function call in object network</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li> <li><p><a href="/reference/objects/range/#range-next-available-ip">the next_available_ip function call in object range</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li> </ul> </blockquote> <p>To find out if the function can be called when _object_parameters matches multiple objects, see the function documentation.</p> <p>The default parameters are passed to the specified function call and can be overridden by passing different values for the same parameter in _parameters.</p> <p>To execute the function call, a dictionary must be set in this field with the following parameters:</p> <blockquote><table class="docutils align-default"> <colgroup> <col /> <col /> <col /> </colgroup> <thead> <tr class="row-odd"><th class="head"><p>Mandatory</p></th> <th class="head"><p>Name</p></th> <th class="head"><p>Comment</p></th> </tr> </thead> <tbody> <tr class="row-even"><td><p>Y</p></td> <td><p><strong>_object_function</strong></p></td> <td><p>The name of the function.</p></td> </tr> <tr class="row-odd"><td><p>Y</p></td> <td><p><strong>_result_field</strong></p></td> <td><p>The field in which the function returns its result.</p></td> </tr> <tr class="row-even"><td><p>See comment</p></td> <td><p><strong>_object</strong></p></td> <td><p>The WAPI object type on which the function calls. Either _object or _object_ref must be set.</p></td> </tr> <tr class="row-odd"><td><p>See comment</p></td> <td><p><strong>_object_ref</strong></p></td> <td><p>A WAPI object reference on which the function calls. Either _object or _object_ref must be set.</p></td> </tr> <tr class="row-even"><td><p>N</p></td> <td><p><strong>_parameters</strong></p></td> <td><p>The parameters to be passed to the function.</p></td> </tr> <tr class="row-odd"><td><p>See comment</p></td> <td><p><strong>_object_parameters</strong></p></td> <td><p>The parameters used for the object search, mandatory if _object is set.</p></td> </tr> </tbody> </table> </blockquote> <p>As part of the insertion, the object identified by _object and _object_parameters will be fetched, and the function identified by _object_function will be called with the parameters specified in _parameters. The result of this function will be retrieved and the field of this function specified in _result_field will be extracted and used as the value for this field.</p> <p>Note that if the function call returns a list, and the field requires a single value, the first value on the list will be used.</p> <p>The following example uses a value for the ‘next_available_ip’ field in the 9.0.0.0/8 network, excluding IP addresses 9.0.0.1 and 9.0.0.2:</p> <pre class="code-block"><code>{ &#39;_object_function&#39;: &#39;next_available_ip&#39;, &#39;_parameters&#39;: { &#39;exclude&#39;: [&#39;9.0.0.1&#39;, &#39;9.0.0.2&#39;], }, &#39;_result_field&#39;: &#39;ips&#39;, &#39;_object&#39;: &#39;network&#39;, &#39;_object_parameters&#39;: { &#39;network&#39;: &#39;9.0.0.0/8&#39;, &#39;network_view&#39;: &#39;newdefaultnv&#39;, } } </code></pre> <p>Note this function call might not be valid for this particular field, this is just an example.</p> </blockquote> |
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

<p>The ipv4addr is part of the base object.</p></div>

#### ipv4addr examples

<div class="field-examples" data-field-example="field-ipv4addr">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?ipv4addr=%3Cipv4addr%3E
```

Request body example:

```json
{
  "ipv4addr": ["<ipv4addr>"]
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "ipv4addr": ["<ipv4addr>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-invalid-mac">
<span id="is-invalid-mac"></span><span id="fixedaddress-is-invalid-mac"></span><span id="fixedaddress.is_invalid_mac"></span>

<h3 id="field-is-invalid-mac"><code>is_invalid_mac</code></h3>

<p>This flag reflects whether the MAC address for this fixed address
is invalid.</p>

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

<p>The is_invalid_mac cannot be updated.</p>
<p>is_invalid_mac cannot be written.</p></div>

#### is_invalid_mac examples

<div class="field-examples" data-field-example="field-is-invalid-mac">

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "is_invalid_mac": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-logic-filter-rules">
<span id="logic-filter-rules"></span><span id="fixedaddress-logic-filter-rules"></span><span id="fixedaddress.logic_filter_rules"></span>

<h3 id="field-logic-filter-rules"><code>logic_filter_rules</code></h3>

<p>This field contains the logic filters to be applied on the this fixed
address.</p>
<p>This list corresponds to the match rules that are written to the dhcpd
configuration file.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-logicfilterrule">Logic Filter rule</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>logic_filter_rules is associated with the field <a href="/reference/objects/fixedaddress/#fixedaddress-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### logic_filter_rules examples

<div class="field-examples" data-field-example="field-logic-filter-rules">

Request body example:

```json
{
  "logic_filter_rules": ["<logic_filter_rules>"]
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "logic_filter_rules": ["<logic_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mac">
<span id="mac"></span><span id="fixedaddress-mac"></span><span id="fixedaddress.mac"></span>

<h3 id="field-mac"><code>mac</code></h3>

<p>The MAC address value for this fixed address.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required only when match_client is set to its default value - MAC_ADDRESS.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### mac examples

<div class="field-examples" data-field-example="field-mac">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?mac=%3Cmac%3E
```

Request body example:

```json
{
  "mac": "<mac>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "mac": "<mac>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-match-client">
<span id="match-client"></span><span id="fixedaddress-match-client"></span><span id="fixedaddress.match_client"></span>

<h3 id="field-match-client"><code>match_client</code></h3>

<p>The match_client value for this fixed address.
Valid values are:</p>
<p>“MAC_ADDRESS”: The fixed IP address is leased to the matching MAC
address.</p>
<p>“CLIENT_ID”: The fixed IP address is leased to the matching DHCP client
identifier.</p>
<p>“RESERVED”: The fixed IP address is reserved for later use with a MAC
address that only has zeros.</p>
<p>“CIRCUIT_ID”: The fixed IP address is leased to the DHCP client with
a matching circuit ID. Note that the “agent_circuit_id” field must be
set in this case.</p>
<p>“REMOTE_ID”: The fixed IP address is leased to the DHCP client with
a matching remote ID. Note that the “agent_remote_id” field must be set
in this case.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CIRCUIT_ID</p></li> <li><p>CLIENT_ID</p></li> <li><p>MAC_ADDRESS</p></li> <li><p>REMOTE_ID</p></li> <li><p>RESERVED</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | MAC_ADDRESS |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>MAC_ADDRESS</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### match_client examples

<div class="field-examples" data-field-example="field-match-client">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?match_client=%3Cmatch_client%3E
```

Request body example:

```json
{
  "match_client": "<match_client>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "match_client": "<match_client>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ad-user-data">
<span id="ms-ad-user-data"></span><span id="fixedaddress-ms-ad-user-data"></span><span id="fixedaddress.ms_ad_user_data"></span>

<h3 id="field-ms-ad-user-data"><code>ms_ad_user_data</code></h3>

<p>The Microsoft Active Directory user related information.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The ms_ad_user_data cannot be updated.</p>
<p>ms_ad_user_data cannot be written.</p></div>

#### ms_ad_user_data examples

<div class="field-examples" data-field-example="field-ms-ad-user-data">

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "ms_ad_user_data": {"value":"<ms_ad_user_data>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-options">
<span id="ms-options"></span><span id="fixedaddress-ms-options"></span><span id="fixedaddress.ms_options"></span>

<h3 id="field-ms-options"><code>ms_options</code></h3>

<p>This field contains the Microsoft DHCP options for this fixed address.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-msdhcpoption">Microsoft DHCP Options</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ms_options is associated with the field <a href="/reference/objects/fixedaddress/#fixedaddress-use-ms-options">use_ms_options</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ms_options examples

<div class="field-examples" data-field-example="field-ms-options">

Request body example:

```json
{
  "ms_options": ["<ms_options>"]
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "ms_options": ["<ms_options>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-server">
<span id="ms-server"></span><span id="fixedaddress-ms-server"></span><span id="fixedaddress.ms_server"></span>

<h3 id="field-ms-server"><code>ms_server</code></h3>

<p>The Microsoft server associated with this fixed address.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-msdhcpserver">MS DHCP server</a> struct. |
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



#### ms_server examples

<div class="field-examples" data-field-example="field-ms-server">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?ms_server=%3Cms_server%3E
```

Request body example:

```json
{
  "ms_server": {"value":"<ms_server>"}
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "ms_server": {"value":"<ms_server>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="fixedaddress-name"></span><span id="fixedaddress.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>This field contains the name of this fixed address.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### name examples

<div class="field-examples" data-field-example="field-name">

Request body example:

```json
{
  "name": "<name>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network">
<span id="network"></span><span id="fixedaddress-network"></span><span id="fixedaddress.network"></span>

<h3 id="field-network"><code>network</code></h3>

<p>The network to which this fixed address belongs, in
<a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a>/<a href="/reference/glossary/#glossary-cidr">CIDR</a> format.</p>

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
</ul></div>



#### network examples

<div class="field-examples" data-field-example="field-network">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?network=%3Cnetwork%3E
```

Request body example:

```json
{
  "network": "192.0.2.0/24"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "network": "192.0.2.0/24"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="fixedaddress-network-view"></span><span id="fixedaddress.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view in which this fixed address resides.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | The default network view |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default network view</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The network_view is part of the base object.</p></div>

#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?network_view=%3Cnetwork_view%3E
```

Request body example:

```json
{
  "network_view": "<network_view>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nextserver">
<span id="nextserver"></span><span id="fixedaddress-nextserver"></span><span id="fixedaddress.nextserver"></span>

<h3 id="field-nextserver"><code>nextserver</code></h3>

<p>The name in <a href="/reference/glossary/#glossary-fqdn">FQDN</a> and/or <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> format of the next
server that the host needs to boot.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>nextserver is associated with the field <a href="/reference/objects/fixedaddress/#fixedaddress-use-nextserver">use_nextserver</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nextserver examples

<div class="field-examples" data-field-example="field-nextserver">

Request body example:

```json
{
  "nextserver": "<nextserver>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "nextserver": "<nextserver>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-options">
<span id="options"></span><span id="fixedaddress-options"></span><span id="fixedaddress.options"></span>

<h3 id="field-options"><code>options</code></h3>

<p>An array of <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> structs
that lists the DHCP options associated with the object.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>[ { &#39;name&#39;: &#39;dhcp-lease-time&#39;,
&#39;num&#39;: 51,
&#39;use_option&#39;: False,
&#39;value&#39;: &#39;43200&#39;,
&#39;vendor_class&#39;: &#39;DHCP&#39;}]
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>options is associated with the field <a href="/reference/objects/fixedaddress/#fixedaddress-use-options">use_options</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### options examples

<div class="field-examples" data-field-example="field-options">

Request body example:

```json
{
  "options": ["<options>"]
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "options": ["<options>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-pxe-lease-time">
<span id="pxe-lease-time"></span><span id="fixedaddress-pxe-lease-time"></span><span id="fixedaddress.pxe_lease_time"></span>

<h3 id="field-pxe-lease-time"><code>pxe_lease_time</code></h3>

<p>The PXE lease time value for a DHCP Fixed Address object. Some hosts use
PXE (Preboot Execution Environment) to boot remotely from a server. To
better manage your IP resources, set a different lease time for PXE
boot requests. You can configure the DHCP server to allocate an IP
address with a shorter lease time to hosts that send PXE boot requests,
so IP addresses are not leased longer than necessary.</p>
<p>A <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> that represents the duration, in seconds, for which
the update is cached. Zero indicates that the update is not cached.</p>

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

<p>pxe_lease_time is associated with the field <a href="/reference/objects/fixedaddress/#fixedaddress-use-pxe-lease-time">use_pxe_lease_time</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### pxe_lease_time examples

<div class="field-examples" data-field-example="field-pxe-lease-time">

Request body example:

```json
{
  "pxe_lease_time": 10
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "pxe_lease_time": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-reserved-interface">
<span id="reserved-interface"></span><span id="fixedaddress-reserved-interface"></span><span id="fixedaddress.reserved_interface"></span>

<h3 id="field-reserved-interface"><code>reserved_interface</code></h3>

<p>The ref to the reserved interface to which the device belongs.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### reserved_interface examples

<div class="field-examples" data-field-example="field-reserved-interface">

Request body example:

```json
{
  "reserved_interface": "<reserved_interface>"
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "reserved_interface": "<reserved_interface>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-restart-if-needed">
<span id="restart-if-needed"></span><span id="fixedaddress-restart-if-needed"></span><span id="fixedaddress.restart_if_needed"></span>

<h3 id="field-restart-if-needed"><code>restart_if_needed</code></h3>

<p>Restarts the member service. The restart_if_needed flag can
trigger a restart on DHCP services only when it is enabled on CP member.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>restart_if_needed is not readable.</p></div>

#### restart_if_needed examples

<div class="field-examples" data-field-example="field-restart-if-needed">

Request body example:

```json
{
  "restart_if_needed": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-snmp3-credential">
<span id="snmp3-credential"></span><span id="fixedaddress-snmp3-credential"></span><span id="fixedaddress.snmp3_credential"></span>

<h3 id="field-snmp3-credential"><code>snmp3_credential</code></h3>

<p>The SNMPv3 credential for this fixed address.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discovery-snmp3credential">SNMP v3 Credential</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### snmp3_credential examples

<div class="field-examples" data-field-example="field-snmp3-credential">

Request body example:

```json
{
  "snmp3_credential": {"value":"<snmp3_credential>"}
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "snmp3_credential": {"value":"<snmp3_credential>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-snmp-credential">
<span id="snmp-credential"></span><span id="fixedaddress-snmp-credential"></span><span id="fixedaddress.snmp_credential"></span>

<h3 id="field-snmp-credential"><code>snmp_credential</code></h3>

<p>The SNMPv1 or SNMPv2 credential for this fixed address.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discovery-snmpcredential">SNMP Credential</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### snmp_credential examples

<div class="field-examples" data-field-example="field-snmp-credential">

Request body example:

```json
{
  "snmp_credential": {"value":"<snmp_credential>"}
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "snmp_credential": {"value":"<snmp_credential>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-template">
<span id="template"></span><span id="fixedaddress-template"></span><span id="fixedaddress.template"></span>

<h3 id="field-template"><code>template</code></h3>

<p>If set on creation, the fixed address will be created according to the
values specified in the named template.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | No |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The template cannot be updated.</p>
<p>template is not readable.</p></div>

#### template examples

<div class="field-examples" data-field-example="field-template">

Request body example:

```json
{
  "template": "<template>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-bootfile">
<span id="use-bootfile"></span><span id="fixedaddress-use-bootfile"></span><span id="fixedaddress.use_bootfile"></span>

<h3 id="field-use-bootfile"><code>use_bootfile</code></h3>

<p>Use flag for: bootfile</p>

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



#### use_bootfile examples

<div class="field-examples" data-field-example="field-use-bootfile">

Request body example:

```json
{
  "use_bootfile": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_bootfile": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-bootserver">
<span id="use-bootserver"></span><span id="fixedaddress-use-bootserver"></span><span id="fixedaddress.use_bootserver"></span>

<h3 id="field-use-bootserver"><code>use_bootserver</code></h3>

<p>Use flag for: bootserver</p>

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



#### use_bootserver examples

<div class="field-examples" data-field-example="field-use-bootserver">

Request body example:

```json
{
  "use_bootserver": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_bootserver": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-cli-credentials">
<span id="use-cli-credentials"></span><span id="fixedaddress-use-cli-credentials"></span><span id="fixedaddress.use_cli_credentials"></span>

<h3 id="field-use-cli-credentials"><code>use_cli_credentials</code></h3>

<p>If set to true, the CLI credential will override member-level
settings.</p>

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



#### use_cli_credentials examples

<div class="field-examples" data-field-example="field-use-cli-credentials">

Request body example:

```json
{
  "use_cli_credentials": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_cli_credentials": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-domainname">
<span id="use-ddns-domainname"></span><span id="fixedaddress-use-ddns-domainname"></span><span id="fixedaddress.use_ddns_domainname"></span>

<h3 id="field-use-ddns-domainname"><code>use_ddns_domainname</code></h3>

<p>Use flag for: ddns_domainname</p>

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



#### use_ddns_domainname examples

<div class="field-examples" data-field-example="field-use-ddns-domainname">

Request body example:

```json
{
  "use_ddns_domainname": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_ddns_domainname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-deny-bootp">
<span id="use-deny-bootp"></span><span id="fixedaddress-use-deny-bootp"></span><span id="fixedaddress.use_deny_bootp"></span>

<h3 id="field-use-deny-bootp"><code>use_deny_bootp</code></h3>

<p>Use flag for: deny_bootp</p>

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



#### use_deny_bootp examples

<div class="field-examples" data-field-example="field-use-deny-bootp">

Request body example:

```json
{
  "use_deny_bootp": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_deny_bootp": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-ddns">
<span id="use-enable-ddns"></span><span id="fixedaddress-use-enable-ddns"></span><span id="fixedaddress.use_enable_ddns"></span>

<h3 id="field-use-enable-ddns"><code>use_enable_ddns</code></h3>

<p>Use flag for: enable_ddns</p>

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



#### use_enable_ddns examples

<div class="field-examples" data-field-example="field-use-enable-ddns">

Request body example:

```json
{
  "use_enable_ddns": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ignore-dhcp-option-list-request">
<span id="use-ignore-dhcp-option-list-request"></span><span id="fixedaddress-use-ignore-dhcp-option-list-request"></span><span id="fixedaddress.use_ignore_dhcp_option_list_request"></span>

<h3 id="field-use-ignore-dhcp-option-list-request"><code>use_ignore_dhcp_option_list_request</code></h3>

<p>Use flag for: ignore_dhcp_option_list_request</p>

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



#### use_ignore_dhcp_option_list_request examples

<div class="field-examples" data-field-example="field-use-ignore-dhcp-option-list-request">

Request body example:

```json
{
  "use_ignore_dhcp_option_list_request": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_ignore_dhcp_option_list_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-logic-filter-rules">
<span id="use-logic-filter-rules"></span><span id="fixedaddress-use-logic-filter-rules"></span><span id="fixedaddress.use_logic_filter_rules"></span>

<h3 id="field-use-logic-filter-rules"><code>use_logic_filter_rules</code></h3>

<p>Use flag for: logic_filter_rules</p>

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



#### use_logic_filter_rules examples

<div class="field-examples" data-field-example="field-use-logic-filter-rules">

Request body example:

```json
{
  "use_logic_filter_rules": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_logic_filter_rules": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ms-options">
<span id="use-ms-options"></span><span id="fixedaddress-use-ms-options"></span><span id="fixedaddress.use_ms_options"></span>

<h3 id="field-use-ms-options"><code>use_ms_options</code></h3>

<p>Use flag for: ms_options</p>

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



#### use_ms_options examples

<div class="field-examples" data-field-example="field-use-ms-options">

Request body example:

```json
{
  "use_ms_options": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_ms_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-nextserver">
<span id="use-nextserver"></span><span id="fixedaddress-use-nextserver"></span><span id="fixedaddress.use_nextserver"></span>

<h3 id="field-use-nextserver"><code>use_nextserver</code></h3>

<p>Use flag for: nextserver</p>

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



#### use_nextserver examples

<div class="field-examples" data-field-example="field-use-nextserver">

Request body example:

```json
{
  "use_nextserver": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_nextserver": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-options">
<span id="use-options"></span><span id="fixedaddress-use-options"></span><span id="fixedaddress.use_options"></span>

<h3 id="field-use-options"><code>use_options</code></h3>

<p>Use flag for: options</p>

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



#### use_options examples

<div class="field-examples" data-field-example="field-use-options">

Request body example:

```json
{
  "use_options": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-pxe-lease-time">
<span id="use-pxe-lease-time"></span><span id="fixedaddress-use-pxe-lease-time"></span><span id="fixedaddress.use_pxe_lease_time"></span>

<h3 id="field-use-pxe-lease-time"><code>use_pxe_lease_time</code></h3>

<p>Use flag for: pxe_lease_time</p>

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



#### use_pxe_lease_time examples

<div class="field-examples" data-field-example="field-use-pxe-lease-time">

Request body example:

```json
{
  "use_pxe_lease_time": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_pxe_lease_time": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-snmp3-credential">
<span id="use-snmp3-credential"></span><span id="fixedaddress-use-snmp3-credential"></span><span id="fixedaddress.use_snmp3_credential"></span>

<h3 id="field-use-snmp3-credential"><code>use_snmp3_credential</code></h3>

<p>Determines if the SNMPv3 credential should be used for the fixed
address.</p>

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



#### use_snmp3_credential examples

<div class="field-examples" data-field-example="field-use-snmp3-credential">

Request body example:

```json
{
  "use_snmp3_credential": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_snmp3_credential": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-snmp-credential">
<span id="use-snmp-credential"></span><span id="fixedaddress-use-snmp-credential"></span><span id="fixedaddress.use_snmp_credential"></span>

<h3 id="field-use-snmp-credential"><code>use_snmp_credential</code></h3>

<p>If set to true, the SNMP credential will override member-level
settings.</p>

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



#### use_snmp_credential examples

<div class="field-examples" data-field-example="field-use-snmp-credential">

Request body example:

```json
{
  "use_snmp_credential": true
}
```

Response field example:

```json
{
  "_ref": "fixedaddress/<object-reference>",
  "use_snmp_credential": true
}
```

</div>

</section>

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`discovered_data.ap_ip_address`](#field-discovered-data-ap-ip-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.ap_name`](#field-discovered-data-ap-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.ap_ssid`](#field-discovered-data-ap-ssid) | String. | Search-only | No | No | Yes |
| [`discovered_data.bgp_as`](#field-discovered-data-bgp-as) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.bridge_domain`](#field-discovered-data-bridge-domain) | String. | Search-only | No | No | Yes |
| [`discovered_data.cisco_ise_endpoint_profile`](#field-discovered-data-cisco-ise-endpoint-profile) | String. | Search-only | No | No | Yes |
| [`discovered_data.cisco_ise_security_group`](#field-discovered-data-cisco-ise-security-group) | String. | Search-only | No | No | Yes |
| [`discovered_data.cisco_ise_session_state`](#field-discovered-data-cisco-ise-session-state) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AUTHENTICATED</p></li> <li><p>AUTHENTICATING</p></li> <li><p>DISCONNECTED</p></li> <li><p>POSTURED</p></li> <li><p>STARTED</p></li> </ul> </dd> </dl> | Search-only | No | No | Yes |
| [`discovered_data.cisco_ise_ssid`](#field-discovered-data-cisco-ise-ssid) | String. | Search-only | No | No | Yes |
| [`discovered_data.cmp_type`](#field-discovered-data-cmp-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_contact`](#field-discovered-data-device-contact) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_location`](#field-discovered-data-device-location) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_model`](#field-discovered-data-device-model) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_port_name`](#field-discovered-data-device-port-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_port_type`](#field-discovered-data-device-port-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_type`](#field-discovered-data-device-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.device_vendor`](#field-discovered-data-device-vendor) | String. | Search-only | No | No | Yes |
| [`discovered_data.discovered_name`](#field-discovered-data-discovered-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.discoverer`](#field-discovered-data-discoverer) | String. | Search-only | No | No | Yes |
| [`discovered_data.endpoint_groups`](#field-discovered-data-endpoint-groups) | String. | Search-only | No | No | Yes |
| [`discovered_data.first_discovered`](#field-discovered-data-first-discovered) | Timestamp. | Search-only | No | No | Yes |
| [`discovered_data.iprg_no`](#field-discovered-data-iprg-no) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.iprg_state`](#field-discovered-data-iprg-state) | String. | Search-only | No | No | Yes |
| [`discovered_data.iprg_type`](#field-discovered-data-iprg-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.last_discovered`](#field-discovered-data-last-discovered) | Timestamp. | Search-only | No | No | Yes |
| [`discovered_data.mac_address`](#field-discovered-data-mac-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.mgmt_ip_address`](#field-discovered-data-mgmt-ip-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.netbios_name`](#field-discovered-data-netbios-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_contact`](#field-discovered-data-network-component-contact) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_description`](#field-discovered-data-network-component-description) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_ip`](#field-discovered-data-network-component-ip) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_location`](#field-discovered-data-network-component-location) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_model`](#field-discovered-data-network-component-model) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_name`](#field-discovered-data-network-component-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_port_description`](#field-discovered-data-network-component-port-description) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_port_name`](#field-discovered-data-network-component-port-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_port_number`](#field-discovered-data-network-component-port-number) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.network_component_type`](#field-discovered-data-network-component-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.network_component_vendor`](#field-discovered-data-network-component-vendor) | String. | Search-only | No | No | Yes |
| [`discovered_data.open_ports`](#field-discovered-data-open-ports) | String. | Search-only | No | No | Yes |
| [`discovered_data.os`](#field-discovered-data-os) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_duplex`](#field-discovered-data-port-duplex) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_link_status`](#field-discovered-data-port-link-status) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_speed`](#field-discovered-data-port-speed) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_status`](#field-discovered-data-port-status) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_type`](#field-discovered-data-port-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_vlan_description`](#field-discovered-data-port-vlan-description) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_vlan_name`](#field-discovered-data-port-vlan-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.port_vlan_number`](#field-discovered-data-port-vlan-number) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.task_name`](#field-discovered-data-task-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.tenant`](#field-discovered-data-tenant) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_adapter`](#field-discovered-data-v-adapter) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_cluster`](#field-discovered-data-v-cluster) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_datacenter`](#field-discovered-data-v-datacenter) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_entity_name`](#field-discovered-data-v-entity-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_entity_type`](#field-discovered-data-v-entity-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_host`](#field-discovered-data-v-host) | String. | Search-only | No | No | Yes |
| [`discovered_data.v_switch`](#field-discovered-data-v-switch) | String. | Search-only | No | No | Yes |
| [`discovered_data.vlan_port_group`](#field-discovered-data-vlan-port-group) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmhost_ip_address`](#field-discovered-data-vmhost-ip-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmhost_mac_address`](#field-discovered-data-vmhost-mac-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmhost_name`](#field-discovered-data-vmhost-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmhost_nic_names`](#field-discovered-data-vmhost-nic-names) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmhost_subnet_cidr`](#field-discovered-data-vmhost-subnet-cidr) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.vmi_id`](#field-discovered-data-vmi-id) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmi_ip_type`](#field-discovered-data-vmi-ip-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmi_is_public_address`](#field-discovered-data-vmi-is-public-address) | Bool. | Search-only | No | No | Yes |
| [`discovered_data.vmi_name`](#field-discovered-data-vmi-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmi_private_address`](#field-discovered-data-vmi-private-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.vmi_tenant_id`](#field-discovered-data-vmi-tenant-id) | String. | Search-only | No | No | Yes |
| [`discovered_data.vport_conf_mode`](#field-discovered-data-vport-conf-mode) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Full-duplex</p></li> <li><p>Half-duplex</p></li> <li><p>Unknown</p></li> </ul> </dd> </dl> | Search-only | No | No | Yes |
| [`discovered_data.vport_conf_speed`](#field-discovered-data-vport-conf-speed) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.vport_link_status`](#field-discovered-data-vport-link-status) | String. | Search-only | No | No | Yes |
| [`discovered_data.vport_mac_address`](#field-discovered-data-vport-mac-address) | String. | Search-only | No | No | Yes |
| [`discovered_data.vport_mode`](#field-discovered-data-vport-mode) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Full-duplex</p></li> <li><p>Half-duplex</p></li> <li><p>Unknown</p></li> </ul> </dd> </dl> | Search-only | No | No | Yes |
| [`discovered_data.vport_name`](#field-discovered-data-vport-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.vport_speed`](#field-discovered-data-vport-speed) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.vrf_description`](#field-discovered-data-vrf-description) | String. | Search-only | No | No | Yes |
| [`discovered_data.vrf_name`](#field-discovered-data-vrf-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.vrf_rd`](#field-discovered-data-vrf-rd) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_available_ports_count`](#field-discovered-data-vswitch-available-ports-count) | Unsigned integer. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_id`](#field-discovered-data-vswitch-id) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_ipv6_enabled`](#field-discovered-data-vswitch-ipv6-enabled) | Bool. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_name`](#field-discovered-data-vswitch-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_segment_id`](#field-discovered-data-vswitch-segment-id) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_segment_name`](#field-discovered-data-vswitch-segment-name) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_segment_port_group`](#field-discovered-data-vswitch-segment-port-group) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_segment_type`](#field-discovered-data-vswitch-segment-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_tep_dhcp_server`](#field-discovered-data-vswitch-tep-dhcp-server) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_tep_ip`](#field-discovered-data-vswitch-tep-ip) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_tep_multicast`](#field-discovered-data-vswitch-tep-multicast) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_tep_port_group`](#field-discovered-data-vswitch-tep-port-group) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_tep_type`](#field-discovered-data-vswitch-tep-type) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_tep_vlan`](#field-discovered-data-vswitch-tep-vlan) | String. | Search-only | No | No | Yes |
| [`discovered_data.vswitch_type`](#field-discovered-data-vswitch-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Distributed</p></li> <li><p>Standard</p></li> <li><p>Unknown</p></li> </ul> </dd> </dl> | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-discovered-data-ap-ip-address">
<span id="discovered-data-ap-ip-address"></span><span id="fixedaddress-discovered-data-ap-ip-address"></span><span id="fixedaddress.discovered_data.ap_ip_address"></span>

<h3 id="field-discovered-data-ap-ip-address"><code>discovered_data.ap_ip_address</code></h3>

<p>Discovered IP address of Wireless Access Point.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.ap_ip_address is a search-only field.</p></div>

#### discovered_data.ap_ip_address examples

<div class="field-examples" data-field-example="field-discovered-data-ap-ip-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.ap_ip_address=%3Cdiscovered_data.ap_ip_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-ap-name">
<span id="discovered-data-ap-name"></span><span id="fixedaddress-discovered-data-ap-name"></span><span id="fixedaddress.discovered_data.ap_name"></span>

<h3 id="field-discovered-data-ap-name"><code>discovered_data.ap_name</code></h3>

<p>Discovered name of Wireless Access Point.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.ap_name is a search-only field.</p></div>

#### discovered_data.ap_name examples

<div class="field-examples" data-field-example="field-discovered-data-ap-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.ap_name=%3Cdiscovered_data.ap_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-ap-ssid">
<span id="discovered-data-ap-ssid"></span><span id="fixedaddress-discovered-data-ap-ssid"></span><span id="fixedaddress.discovered_data.ap_ssid"></span>

<h3 id="field-discovered-data-ap-ssid"><code>discovered_data.ap_ssid</code></h3>

<p>Service set identifier (SSID) associated with Wireless Access Point.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.ap_ssid is a search-only field.</p></div>

#### discovered_data.ap_ssid examples

<div class="field-examples" data-field-example="field-discovered-data-ap-ssid">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.ap_ssid=%3Cdiscovered_data.ap_ssid%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-bgp-as">
<span id="discovered-data-bgp-as"></span><span id="fixedaddress-discovered-data-bgp-as"></span><span id="fixedaddress.discovered_data.bgp_as"></span>

<h3 id="field-discovered-data-bgp-as"><code>discovered_data.bgp_as</code></h3>

<p>The BGP autonomous system number.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.bgp_as is a search-only field.</p></div>

#### discovered_data.bgp_as examples

<div class="field-examples" data-field-example="field-discovered-data-bgp-as">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.bgp_as=%3Cdiscovered_data.bgp_as%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-bridge-domain">
<span id="discovered-data-bridge-domain"></span><span id="fixedaddress-discovered-data-bridge-domain"></span><span id="fixedaddress.discovered_data.bridge_domain"></span>

<h3 id="field-discovered-data-bridge-domain"><code>discovered_data.bridge_domain</code></h3>

<p>Discovered bridge domain.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.bridge_domain is a search-only field.</p></div>

#### discovered_data.bridge_domain examples

<div class="field-examples" data-field-example="field-discovered-data-bridge-domain">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.bridge_domain=%3Cdiscovered_data.bridge_domain%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-cisco-ise-endpoint-profile">
<span id="discovered-data-cisco-ise-endpoint-profile"></span><span id="fixedaddress-discovered-data-cisco-ise-endpoint-profile"></span><span id="fixedaddress.discovered_data.cisco_ise_endpoint_profile"></span>

<h3 id="field-discovered-data-cisco-ise-endpoint-profile"><code>discovered_data.cisco_ise_endpoint_profile</code></h3>

<p>The Cisco ISE Endpoint Profile.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.cisco_ise_endpoint_profile is a search-only field.</p></div>

#### discovered_data.cisco_ise_endpoint_profile examples

<div class="field-examples" data-field-example="field-discovered-data-cisco-ise-endpoint-profile">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.cisco_ise_endpoint_profile=%3Cdiscovered_data.cisco_ise_endpoint_profile%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-cisco-ise-security-group">
<span id="discovered-data-cisco-ise-security-group"></span><span id="fixedaddress-discovered-data-cisco-ise-security-group"></span><span id="fixedaddress.discovered_data.cisco_ise_security_group"></span>

<h3 id="field-discovered-data-cisco-ise-security-group"><code>discovered_data.cisco_ise_security_group</code></h3>

<p>The Cisco ISE security group name.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.cisco_ise_security_group is a search-only field.</p></div>

#### discovered_data.cisco_ise_security_group examples

<div class="field-examples" data-field-example="field-discovered-data-cisco-ise-security-group">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.cisco_ise_security_group=%3Cdiscovered_data.cisco_ise_security_group%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-cisco-ise-session-state">
<span id="discovered-data-cisco-ise-session-state"></span><span id="fixedaddress-discovered-data-cisco-ise-session-state"></span><span id="fixedaddress.discovered_data.cisco_ise_session_state"></span>

<h3 id="field-discovered-data-cisco-ise-session-state"><code>discovered_data.cisco_ise_session_state</code></h3>

<p>The Cisco ISE session state.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>AUTHENTICATED</p></li> <li><p>AUTHENTICATING</p></li> <li><p>DISCONNECTED</p></li> <li><p>POSTURED</p></li> <li><p>STARTED</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.cisco_ise_session_state is a search-only field.</p></div>

#### discovered_data.cisco_ise_session_state examples

<div class="field-examples" data-field-example="field-discovered-data-cisco-ise-session-state">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.cisco_ise_session_state=%3Cdiscovered_data.cisco_ise_session_state%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-cisco-ise-ssid">
<span id="discovered-data-cisco-ise-ssid"></span><span id="fixedaddress-discovered-data-cisco-ise-ssid"></span><span id="fixedaddress.discovered_data.cisco_ise_ssid"></span>

<h3 id="field-discovered-data-cisco-ise-ssid"><code>discovered_data.cisco_ise_ssid</code></h3>

<p>The Cisco ISE SSID.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.cisco_ise_ssid is a search-only field.</p></div>

#### discovered_data.cisco_ise_ssid examples

<div class="field-examples" data-field-example="field-discovered-data-cisco-ise-ssid">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.cisco_ise_ssid=%3Cdiscovered_data.cisco_ise_ssid%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-cmp-type">
<span id="discovered-data-cmp-type"></span><span id="fixedaddress-discovered-data-cmp-type"></span><span id="fixedaddress.discovered_data.cmp_type"></span>

<h3 id="field-discovered-data-cmp-type"><code>discovered_data.cmp_type</code></h3>

<dl>
<dt>If the IP is coming from a Cloud environment, the Cloud Management</dt><dd><p>Platform type.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.cmp_type is a search-only field.</p></div>

#### discovered_data.cmp_type examples

<div class="field-examples" data-field-example="field-discovered-data-cmp-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.cmp_type=%3Cdiscovered_data.cmp_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-contact">
<span id="discovered-data-device-contact"></span><span id="fixedaddress-discovered-data-device-contact"></span><span id="fixedaddress.discovered_data.device_contact"></span>

<h3 id="field-discovered-data-device-contact"><code>discovered_data.device_contact</code></h3>

<p>Contact information from device on which the IP address was discovered.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.device_contact is a search-only field.</p></div>

#### discovered_data.device_contact examples

<div class="field-examples" data-field-example="field-discovered-data-device-contact">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.device_contact=%3Cdiscovered_data.device_contact%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-location">
<span id="discovered-data-device-location"></span><span id="fixedaddress-discovered-data-device-location"></span><span id="fixedaddress.discovered_data.device_location"></span>

<h3 id="field-discovered-data-device-location"><code>discovered_data.device_location</code></h3>

<p>Location of device on which the IP address was discovered.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.device_location is a search-only field.</p></div>

#### discovered_data.device_location examples

<div class="field-examples" data-field-example="field-discovered-data-device-location">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.device_location=%3Cdiscovered_data.device_location%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-model">
<span id="discovered-data-device-model"></span><span id="fixedaddress-discovered-data-device-model"></span><span id="fixedaddress.discovered_data.device_model"></span>

<h3 id="field-discovered-data-device-model"><code>discovered_data.device_model</code></h3>

<p>The model name of the end device in the vendor terminology.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.device_model is a search-only field.</p></div>

#### discovered_data.device_model examples

<div class="field-examples" data-field-example="field-discovered-data-device-model">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.device_model=%3Cdiscovered_data.device_model%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-port-name">
<span id="discovered-data-device-port-name"></span><span id="fixedaddress-discovered-data-device-port-name"></span><span id="fixedaddress.discovered_data.device_port_name"></span>

<h3 id="field-discovered-data-device-port-name"><code>discovered_data.device_port_name</code></h3>

<p>The system name of the interface associated with the discovered IP
address.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.device_port_name is a search-only field.</p></div>

#### discovered_data.device_port_name examples

<div class="field-examples" data-field-example="field-discovered-data-device-port-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.device_port_name=%3Cdiscovered_data.device_port_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-port-type">
<span id="discovered-data-device-port-type"></span><span id="fixedaddress-discovered-data-device-port-type"></span><span id="fixedaddress.discovered_data.device_port_type"></span>

<h3 id="field-discovered-data-device-port-type"><code>discovered_data.device_port_type</code></h3>

<p>The hardware type of the interface associated with the discovered IP
address.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.device_port_type is a search-only field.</p></div>

#### discovered_data.device_port_type examples

<div class="field-examples" data-field-example="field-discovered-data-device-port-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.device_port_type=%3Cdiscovered_data.device_port_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-type">
<span id="discovered-data-device-type"></span><span id="fixedaddress-discovered-data-device-type"></span><span id="fixedaddress.discovered_data.device_type"></span>

<h3 id="field-discovered-data-device-type"><code>discovered_data.device_type</code></h3>

<p>The type of end host in vendor terminology.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.device_type is a search-only field.</p></div>

#### discovered_data.device_type examples

<div class="field-examples" data-field-example="field-discovered-data-device-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.device_type=%3Cdiscovered_data.device_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-device-vendor">
<span id="discovered-data-device-vendor"></span><span id="fixedaddress-discovered-data-device-vendor"></span><span id="fixedaddress.discovered_data.device_vendor"></span>

<h3 id="field-discovered-data-device-vendor"><code>discovered_data.device_vendor</code></h3>

<p>The vendor name of the end host.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.device_vendor is a search-only field.</p></div>

#### discovered_data.device_vendor examples

<div class="field-examples" data-field-example="field-discovered-data-device-vendor">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.device_vendor=%3Cdiscovered_data.device_vendor%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-discovered-name">
<span id="discovered-data-discovered-name"></span><span id="fixedaddress-discovered-data-discovered-name"></span><span id="fixedaddress.discovered_data.discovered_name"></span>

<h3 id="field-discovered-data-discovered-name"><code>discovered_data.discovered_name</code></h3>

<p>The name of the network device associated with the discovered IP address.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.discovered_name is a search-only field.</p></div>

#### discovered_data.discovered_name examples

<div class="field-examples" data-field-example="field-discovered-data-discovered-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.discovered_name=%3Cdiscovered_data.discovered_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-discoverer">
<span id="discovered-data-discoverer"></span><span id="fixedaddress-discovered-data-discoverer"></span><span id="fixedaddress.discovered_data.discoverer"></span>

<h3 id="field-discovered-data-discoverer"><code>discovered_data.discoverer</code></h3>

<p>Specifies whether the IP address was discovered by a NetMRI or NIOS
discovery process.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.discoverer is a search-only field.</p></div>

#### discovered_data.discoverer examples

<div class="field-examples" data-field-example="field-discovered-data-discoverer">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.discoverer=%3Cdiscovered_data.discoverer%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-endpoint-groups">
<span id="discovered-data-endpoint-groups"></span><span id="fixedaddress-discovered-data-endpoint-groups"></span><span id="fixedaddress.discovered_data.endpoint_groups"></span>

<h3 id="field-discovered-data-endpoint-groups"><code>discovered_data.endpoint_groups</code></h3>

<p>A comma-separated list of discovered endpoint groups.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.endpoint_groups is a search-only field.</p></div>

#### discovered_data.endpoint_groups examples

<div class="field-examples" data-field-example="field-discovered-data-endpoint-groups">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.endpoint_groups=%3Cdiscovered_data.endpoint_groups%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-first-discovered">
<span id="discovered-data-first-discovered"></span><span id="fixedaddress-discovered-data-first-discovered"></span><span id="fixedaddress.discovered_data.first_discovered"></span>

<h3 id="field-discovered-data-first-discovered"><code>discovered_data.first_discovered</code></h3>

<p>The date and time the IP address was first discovered in <a href="/reference/glossary/#glossary-epoch">Epoch seconds</a>
format.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.first_discovered is a search-only field.</p></div>

#### discovered_data.first_discovered examples

<div class="field-examples" data-field-example="field-discovered-data-first-discovered">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.first_discovered=%3Cdiscovered_data.first_discovered%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-iprg-no">
<span id="discovered-data-iprg-no"></span><span id="fixedaddress-discovered-data-iprg-no"></span><span id="fixedaddress.discovered_data.iprg_no"></span>

<h3 id="field-discovered-data-iprg-no"><code>discovered_data.iprg_no</code></h3>

<p>The port redundant group number.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.iprg_no is a search-only field.</p></div>

#### discovered_data.iprg_no examples

<div class="field-examples" data-field-example="field-discovered-data-iprg-no">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.iprg_no=%3Cdiscovered_data.iprg_no%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-iprg-state">
<span id="discovered-data-iprg-state"></span><span id="fixedaddress-discovered-data-iprg-state"></span><span id="fixedaddress.discovered_data.iprg_state"></span>

<h3 id="field-discovered-data-iprg-state"><code>discovered_data.iprg_state</code></h3>

<p>The status for the IP address within port redundant group.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.iprg_state is a search-only field.</p></div>

#### discovered_data.iprg_state examples

<div class="field-examples" data-field-example="field-discovered-data-iprg-state">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.iprg_state=%3Cdiscovered_data.iprg_state%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-iprg-type">
<span id="discovered-data-iprg-type"></span><span id="fixedaddress-discovered-data-iprg-type"></span><span id="fixedaddress.discovered_data.iprg_type"></span>

<h3 id="field-discovered-data-iprg-type"><code>discovered_data.iprg_type</code></h3>

<p>The port redundant group type.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.iprg_type is a search-only field.</p></div>

#### discovered_data.iprg_type examples

<div class="field-examples" data-field-example="field-discovered-data-iprg-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.iprg_type=%3Cdiscovered_data.iprg_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-last-discovered">
<span id="discovered-data-last-discovered"></span><span id="fixedaddress-discovered-data-last-discovered"></span><span id="fixedaddress.discovered_data.last_discovered"></span>

<h3 id="field-discovered-data-last-discovered"><code>discovered_data.last_discovered</code></h3>

<p>The date and time the IP address was last discovered in <a href="/reference/glossary/#glossary-epoch">Epoch seconds</a>
format.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.last_discovered is a search-only field.</p></div>

#### discovered_data.last_discovered examples

<div class="field-examples" data-field-example="field-discovered-data-last-discovered">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.last_discovered=%3Cdiscovered_data.last_discovered%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-mac-address">
<span id="discovered-data-mac-address"></span><span id="fixedaddress-discovered-data-mac-address"></span><span id="fixedaddress.discovered_data.mac_address"></span>

<h3 id="field-discovered-data-mac-address"><code>discovered_data.mac_address</code></h3>

<p>The discovered MAC address for the host. This is the unique identifier of a
network device. The discovery acquires the MAC address for hosts that are
located on the same network as the Grid member that is running the
discovery. This can also be the MAC address of a virtual entity on a specified
vSphere server.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.mac_address is a search-only field.</p></div>

#### discovered_data.mac_address examples

<div class="field-examples" data-field-example="field-discovered-data-mac-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.mac_address=%3Cdiscovered_data.mac_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-mgmt-ip-address">
<span id="discovered-data-mgmt-ip-address"></span><span id="fixedaddress-discovered-data-mgmt-ip-address"></span><span id="fixedaddress.discovered_data.mgmt_ip_address"></span>

<h3 id="field-discovered-data-mgmt-ip-address"><code>discovered_data.mgmt_ip_address</code></h3>

<p>The management IP address of the end host that has more than one IP.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.mgmt_ip_address is a search-only field.</p></div>

#### discovered_data.mgmt_ip_address examples

<div class="field-examples" data-field-example="field-discovered-data-mgmt-ip-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.mgmt_ip_address=%3Cdiscovered_data.mgmt_ip_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-netbios-name">
<span id="discovered-data-netbios-name"></span><span id="fixedaddress-discovered-data-netbios-name"></span><span id="fixedaddress.discovered_data.netbios_name"></span>

<h3 id="field-discovered-data-netbios-name"><code>discovered_data.netbios_name</code></h3>

<p>The name returned in the NetBIOS reply or the name you manually register for the
discovered host.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.netbios_name is a search-only field.</p></div>

#### discovered_data.netbios_name examples

<div class="field-examples" data-field-example="field-discovered-data-netbios-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.netbios_name=%3Cdiscovered_data.netbios_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-contact">
<span id="discovered-data-network-component-contact"></span><span id="fixedaddress-discovered-data-network-component-contact"></span><span id="fixedaddress.discovered_data.network_component_contact"></span>

<h3 id="field-discovered-data-network-component-contact"><code>discovered_data.network_component_contact</code></h3>

<p>Contact information from network component on which
the IP address was discovered.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.network_component_contact is a search-only field.</p></div>

#### discovered_data.network_component_contact examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-contact">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.network_component_contact=%3Cdiscovered_data.network_component_contact%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-description">
<span id="discovered-data-network-component-description"></span><span id="fixedaddress-discovered-data-network-component-description"></span><span id="fixedaddress.discovered_data.network_component_description"></span>

<h3 id="field-discovered-data-network-component-description"><code>discovered_data.network_component_description</code></h3>

<p>A textual description of the switch that is connected to the end device.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.network_component_description is a search-only field.</p></div>

#### discovered_data.network_component_description examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.network_component_description=%3Cdiscovered_data.network_component_description%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-ip">
<span id="discovered-data-network-component-ip"></span><span id="fixedaddress-discovered-data-network-component-ip"></span><span id="fixedaddress.discovered_data.network_component_ip"></span>

<h3 id="field-discovered-data-network-component-ip"><code>discovered_data.network_component_ip</code></h3>

<p>The <a href="/reference/glossary/#glossary-ipv4addr">IPv4 Address</a> or <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> of the switch that is connected
to the end device.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.network_component_ip is a search-only field.</p></div>

#### discovered_data.network_component_ip examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-ip">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.network_component_ip=%3Cdiscovered_data.network_component_ip%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-location">
<span id="discovered-data-network-component-location"></span><span id="fixedaddress-discovered-data-network-component-location"></span><span id="fixedaddress.discovered_data.network_component_location"></span>

<h3 id="field-discovered-data-network-component-location"><code>discovered_data.network_component_location</code></h3>

<p>Location of network component on which the IP address was discovered.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.network_component_location is a search-only field.</p></div>

#### discovered_data.network_component_location examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-location">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.network_component_location=%3Cdiscovered_data.network_component_location%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-model">
<span id="discovered-data-network-component-model"></span><span id="fixedaddress-discovered-data-network-component-model"></span><span id="fixedaddress.discovered_data.network_component_model"></span>

<h3 id="field-discovered-data-network-component-model"><code>discovered_data.network_component_model</code></h3>

<p>Model name of the switch port connected to the end device in the
vendor terminology.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.network_component_model is a search-only field.</p></div>

#### discovered_data.network_component_model examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-model">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.network_component_model=%3Cdiscovered_data.network_component_model%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-name">
<span id="discovered-data-network-component-name"></span><span id="fixedaddress-discovered-data-network-component-name"></span><span id="fixedaddress.discovered_data.network_component_name"></span>

<h3 id="field-discovered-data-network-component-name"><code>discovered_data.network_component_name</code></h3>

<p>If a reverse lookup was successful for the IP address associated with this
switch, the host name is displayed here.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.network_component_name is a search-only field.</p></div>

#### discovered_data.network_component_name examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.network_component_name=%3Cdiscovered_data.network_component_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-port-description">
<span id="discovered-data-network-component-port-description"></span><span id="fixedaddress-discovered-data-network-component-port-description"></span><span id="fixedaddress.discovered_data.network_component_port_description"></span>

<h3 id="field-discovered-data-network-component-port-description"><code>discovered_data.network_component_port_description</code></h3>

<p>A textual description of the switch port that is connected to the end device.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.network_component_port_description is a search-only field.</p></div>

#### discovered_data.network_component_port_description examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-port-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.network_component_port_description=%3Cdiscovered_data.network_component_port_description%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-port-name">
<span id="discovered-data-network-component-port-name"></span><span id="fixedaddress-discovered-data-network-component-port-name"></span><span id="fixedaddress.discovered_data.network_component_port_name"></span>

<h3 id="field-discovered-data-network-component-port-name"><code>discovered_data.network_component_port_name</code></h3>

<p>The name of the switch port connected to the end device.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.network_component_port_name is a search-only field.</p></div>

#### discovered_data.network_component_port_name examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-port-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.network_component_port_name=%3Cdiscovered_data.network_component_port_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-port-number">
<span id="discovered-data-network-component-port-number"></span><span id="fixedaddress-discovered-data-network-component-port-number"></span><span id="fixedaddress.discovered_data.network_component_port_number"></span>

<h3 id="field-discovered-data-network-component-port-number"><code>discovered_data.network_component_port_number</code></h3>

<p>The number of the switch port connected to the end device.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.network_component_port_number is a search-only field.</p></div>

#### discovered_data.network_component_port_number examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-port-number">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.network_component_port_number=%3Cdiscovered_data.network_component_port_number%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-type">
<span id="discovered-data-network-component-type"></span><span id="fixedaddress-discovered-data-network-component-type"></span><span id="fixedaddress.discovered_data.network_component_type"></span>

<h3 id="field-discovered-data-network-component-type"><code>discovered_data.network_component_type</code></h3>

<p>Identifies the switch that is connected to the end device.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.network_component_type is a search-only field.</p></div>

#### discovered_data.network_component_type examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.network_component_type=%3Cdiscovered_data.network_component_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-network-component-vendor">
<span id="discovered-data-network-component-vendor"></span><span id="fixedaddress-discovered-data-network-component-vendor"></span><span id="fixedaddress.discovered_data.network_component_vendor"></span>

<h3 id="field-discovered-data-network-component-vendor"><code>discovered_data.network_component_vendor</code></h3>

<p>The vendor name of the switch port connected to the end host.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.network_component_vendor is a search-only field.</p></div>

#### discovered_data.network_component_vendor examples

<div class="field-examples" data-field-example="field-discovered-data-network-component-vendor">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.network_component_vendor=%3Cdiscovered_data.network_component_vendor%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-open-ports">
<span id="discovered-data-open-ports"></span><span id="fixedaddress-discovered-data-open-ports"></span><span id="fixedaddress.discovered_data.open_ports"></span>

<h3 id="field-discovered-data-open-ports"><code>discovered_data.open_ports</code></h3>

<p>The list of opened ports on the IP address, represented as:
“TCP: 21,22,23 UDP: 137,139”. Limited to max total 1000 ports.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.open_ports is a search-only field.</p></div>

#### discovered_data.open_ports examples

<div class="field-examples" data-field-example="field-discovered-data-open-ports">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.open_ports=%3Cdiscovered_data.open_ports%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-os">
<span id="discovered-data-os"></span><span id="fixedaddress-discovered-data-os"></span><span id="fixedaddress.discovered_data.os"></span>

<h3 id="field-discovered-data-os"><code>discovered_data.os</code></h3>

<p>The operating system of the detected host or virtual entity. The OS can be one
of the following:</p>
<blockquote><ul>
<li><p>Microsoft for all discovered hosts that have a non-null value in the MAC
addresses using the NetBIOS discovery method.</p></li>
<li><p>A value that a TCP discovery returns.</p></li>
<li><p>The OS of a virtual entity on a vSphere server.</p></li>
</ul>
</blockquote>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.os is a search-only field.</p></div>

#### discovered_data.os examples

<div class="field-examples" data-field-example="field-discovered-data-os">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.os=%3Cdiscovered_data.os%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-duplex">
<span id="discovered-data-port-duplex"></span><span id="fixedaddress-discovered-data-port-duplex"></span><span id="fixedaddress.discovered_data.port_duplex"></span>

<h3 id="field-discovered-data-port-duplex"><code>discovered_data.port_duplex</code></h3>

<p>The negotiated or operational duplex setting of the switch port connected to
the end device.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.port_duplex is a search-only field.</p></div>

#### discovered_data.port_duplex examples

<div class="field-examples" data-field-example="field-discovered-data-port-duplex">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.port_duplex=%3Cdiscovered_data.port_duplex%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-link-status">
<span id="discovered-data-port-link-status"></span><span id="fixedaddress-discovered-data-port-link-status"></span><span id="fixedaddress.discovered_data.port_link_status"></span>

<h3 id="field-discovered-data-port-link-status"><code>discovered_data.port_link_status</code></h3>

<p>The link status of the switch port connected to the end device. Indicates
whether it is connected.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.port_link_status is a search-only field.</p></div>

#### discovered_data.port_link_status examples

<div class="field-examples" data-field-example="field-discovered-data-port-link-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.port_link_status=%3Cdiscovered_data.port_link_status%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-speed">
<span id="discovered-data-port-speed"></span><span id="fixedaddress-discovered-data-port-speed"></span><span id="fixedaddress.discovered_data.port_speed"></span>

<h3 id="field-discovered-data-port-speed"><code>discovered_data.port_speed</code></h3>

<p>The interface speed, in Mbps, of the switch port.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.port_speed is a search-only field.</p></div>

#### discovered_data.port_speed examples

<div class="field-examples" data-field-example="field-discovered-data-port-speed">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.port_speed=%3Cdiscovered_data.port_speed%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-status">
<span id="discovered-data-port-status"></span><span id="fixedaddress-discovered-data-port-status"></span><span id="fixedaddress.discovered_data.port_status"></span>

<h3 id="field-discovered-data-port-status"><code>discovered_data.port_status</code></h3>

<p>The operational status of the switch port. Indicates whether the port is up or
down.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.port_status is a search-only field.</p></div>

#### discovered_data.port_status examples

<div class="field-examples" data-field-example="field-discovered-data-port-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.port_status=%3Cdiscovered_data.port_status%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-type">
<span id="discovered-data-port-type"></span><span id="fixedaddress-discovered-data-port-type"></span><span id="fixedaddress.discovered_data.port_type"></span>

<h3 id="field-discovered-data-port-type"><code>discovered_data.port_type</code></h3>

<p>The type of switch port.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.port_type is a search-only field.</p></div>

#### discovered_data.port_type examples

<div class="field-examples" data-field-example="field-discovered-data-port-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.port_type=%3Cdiscovered_data.port_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-vlan-description">
<span id="discovered-data-port-vlan-description"></span><span id="fixedaddress-discovered-data-port-vlan-description"></span><span id="fixedaddress.discovered_data.port_vlan_description"></span>

<h3 id="field-discovered-data-port-vlan-description"><code>discovered_data.port_vlan_description</code></h3>

<p>The description of the VLAN of the switch port that is connected to the
end device.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.port_vlan_description is a search-only field.</p></div>

#### discovered_data.port_vlan_description examples

<div class="field-examples" data-field-example="field-discovered-data-port-vlan-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.port_vlan_description=%3Cdiscovered_data.port_vlan_description%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-vlan-name">
<span id="discovered-data-port-vlan-name"></span><span id="fixedaddress-discovered-data-port-vlan-name"></span><span id="fixedaddress.discovered_data.port_vlan_name"></span>

<h3 id="field-discovered-data-port-vlan-name"><code>discovered_data.port_vlan_name</code></h3>

<p>The name of the VLAN of the switch port.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.port_vlan_name is a search-only field.</p></div>

#### discovered_data.port_vlan_name examples

<div class="field-examples" data-field-example="field-discovered-data-port-vlan-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.port_vlan_name=%3Cdiscovered_data.port_vlan_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-port-vlan-number">
<span id="discovered-data-port-vlan-number"></span><span id="fixedaddress-discovered-data-port-vlan-number"></span><span id="fixedaddress.discovered_data.port_vlan_number"></span>

<h3 id="field-discovered-data-port-vlan-number"><code>discovered_data.port_vlan_number</code></h3>

<p>The ID of the VLAN of the switch port.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.port_vlan_number is a search-only field.</p></div>

#### discovered_data.port_vlan_number examples

<div class="field-examples" data-field-example="field-discovered-data-port-vlan-number">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.port_vlan_number=%3Cdiscovered_data.port_vlan_number%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-task-name">
<span id="discovered-data-task-name"></span><span id="fixedaddress-discovered-data-task-name"></span><span id="fixedaddress.discovered_data.task_name"></span>

<h3 id="field-discovered-data-task-name"><code>discovered_data.task_name</code></h3>

<p>The name of the discovery task.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.task_name is a search-only field.</p></div>

#### discovered_data.task_name examples

<div class="field-examples" data-field-example="field-discovered-data-task-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.task_name=%3Cdiscovered_data.task_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-tenant">
<span id="discovered-data-tenant"></span><span id="fixedaddress-discovered-data-tenant"></span><span id="fixedaddress.discovered_data.tenant"></span>

<h3 id="field-discovered-data-tenant"><code>discovered_data.tenant</code></h3>

<p>Discovered tenant.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.tenant is a search-only field.</p></div>

#### discovered_data.tenant examples

<div class="field-examples" data-field-example="field-discovered-data-tenant">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.tenant=%3Cdiscovered_data.tenant%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-adapter">
<span id="discovered-data-v-adapter"></span><span id="fixedaddress-discovered-data-v-adapter"></span><span id="fixedaddress.discovered_data.v_adapter"></span>

<h3 id="field-discovered-data-v-adapter"><code>discovered_data.v_adapter</code></h3>

<p>The name of the physical network adapter through which the virtual entity is
connected to the appliance.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.v_adapter is a search-only field.</p></div>

#### discovered_data.v_adapter examples

<div class="field-examples" data-field-example="field-discovered-data-v-adapter">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.v_adapter=%3Cdiscovered_data.v_adapter%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-cluster">
<span id="discovered-data-v-cluster"></span><span id="fixedaddress-discovered-data-v-cluster"></span><span id="fixedaddress.discovered_data.v_cluster"></span>

<h3 id="field-discovered-data-v-cluster"><code>discovered_data.v_cluster</code></h3>

<p>The name of the VMware cluster to which the virtual entity belongs.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.v_cluster is a search-only field.</p></div>

#### discovered_data.v_cluster examples

<div class="field-examples" data-field-example="field-discovered-data-v-cluster">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.v_cluster=%3Cdiscovered_data.v_cluster%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-datacenter">
<span id="discovered-data-v-datacenter"></span><span id="fixedaddress-discovered-data-v-datacenter"></span><span id="fixedaddress.discovered_data.v_datacenter"></span>

<h3 id="field-discovered-data-v-datacenter"><code>discovered_data.v_datacenter</code></h3>

<p>The name of the vSphere datacenter or container to which the virtual entity
belongs.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.v_datacenter is a search-only field.</p></div>

#### discovered_data.v_datacenter examples

<div class="field-examples" data-field-example="field-discovered-data-v-datacenter">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.v_datacenter=%3Cdiscovered_data.v_datacenter%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-entity-name">
<span id="discovered-data-v-entity-name"></span><span id="fixedaddress-discovered-data-v-entity-name"></span><span id="fixedaddress.discovered_data.v_entity_name"></span>

<h3 id="field-discovered-data-v-entity-name"><code>discovered_data.v_entity_name</code></h3>

<p>The name of the virtual entity.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.v_entity_name is a search-only field.</p></div>

#### discovered_data.v_entity_name examples

<div class="field-examples" data-field-example="field-discovered-data-v-entity-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.v_entity_name=%3Cdiscovered_data.v_entity_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-entity-type">
<span id="discovered-data-v-entity-type"></span><span id="fixedaddress-discovered-data-v-entity-type"></span><span id="fixedaddress.discovered_data.v_entity_type"></span>

<h3 id="field-discovered-data-v-entity-type"><code>discovered_data.v_entity_type</code></h3>

<p>The virtual entity type. This can be blank or one of the following:
Virtual Machine, Virtual Host, or Virtual Center.
Virtual Center represents a VMware vCenter server.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.v_entity_type is a search-only field.</p></div>

#### discovered_data.v_entity_type examples

<div class="field-examples" data-field-example="field-discovered-data-v-entity-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.v_entity_type=%3Cdiscovered_data.v_entity_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-host">
<span id="discovered-data-v-host"></span><span id="fixedaddress-discovered-data-v-host"></span><span id="fixedaddress.discovered_data.v_host"></span>

<h3 id="field-discovered-data-v-host"><code>discovered_data.v_host</code></h3>

<p>The name of the VMware server on which the virtual entity was discovered.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.v_host is a search-only field.</p></div>

#### discovered_data.v_host examples

<div class="field-examples" data-field-example="field-discovered-data-v-host">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.v_host=%3Cdiscovered_data.v_host%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-v-switch">
<span id="discovered-data-v-switch"></span><span id="fixedaddress-discovered-data-v-switch"></span><span id="fixedaddress.discovered_data.v_switch"></span>

<h3 id="field-discovered-data-v-switch"><code>discovered_data.v_switch</code></h3>

<p>The name of the switch to which the virtual entity is connected.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.v_switch is a search-only field.</p></div>

#### discovered_data.v_switch examples

<div class="field-examples" data-field-example="field-discovered-data-v-switch">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.v_switch=%3Cdiscovered_data.v_switch%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vlan-port-group">
<span id="discovered-data-vlan-port-group"></span><span id="fixedaddress-discovered-data-vlan-port-group"></span><span id="fixedaddress.discovered_data.vlan_port_group"></span>

<h3 id="field-discovered-data-vlan-port-group"><code>discovered_data.vlan_port_group</code></h3>

<p>Port group which the virtual machine belongs to.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vlan_port_group is a search-only field.</p></div>

#### discovered_data.vlan_port_group examples

<div class="field-examples" data-field-example="field-discovered-data-vlan-port-group">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vlan_port_group=%3Cdiscovered_data.vlan_port_group%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmhost-ip-address">
<span id="discovered-data-vmhost-ip-address"></span><span id="fixedaddress-discovered-data-vmhost-ip-address"></span><span id="fixedaddress.discovered_data.vmhost_ip_address"></span>

<h3 id="field-discovered-data-vmhost-ip-address"><code>discovered_data.vmhost_ip_address</code></h3>

<dl>
<dt>IP address of the physical node on which the virtual machine is</dt><dd><p>hosted.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vmhost_ip_address is a search-only field.</p></div>

#### discovered_data.vmhost_ip_address examples

<div class="field-examples" data-field-example="field-discovered-data-vmhost-ip-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vmhost_ip_address=%3Cdiscovered_data.vmhost_ip_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmhost-mac-address">
<span id="discovered-data-vmhost-mac-address"></span><span id="fixedaddress-discovered-data-vmhost-mac-address"></span><span id="fixedaddress.discovered_data.vmhost_mac_address"></span>

<h3 id="field-discovered-data-vmhost-mac-address"><code>discovered_data.vmhost_mac_address</code></h3>

<dl>
<dt>MAC address of the physical node on which the virtual machine is</dt><dd><p>hosted.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vmhost_mac_address is a search-only field.</p></div>

#### discovered_data.vmhost_mac_address examples

<div class="field-examples" data-field-example="field-discovered-data-vmhost-mac-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vmhost_mac_address=%3Cdiscovered_data.vmhost_mac_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmhost-name">
<span id="discovered-data-vmhost-name"></span><span id="fixedaddress-discovered-data-vmhost-name"></span><span id="fixedaddress.discovered_data.vmhost_name"></span>

<h3 id="field-discovered-data-vmhost-name"><code>discovered_data.vmhost_name</code></h3>

<dl>
<dt>Name of the physical node on which the virtual machine is</dt><dd><p>hosted.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vmhost_name is a search-only field.</p></div>

#### discovered_data.vmhost_name examples

<div class="field-examples" data-field-example="field-discovered-data-vmhost-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vmhost_name=%3Cdiscovered_data.vmhost_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmhost-nic-names">
<span id="discovered-data-vmhost-nic-names"></span><span id="fixedaddress-discovered-data-vmhost-nic-names"></span><span id="fixedaddress.discovered_data.vmhost_nic_names"></span>

<h3 id="field-discovered-data-vmhost-nic-names"><code>discovered_data.vmhost_nic_names</code></h3>

<dl>
<dt>List of all physical port names used by the virtual switch on the</dt><dd><p>physical node on which the virtual machine is hosted. Represented
as: “eth1,eth2,eth3”.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vmhost_nic_names is a search-only field.</p></div>

#### discovered_data.vmhost_nic_names examples

<div class="field-examples" data-field-example="field-discovered-data-vmhost-nic-names">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vmhost_nic_names=%3Cdiscovered_data.vmhost_nic_names%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmhost-subnet-cidr">
<span id="discovered-data-vmhost-subnet-cidr"></span><span id="fixedaddress-discovered-data-vmhost-subnet-cidr"></span><span id="fixedaddress.discovered_data.vmhost_subnet_cidr"></span>

<h3 id="field-discovered-data-vmhost-subnet-cidr"><code>discovered_data.vmhost_subnet_cidr</code></h3>

<dl>
<dt>CIDR subnet of the physical node on which the virtual machine</dt><dd><p>is hosted.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vmhost_subnet_cidr is a search-only field.</p></div>

#### discovered_data.vmhost_subnet_cidr examples

<div class="field-examples" data-field-example="field-discovered-data-vmhost-subnet-cidr">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vmhost_subnet_cidr=%3Cdiscovered_data.vmhost_subnet_cidr%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmi-id">
<span id="discovered-data-vmi-id"></span><span id="fixedaddress-discovered-data-vmi-id"></span><span id="fixedaddress.discovered_data.vmi_id"></span>

<h3 id="field-discovered-data-vmi-id"><code>discovered_data.vmi_id</code></h3>

<p>ID of the virtual machine.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vmi_id is a search-only field.</p></div>

#### discovered_data.vmi_id examples

<div class="field-examples" data-field-example="field-discovered-data-vmi-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vmi_id=%3Cdiscovered_data.vmi_id%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmi-ip-type">
<span id="discovered-data-vmi-ip-type"></span><span id="fixedaddress-discovered-data-vmi-ip-type"></span><span id="fixedaddress.discovered_data.vmi_ip_type"></span>

<h3 id="field-discovered-data-vmi-ip-type"><code>discovered_data.vmi_ip_type</code></h3>

<p>Discovered IP address type.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vmi_ip_type is a search-only field.</p></div>

#### discovered_data.vmi_ip_type examples

<div class="field-examples" data-field-example="field-discovered-data-vmi-ip-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vmi_ip_type=%3Cdiscovered_data.vmi_ip_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmi-is-public-address">
<span id="discovered-data-vmi-is-public-address"></span><span id="fixedaddress-discovered-data-vmi-is-public-address"></span><span id="fixedaddress.discovered_data.vmi_is_public_address"></span>

<h3 id="field-discovered-data-vmi-is-public-address"><code>discovered_data.vmi_is_public_address</code></h3>

<p>Indicates whether the IP address is a public address.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vmi_is_public_address is a search-only field.</p></div>

#### discovered_data.vmi_is_public_address examples

<div class="field-examples" data-field-example="field-discovered-data-vmi-is-public-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vmi_is_public_address=%3Cdiscovered_data.vmi_is_public_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmi-name">
<span id="discovered-data-vmi-name"></span><span id="fixedaddress-discovered-data-vmi-name"></span><span id="fixedaddress.discovered_data.vmi_name"></span>

<h3 id="field-discovered-data-vmi-name"><code>discovered_data.vmi_name</code></h3>

<p>Name of the virtual machine.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vmi_name is a search-only field.</p></div>

#### discovered_data.vmi_name examples

<div class="field-examples" data-field-example="field-discovered-data-vmi-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vmi_name=%3Cdiscovered_data.vmi_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmi-private-address">
<span id="discovered-data-vmi-private-address"></span><span id="fixedaddress-discovered-data-vmi-private-address"></span><span id="fixedaddress.discovered_data.vmi_private_address"></span>

<h3 id="field-discovered-data-vmi-private-address"><code>discovered_data.vmi_private_address</code></h3>

<p>Private IP address of the virtual machine.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vmi_private_address is a search-only field.</p></div>

#### discovered_data.vmi_private_address examples

<div class="field-examples" data-field-example="field-discovered-data-vmi-private-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vmi_private_address=%3Cdiscovered_data.vmi_private_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vmi-tenant-id">
<span id="discovered-data-vmi-tenant-id"></span><span id="fixedaddress-discovered-data-vmi-tenant-id"></span><span id="fixedaddress.discovered_data.vmi_tenant_id"></span>

<h3 id="field-discovered-data-vmi-tenant-id"><code>discovered_data.vmi_tenant_id</code></h3>

<p>ID of the tenant which virtual machine belongs to.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vmi_tenant_id is a search-only field.</p></div>

#### discovered_data.vmi_tenant_id examples

<div class="field-examples" data-field-example="field-discovered-data-vmi-tenant-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vmi_tenant_id=%3Cdiscovered_data.vmi_tenant_id%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-conf-mode">
<span id="discovered-data-vport-conf-mode"></span><span id="fixedaddress-discovered-data-vport-conf-mode"></span><span id="fixedaddress.discovered_data.vport_conf_mode"></span>

<h3 id="field-discovered-data-vport-conf-mode"><code>discovered_data.vport_conf_mode</code></h3>

<dl>
<dt>Configured mode of the network adapter on the virtual switch</dt><dd><p>where the virtual machine connected to.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Full-duplex</p></li> <li><p>Half-duplex</p></li> <li><p>Unknown</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vport_conf_mode is a search-only field.</p></div>

#### discovered_data.vport_conf_mode examples

<div class="field-examples" data-field-example="field-discovered-data-vport-conf-mode">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vport_conf_mode=%3Cdiscovered_data.vport_conf_mode%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-conf-speed">
<span id="discovered-data-vport-conf-speed"></span><span id="fixedaddress-discovered-data-vport-conf-speed"></span><span id="fixedaddress.discovered_data.vport_conf_speed"></span>

<h3 id="field-discovered-data-vport-conf-speed"><code>discovered_data.vport_conf_speed</code></h3>

<dl>
<dt>Configured speed of the network adapter on the virtual switch</dt><dd><p>where the virtual machine connected to. Unit is kb.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vport_conf_speed is a search-only field.</p></div>

#### discovered_data.vport_conf_speed examples

<div class="field-examples" data-field-example="field-discovered-data-vport-conf-speed">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vport_conf_speed=%3Cdiscovered_data.vport_conf_speed%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-link-status">
<span id="discovered-data-vport-link-status"></span><span id="fixedaddress-discovered-data-vport-link-status"></span><span id="fixedaddress.discovered_data.vport_link_status"></span>

<h3 id="field-discovered-data-vport-link-status"><code>discovered_data.vport_link_status</code></h3>

<dl>
<dt>Link status of the network adapter on the virtual switch where the</dt><dd><p>virtual machine connected to.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vport_link_status is a search-only field.</p></div>

#### discovered_data.vport_link_status examples

<div class="field-examples" data-field-example="field-discovered-data-vport-link-status">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vport_link_status=%3Cdiscovered_data.vport_link_status%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-mac-address">
<span id="discovered-data-vport-mac-address"></span><span id="fixedaddress-discovered-data-vport-mac-address"></span><span id="fixedaddress.discovered_data.vport_mac_address"></span>

<h3 id="field-discovered-data-vport-mac-address"><code>discovered_data.vport_mac_address</code></h3>

<dl>
<dt>MAC address of the network adapter on the virtual switch where the</dt><dd><p>virtual machine connected to.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vport_mac_address is a search-only field.</p></div>

#### discovered_data.vport_mac_address examples

<div class="field-examples" data-field-example="field-discovered-data-vport-mac-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vport_mac_address=%3Cdiscovered_data.vport_mac_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-mode">
<span id="discovered-data-vport-mode"></span><span id="fixedaddress-discovered-data-vport-mode"></span><span id="fixedaddress.discovered_data.vport_mode"></span>

<h3 id="field-discovered-data-vport-mode"><code>discovered_data.vport_mode</code></h3>

<dl>
<dt>Actual mode of the network adapter on the virtual switch where</dt><dd><p>the virtual machine connected to.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Full-duplex</p></li> <li><p>Half-duplex</p></li> <li><p>Unknown</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vport_mode is a search-only field.</p></div>

#### discovered_data.vport_mode examples

<div class="field-examples" data-field-example="field-discovered-data-vport-mode">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vport_mode=%3Cdiscovered_data.vport_mode%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-name">
<span id="discovered-data-vport-name"></span><span id="fixedaddress-discovered-data-vport-name"></span><span id="fixedaddress.discovered_data.vport_name"></span>

<h3 id="field-discovered-data-vport-name"><code>discovered_data.vport_name</code></h3>

<dl>
<dt>Name of the network adapter on the virtual switch connected with</dt><dd><p>the virtual machine.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vport_name is a search-only field.</p></div>

#### discovered_data.vport_name examples

<div class="field-examples" data-field-example="field-discovered-data-vport-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vport_name=%3Cdiscovered_data.vport_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vport-speed">
<span id="discovered-data-vport-speed"></span><span id="fixedaddress-discovered-data-vport-speed"></span><span id="fixedaddress.discovered_data.vport_speed"></span>

<h3 id="field-discovered-data-vport-speed"><code>discovered_data.vport_speed</code></h3>

<dl>
<dt>Actual speed of the network adapter on the virtual switch where</dt><dd><p>the virtual machine connected to. Unit is kb.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vport_speed is a search-only field.</p></div>

#### discovered_data.vport_speed examples

<div class="field-examples" data-field-example="field-discovered-data-vport-speed">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vport_speed=%3Cdiscovered_data.vport_speed%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vrf-description">
<span id="discovered-data-vrf-description"></span><span id="fixedaddress-discovered-data-vrf-description"></span><span id="fixedaddress.discovered_data.vrf_description"></span>

<h3 id="field-discovered-data-vrf-description"><code>discovered_data.vrf_description</code></h3>

<p>Description of the VRF.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vrf_description is a search-only field.</p></div>

#### discovered_data.vrf_description examples

<div class="field-examples" data-field-example="field-discovered-data-vrf-description">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vrf_description=%3Cdiscovered_data.vrf_description%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vrf-name">
<span id="discovered-data-vrf-name"></span><span id="fixedaddress-discovered-data-vrf-name"></span><span id="fixedaddress.discovered_data.vrf_name"></span>

<h3 id="field-discovered-data-vrf-name"><code>discovered_data.vrf_name</code></h3>

<p>The name of the VRF.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vrf_name is a search-only field.</p></div>

#### discovered_data.vrf_name examples

<div class="field-examples" data-field-example="field-discovered-data-vrf-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vrf_name=%3Cdiscovered_data.vrf_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vrf-rd">
<span id="discovered-data-vrf-rd"></span><span id="fixedaddress-discovered-data-vrf-rd"></span><span id="fixedaddress.discovered_data.vrf_rd"></span>

<h3 id="field-discovered-data-vrf-rd"><code>discovered_data.vrf_rd</code></h3>

<p>Route distinguisher of the VRF.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vrf_rd is a search-only field.</p></div>

#### discovered_data.vrf_rd examples

<div class="field-examples" data-field-example="field-discovered-data-vrf-rd">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vrf_rd=%3Cdiscovered_data.vrf_rd%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-available-ports-count">
<span id="discovered-data-vswitch-available-ports-count"></span><span id="fixedaddress-discovered-data-vswitch-available-ports-count"></span><span id="fixedaddress.discovered_data.vswitch_available_ports_count"></span>

<h3 id="field-discovered-data-vswitch-available-ports-count"><code>discovered_data.vswitch_available_ports_count</code></h3>

<dl>
<dt>Numer of available ports reported by the virtual switch on</dt><dd><p>which the virtual machine/vport connected to.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_available_ports_count is a search-only field.</p></div>

#### discovered_data.vswitch_available_ports_count examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-available-ports-count">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_available_ports_count=%3Cdiscovered_data.vswitch_available_ports_count%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-id">
<span id="discovered-data-vswitch-id"></span><span id="fixedaddress-discovered-data-vswitch-id"></span><span id="fixedaddress.discovered_data.vswitch_id"></span>

<h3 id="field-discovered-data-vswitch-id"><code>discovered_data.vswitch_id</code></h3>

<p>ID of the virtual switch.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_id is a search-only field.</p></div>

#### discovered_data.vswitch_id examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_id=%3Cdiscovered_data.vswitch_id%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-ipv6-enabled">
<span id="discovered-data-vswitch-ipv6-enabled"></span><span id="fixedaddress-discovered-data-vswitch-ipv6-enabled"></span><span id="fixedaddress.discovered_data.vswitch_ipv6_enabled"></span>

<h3 id="field-discovered-data-vswitch-ipv6-enabled"><code>discovered_data.vswitch_ipv6_enabled</code></h3>

<p>Indicates the virtual switch has IPV6 enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_ipv6_enabled is a search-only field.</p></div>

#### discovered_data.vswitch_ipv6_enabled examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-ipv6-enabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_ipv6_enabled=%3Cdiscovered_data.vswitch_ipv6_enabled%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-name">
<span id="discovered-data-vswitch-name"></span><span id="fixedaddress-discovered-data-vswitch-name"></span><span id="fixedaddress.discovered_data.vswitch_name"></span>

<h3 id="field-discovered-data-vswitch-name"><code>discovered_data.vswitch_name</code></h3>

<p>Name of the virtual switch.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vswitch_name is a search-only field.</p></div>

#### discovered_data.vswitch_name examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_name=%3Cdiscovered_data.vswitch_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-segment-id">
<span id="discovered-data-vswitch-segment-id"></span><span id="fixedaddress-discovered-data-vswitch-segment-id"></span><span id="fixedaddress.discovered_data.vswitch_segment_id"></span>

<h3 id="field-discovered-data-vswitch-segment-id"><code>discovered_data.vswitch_segment_id</code></h3>

<dl>
<dt>ID of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_segment_id is a search-only field.</p></div>

#### discovered_data.vswitch_segment_id examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-segment-id">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_segment_id=%3Cdiscovered_data.vswitch_segment_id%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-segment-name">
<span id="discovered-data-vswitch-segment-name"></span><span id="fixedaddress-discovered-data-vswitch-segment-name"></span><span id="fixedaddress.discovered_data.vswitch_segment_name"></span>

<h3 id="field-discovered-data-vswitch-segment-name"><code>discovered_data.vswitch_segment_name</code></h3>

<dl>
<dt>Name of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vswitch_segment_name is a search-only field.</p></div>

#### discovered_data.vswitch_segment_name examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-segment-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_segment_name=%3Cdiscovered_data.vswitch_segment_name%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-segment-port-group">
<span id="discovered-data-vswitch-segment-port-group"></span><span id="fixedaddress-discovered-data-vswitch-segment-port-group"></span><span id="fixedaddress.discovered_data.vswitch_segment_port_group"></span>

<h3 id="field-discovered-data-vswitch-segment-port-group"><code>discovered_data.vswitch_segment_port_group</code></h3>

<dl>
<dt>Port group of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vswitch_segment_port_group is a search-only field.</p></div>

#### discovered_data.vswitch_segment_port_group examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-segment-port-group">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_segment_port_group=%3Cdiscovered_data.vswitch_segment_port_group%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-segment-type">
<span id="discovered-data-vswitch-segment-type"></span><span id="fixedaddress-discovered-data-vswitch-segment-type"></span><span id="fixedaddress.discovered_data.vswitch_segment_type"></span>

<h3 id="field-discovered-data-vswitch-segment-type"><code>discovered_data.vswitch_segment_type</code></h3>

<dl>
<dt>Type of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vswitch_segment_type is a search-only field.</p></div>

#### discovered_data.vswitch_segment_type examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-segment-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_segment_type=%3Cdiscovered_data.vswitch_segment_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-tep-dhcp-server">
<span id="discovered-data-vswitch-tep-dhcp-server"></span><span id="fixedaddress-discovered-data-vswitch-tep-dhcp-server"></span><span id="fixedaddress.discovered_data.vswitch_tep_dhcp_server"></span>

<h3 id="field-discovered-data-vswitch-tep-dhcp-server"><code>discovered_data.vswitch_tep_dhcp_server</code></h3>

<dl>
<dt>DHCP server of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vswitch_tep_dhcp_server is a search-only field.</p></div>

#### discovered_data.vswitch_tep_dhcp_server examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-tep-dhcp-server">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_tep_dhcp_server=%3Cdiscovered_data.vswitch_tep_dhcp_server%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-tep-ip">
<span id="discovered-data-vswitch-tep-ip"></span><span id="fixedaddress-discovered-data-vswitch-tep-ip"></span><span id="fixedaddress.discovered_data.vswitch_tep_ip"></span>

<h3 id="field-discovered-data-vswitch-tep-ip"><code>discovered_data.vswitch_tep_ip</code></h3>

<dl>
<dt>IP address of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vswitch_tep_ip is a search-only field.</p></div>

#### discovered_data.vswitch_tep_ip examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-tep-ip">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_tep_ip=%3Cdiscovered_data.vswitch_tep_ip%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-tep-multicast">
<span id="discovered-data-vswitch-tep-multicast"></span><span id="fixedaddress-discovered-data-vswitch-tep-multicast"></span><span id="fixedaddress.discovered_data.vswitch_tep_multicast"></span>

<h3 id="field-discovered-data-vswitch-tep-multicast"><code>discovered_data.vswitch_tep_multicast</code></h3>

<dl>
<dt>Muticast address of the virtual tunnel endpoint (VTEP) in the</dt><dd><p>virtual swtich.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vswitch_tep_multicast is a search-only field.</p></div>

#### discovered_data.vswitch_tep_multicast examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-tep-multicast">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_tep_multicast=%3Cdiscovered_data.vswitch_tep_multicast%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-tep-port-group">
<span id="discovered-data-vswitch-tep-port-group"></span><span id="fixedaddress-discovered-data-vswitch-tep-port-group"></span><span id="fixedaddress.discovered_data.vswitch_tep_port_group"></span>

<h3 id="field-discovered-data-vswitch-tep-port-group"><code>discovered_data.vswitch_tep_port_group</code></h3>

<dl>
<dt>Port group of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vswitch_tep_port_group is a search-only field.</p></div>

#### discovered_data.vswitch_tep_port_group examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-tep-port-group">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_tep_port_group=%3Cdiscovered_data.vswitch_tep_port_group%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-tep-type">
<span id="discovered-data-vswitch-tep-type"></span><span id="fixedaddress-discovered-data-vswitch-tep-type"></span><span id="fixedaddress.discovered_data.vswitch_tep_type"></span>

<h3 id="field-discovered-data-vswitch-tep-type"><code>discovered_data.vswitch_tep_type</code></h3>

<p>Type of virtual tunnel endpoint (VTEP) in the virtual switch.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vswitch_tep_type is a search-only field.</p></div>

#### discovered_data.vswitch_tep_type examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-tep-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_tep_type=%3Cdiscovered_data.vswitch_tep_type%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-tep-vlan">
<span id="discovered-data-vswitch-tep-vlan"></span><span id="fixedaddress-discovered-data-vswitch-tep-vlan"></span><span id="fixedaddress.discovered_data.vswitch_tep_vlan"></span>

<h3 id="field-discovered-data-vswitch-tep-vlan"><code>discovered_data.vswitch_tep_vlan</code></h3>

<dl>
<dt>VLAN of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | No |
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

<p>discovered_data.vswitch_tep_vlan is a search-only field.</p></div>

#### discovered_data.vswitch_tep_vlan examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-tep-vlan">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_tep_vlan=%3Cdiscovered_data.vswitch_tep_vlan%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovered-data-vswitch-type">
<span id="discovered-data-vswitch-type"></span><span id="fixedaddress-discovered-data-vswitch-type"></span><span id="fixedaddress.discovered_data.vswitch_type"></span>

<h3 id="field-discovered-data-vswitch-type"><code>discovered_data.vswitch_type</code></h3>

<p>Type of the virtual switch: standard or distributed.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>Distributed</p></li> <li><p>Standard</p></li> <li><p>Unknown</p></li> </ul> </dd> </dl> |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovered_data.vswitch_type is a search-only field.</p></div>

#### discovered_data.vswitch_type examples

<div class="field-examples" data-field-example="field-discovered-data-vswitch-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/fixedaddress?discovered_data.vswitch_type=%3Cdiscovered_data.vswitch_type%3E
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-231-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-231-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-231-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-231-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-231-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-231-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-231-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-231-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-231-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-231-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-231-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-231-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-231-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-231-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/fixedaddress?_return_fields=ipv4addr%2Cnetwork_view&_max_results=25"
```

</div>
<div id="tabs-231-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-231-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/fixedaddress?_return_fields=ipv4addr%2Cnetwork_view&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-231-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-231-python-tab" data-language="python">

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
    "fixedaddress",
    params={"_return_fields": "ipv4addr,network_view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-231-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-231-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/fixedaddress?_return_fields=ipv4addr%2Cnetwork_view&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-231-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-231-go-tab" data-language="go">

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

    object := newWAPIObject("fixedaddress", []string{"ipv4addr", "network_view"}, nil)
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
<div id="tabs-231-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-231-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/fixedaddress", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "ipv4addr,network_view"), ("_max_results", "25")])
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
<button id="tabs-232-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-232-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-232-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-232-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-232-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-232-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-232-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-232-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-232-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-232-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-232-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-232-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-232-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-232-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "agent_circuit_id": "<agent_circuit_id>",   "agent_remote_id": "<agent_remote_id>",   "dhcp_client_identifier": "<dhcp_client_identifier>",   "ipv4addr": "<ipv4addr>",   "mac": "<mac>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/fixedaddress"
```

</div>
<div id="tabs-232-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-232-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "agent_circuit_id": "<agent_circuit_id>",   "agent_remote_id": "<agent_remote_id>",   "dhcp_client_identifier": "<dhcp_client_identifier>",   "ipv4addr": "<ipv4addr>",   "mac": "<mac>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/fixedaddress"
```

</div>
<div id="tabs-232-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-232-python-tab" data-language="python">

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
  "agent_circuit_id": "<agent_circuit_id>",
  "agent_remote_id": "<agent_remote_id>",
  "dhcp_client_identifier": "<dhcp_client_identifier>",
  "ipv4addr": "<ipv4addr>",
  "mac": "<mac>"
}

# Create operations target the object collection endpoint.
response = wapi.post("fixedaddress", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-232-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-232-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "agent_circuit_id": "<agent_circuit_id>",
  "agent_remote_id": "<agent_remote_id>",
  "dhcp_client_identifier": "<dhcp_client_identifier>",
  "ipv4addr": "<ipv4addr>",
  "mac": "<mac>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/fixedaddress"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-232-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-232-go-tab" data-language="go">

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
  "agent_circuit_id": "<agent_circuit_id>",
  "agent_remote_id": "<agent_remote_id>",
  "dhcp_client_identifier": "<dhcp_client_identifier>",
  "ipv4addr": "<ipv4addr>",
  "mac": "<mac>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("fixedaddress", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-232-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-232-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/fixedaddress", host);
    let payload: Value = serde_json::from_str(r#"{
  "agent_circuit_id": "<agent_circuit_id>",
  "agent_remote_id": "<agent_remote_id>",
  "dhcp_client_identifier": "<dhcp_client_identifier>",
  "ipv4addr": "<ipv4addr>",
  "mac": "<mac>"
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
<button id="tabs-233-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-233-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-233-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-233-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-233-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-233-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-233-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-233-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-233-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-233-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-233-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-233-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-233-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-233-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "agent_circuit_id": "<agent_circuit_id>",   "agent_remote_id": "<agent_remote_id>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-233-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-233-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "agent_circuit_id": "<agent_circuit_id>",   "agent_remote_id": "<agent_remote_id>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-233-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-233-python-tab" data-language="python">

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
  "agent_circuit_id": "<agent_circuit_id>",
  "agent_remote_id": "<agent_remote_id>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-233-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-233-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "agent_circuit_id": "<agent_circuit_id>",
  "agent_remote_id": "<agent_remote_id>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-233-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-233-go-tab" data-language="go">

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
  "agent_circuit_id": "<agent_circuit_id>",
  "agent_remote_id": "<agent_remote_id>"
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
<div id="tabs-233-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-233-rust-tab" data-language="rust">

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
  "agent_circuit_id": "<agent_circuit_id>",
  "agent_remote_id": "<agent_remote_id>"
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
<button id="tabs-234-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-234-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-234-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-234-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-234-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-234-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-234-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-234-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-234-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-234-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-234-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-234-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-234-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-234-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-234-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-234-bash-tab" data-language="bash">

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
<div id="tabs-234-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-234-python-tab" data-language="python">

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
<div id="tabs-234-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-234-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-234-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-234-go-tab" data-language="go">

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
<div id="tabs-234-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-234-rust-tab" data-language="rust">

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
    "_ref": "fixedaddress/<object-reference>",
    "agent_circuit_id": "<agent_circuit_id>"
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
<tr class="row-even"><td><p>agent_circuit_id</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>agent_remote_id</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>allow_telnet</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>always_update_dns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>bootfile</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>bootserver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cli_credentials</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>client_identifier_prepend_zero</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>deny_bootp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>device_description</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>device_location</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>device_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>device_vendor</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>dhcp_client_identifier</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>discover_now_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_immediate_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_pxe_lease_time</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-even"><td><p>ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv4addr</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>is_invalid_mac</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>logic_filter_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mac</p></td>
<td><p>String</p></td>
<td><p>Y*</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>match_client</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ms_options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_server</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>nextserver</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>pxe_lease_time</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>reserved_interface</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>restart_if_needed</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>snmp3_credential</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>snmp_credential</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>template</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_bootfile</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_bootserver</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_cli_credentials</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_domainname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_deny_bootp</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ignore_dhcp_option_list_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_logic_filter_rules</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ms_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_nextserver</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_options</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_pxe_lease_time</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_snmp3_credential</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_snmp_credential</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
<p>* Required in some cases, see detailed field description above.</p>
</section>

<section id="search-only-fields-list">
<h2>Search-only Fields List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Field</p></th>
<th class="head"><p>Type</p></th>
<th class="head"><p>Search</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>discovered_data.ap_ip_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.ap_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.ap_ssid</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.bgp_as</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.bridge_domain</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.cisco_ise_endpoint_profile</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.cisco_ise_security_group</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.cisco_ise_session_state</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.cisco_ise_ssid</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.cmp_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.device_contact</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.device_location</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.device_model</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.device_port_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.device_port_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.device_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.device_vendor</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.discovered_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.discoverer</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.endpoint_groups</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.first_discovered</p></td>
<td><p>Timestamp</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.iprg_no</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.iprg_state</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.iprg_type</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.last_discovered</p></td>
<td><p>Timestamp</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.mac_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.mgmt_ip_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.netbios_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_contact</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_description</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_ip</p></td>
<td><p>String</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_location</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_model</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_port_description</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_port_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_port_number</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.network_component_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.network_component_vendor</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.open_ports</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.os</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.port_duplex</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.port_link_status</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.port_speed</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.port_status</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.port_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.port_vlan_description</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.port_vlan_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.port_vlan_number</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.task_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.tenant</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.v_adapter</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.v_cluster</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.v_datacenter</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.v_entity_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.v_entity_type</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.v_host</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.v_switch</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vlan_port_group</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmhost_ip_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmhost_mac_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmhost_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmhost_nic_names</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmhost_subnet_cidr</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmi_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmi_ip_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmi_is_public_address</p></td>
<td><p>Bool</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmi_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vmi_private_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vmi_tenant_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vport_conf_mode</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vport_conf_speed</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vport_link_status</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vport_mac_address</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vport_mode</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vport_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vport_speed</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vrf_description</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vrf_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vrf_rd</p></td>
<td><p>String</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_available_ports_count</p></td>
<td><p>Unsigned int</p></td>
<td><p>! &lt; = &gt;</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_ipv6_enabled</p></td>
<td><p>Bool</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_segment_id</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_segment_name</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_segment_port_group</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_segment_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_tep_dhcp_server</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_tep_ip</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_tep_multicast</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_tep_port_group</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_tep_type</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>discovered_data.vswitch_tep_vlan</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>discovered_data.vswitch_type</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
</tbody>
</table>
</section>
