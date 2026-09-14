---
layout: "layouts/object.njk"
title: "ipv6networkcontainer : DHCP IPv6NetworkContainer object."
objectName: "ipv6networkcontainer"
objectTitle: "DHCP IPv6NetworkContainer object"
description: "A network can contain child networks. The network that contains child networks is called a network container. This object encapsulates an IPv6 network container object."
sourcePath: "objects/ipv6networkcontainer.html"
permalink: "/reference/objects/ipv6networkcontainer/index.html"
---

<span id="module-ipv6networkcontainer"></span><span id="ipv6networkcontainer-dhcp-ipv6networkcontainer-object"></span>

## Object reference

<p>References to ipv6networkcontainer are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a nc object reference has the following components:</p>
<blockquote><ul>
<li><p>Address of the network container</p></li>
<li><p>CIDR for the network container</p></li>
<li><p>Name of the network view</p></li>
</ul>
</blockquote>
<p>Example: ipv6networkcontainer/5ldHdvcmskMTEuMC4:abcd%3A%3A/80/external</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/ipv6networkcontainer` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/ipv6networkcontainer` | Create operation against the object collection. Request body contains writable fields. |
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

## Required fields for create

- `network`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`auto_create_reversezone`](#field-auto-create-reversezone) | Bool. | Optional/conditional | No | Yes | No |
| [`cloud_info`](#field-cloud-info) | A/An <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`ddns_domainname`](#field-ddns-domainname) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`ddns_enable_option_fqdn`](#field-ddns-enable-option-fqdn) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_generate_hostname`](#field-ddns-generate-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_server_always_updates`](#field-ddns-server-always-updates) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_ttl`](#field-ddns-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`delete_reason`](#field-delete-reason) | String. | Optional/conditional | No | Yes | No |
| [`discover_now_status`](#field-discover-now-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>COMPLETE</p></li> <li><p>FAILED</p></li> <li><p>NONE</p></li> <li><p>PENDING</p></li> <li><p>RUNNING</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | No |
| [`discovery_basic_poll_settings`](#field-discovery-basic-poll-settings) | A/An <a href="/reference/structs/#struct-discovery-basicpollsettings">Basic Poll Settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`discovery_blackout_setting`](#field-discovery-blackout-setting) | A/An <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`discovery_engine_type`](#field-discovery-engine-type) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NETMRI</p></li> <li><p>NETWORK_INSIGHT</p></li> <li><p>NONE</p></li> <li><p>UNKNOWN</p></li> <li><p>VDISCOVERY</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
| [`discovery_member`](#field-discovery-member) | String. | Optional/conditional | Yes | Yes | No |
| [`domain_name_servers`](#field-domain-name-servers) | String array.</p> <p>This field allows +/- to be specified as part of the field name when updating the object that adds or removes the specified value(s) to the list. An error will be returned if you add already existing value(s) or if you remove non-existent values(s). Note that this is supported only if you use JSON to access the WAPI. | Optional/conditional | Yes | Yes | No |
| [`enable_ddns`](#field-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_discovery`](#field-enable-discovery) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_immediate_discovery`](#field-enable-immediate-discovery) | Bool. | Optional/conditional | No | Yes | No |
| [`endpoint_sources`](#field-endpoint-sources) | A/An <a href="#legacy-link">pxgrid:endpoint</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | No | No |
| [`extattrs`](#field-extattrs) | Extensible attributes.</p> <p>This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`federated_realms`](#field-federated-realms) | A/An <a href="/reference/structs/#struct-federatedrealm">Federated Realms</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`last_rir_registration_update_sent`](#field-last-rir-registration-update-sent) | Timestamp. | Optional/conditional | Yes | No | No |
| [`last_rir_registration_update_status`](#field-last-rir-registration-update-status) | String. | Optional/conditional | Yes | No | No |
| [`logic_filter_rules`](#field-logic-filter-rules) | A/An <a href="/reference/structs/#struct-logicfilterrule">Logic Filter rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`mgm_private`](#field-mgm-private) | Bool. | Optional/conditional | Yes | Yes | No |
| [`mgm_private_overridable`](#field-mgm-private-overridable) | Bool. | Optional/conditional | Yes | No | No |
| [`ms_ad_user_data`](#field-ms-ad-user-data) | A/An <a href="/reference/structs/#struct-msserver-aduser-data">Active Directory User Data</a> struct. | Optional/conditional | Yes | No | No |
| [`network`](#field-network) | <p>String.</p> <blockquote><blockquote><p>The field also supports automatic selection of the next available network with selected CIDR in the specified IPv6 network or network container. You can specify the IPv6 network or network container in the following ways:</p> <p>Using a IPv6 network or network container WAPI reference:</p> <ul> <li><p>func:nextavailablenetwork:&lt;reference&gt;,&lt;CIDR&gt;</p></li> </ul> <p>Using a IPv6 network lookup (if the view is not specified, the default view will be used):</p> <ul> <li><p>func:nextavailablenetwork:&lt;network&gt;[,&lt;network view&gt;],&lt;CIDR&gt;</p></li> </ul> <p>Scheduled and approval operations are not supported when using the automatic network selection.</p> <p>If you specify a network view for automatic network selection, you should also add a network_view field in the object to be inserted with the same network view because the network view for automatic network selection is not used for the actual object insertion.</p> <p>If the grid has multiple network views, it is recommended to specify the network view information in the input data when calling the next_available_network function and also specify the same network view for the actual object insertion.</p> <p>NOTE: Automatic selection is supported only for JSON and XML requests.</p> <p>Examples:</p> <ul> <li><p>func:nextavailablenetwork:ipv6network/ZG54dfgsrDFEFfsfsLzA:1000::/8/default,16</p></li> <li><p>func:nextavailablenetwork:1000::/8,16</p></li> <li><p>func:nextavailablenetwork:1000::/8,external,16</p></li> </ul> </blockquote> <p>This field can also be retrieved from a function call as part of an object insertion. The supported function calls for this field are:</p> <blockquote><ul> <li><p><a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-next-available-network">the next_available_network function call in object ipv6networkcontainer</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li> </ul> </blockquote> <p>To find out if the function can be called when _object_parameters matches multiple objects, see the function documentation.</p> <p>The default parameters are passed to the specified function call and can be overridden by passing different values for the same parameter in _parameters.</p> <p>To execute the function call, a dictionary must be set in this field with the following parameters:</p> <blockquote><table class="docutils align-default"> <colgroup> <col /> <col /> <col /> </colgroup> <thead> <tr class="row-odd"><th class="head"><p>Mandatory</p></th> <th class="head"><p>Name</p></th> <th class="head"><p>Comment</p></th> </tr> </thead> <tbody> <tr class="row-even"><td><p>Y</p></td> <td><p><strong>_object_function</strong></p></td> <td><p>The name of the function.</p></td> </tr> <tr class="row-odd"><td><p>Y</p></td> <td><p><strong>_result_field</strong></p></td> <td><p>The field in which the function returns its result.</p></td> </tr> <tr class="row-even"><td><p>See comment</p></td> <td><p><strong>_object</strong></p></td> <td><p>The WAPI object type on which the function calls. Either _object or _object_ref must be set.</p></td> </tr> <tr class="row-odd"><td><p>See comment</p></td> <td><p><strong>_object_ref</strong></p></td> <td><p>A WAPI object reference on which the function calls. Either _object or _object_ref must be set.</p></td> </tr> <tr class="row-even"><td><p>N</p></td> <td><p><strong>_parameters</strong></p></td> <td><p>The parameters to be passed to the function.</p></td> </tr> <tr class="row-odd"><td><p>See comment</p></td> <td><p><strong>_object_parameters</strong></p></td> <td><p>The parameters used for the object search, mandatory if _object is set.</p></td> </tr> </tbody> </table> </blockquote> <p>As part of the insertion, the object identified by _object and _object_parameters will be fetched, and the function identified by _object_function will be called with the parameters specified in _parameters. The result of this function will be retrieved and the field of this function specified in _result_field will be extracted and used as the value for this field.</p> <p>Note that if the function call returns a list, and the field requires a single value, the first value on the list will be used.</p> <p>The following example uses a value for the ‘next_available_ip’ field in the 9.0.0.0/8 network, excluding IP addresses 9.0.0.1 and 9.0.0.2:</p> <pre class="code-block"><code>{ &#39;_object_function&#39;: &#39;next_available_ip&#39;, &#39;_parameters&#39;: { &#39;exclude&#39;: [&#39;9.0.0.1&#39;, &#39;9.0.0.2&#39;], }, &#39;_result_field&#39;: &#39;ips&#39;, &#39;_object&#39;: &#39;network&#39;, &#39;_object_parameters&#39;: { &#39;network&#39;: &#39;9.0.0.0/8&#39;, &#39;network_view&#39;: &#39;newdefaultnv&#39;, } } </code></pre> <p>Note this function call might not be valid for this particular field, this is just an example.</p> </blockquote> | Required | Yes | Yes | Yes |
| [`network_container`](#field-network-container) | String. | Optional/conditional | Yes | No | Yes |
| [`network_view`](#field-network-view) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`options`](#field-options) | A/An <a href="/reference/structs/#struct-dhcpoption">DHCP option</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`port_control_blackout_setting`](#field-port-control-blackout-setting) | A/An <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`preferred_lifetime`](#field-preferred-lifetime) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`restart_if_needed`](#field-restart-if-needed) | Bool. | Optional/conditional | No | Yes | No |
| [`rir`](#field-rir) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NONE</p></li> <li><p>RIPE</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | No | Yes |
| [`rir_organization`](#field-rir-organization) | String.</p> <p>Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`rir_registration_action`](#field-rir-registration-action) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CREATE</p></li> <li><p>DELETE</p></li> <li><p>MODIFY</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> | Optional/conditional | No | Yes | No |
| [`rir_registration_status`](#field-rir-registration-status) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NOT_REGISTERED</p></li> <li><p>REGISTERED</p></li> </ul> </dd> </dl> | Optional/conditional | Yes | Yes | No |
| [`same_port_control_discovery_blackout`](#field-same-port-control-discovery-blackout) | Bool. | Optional/conditional | Yes | Yes | No |
| [`send_rir_request`](#field-send-rir-request) | Bool. | Optional/conditional | No | Yes | No |
| [`subscribe_settings`](#field-subscribe-settings) | A/An <a href="/reference/structs/#struct-ciscoise-subscribesetting">Cisco ISE subscribe settings struct</a> struct. | Optional/conditional | Yes | Yes | No |
| [`unmanaged`](#field-unmanaged) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`update_dns_on_lease_renewal`](#field-update-dns-on-lease-renewal) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_blackout_setting`](#field-use-blackout-setting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_domainname`](#field-use-ddns-domainname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_enable_option_fqdn`](#field-use-ddns-enable-option-fqdn) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_generate_hostname`](#field-use-ddns-generate-hostname) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_ttl`](#field-use-ddns-ttl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_discovery_basic_polling_settings`](#field-use-discovery-basic-polling-settings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_domain_name_servers`](#field-use-domain-name-servers) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_ddns`](#field-use-enable-ddns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_enable_discovery`](#field-use-enable-discovery) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_logic_filter_rules`](#field-use-logic-filter-rules) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_mgm_private`](#field-use-mgm-private) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_options`](#field-use-options) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_preferred_lifetime`](#field-use-preferred-lifetime) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_subscribe_settings`](#field-use-subscribe-settings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_update_dns_on_lease_renewal`](#field-use-update-dns-on-lease-renewal) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_valid_lifetime`](#field-use-valid-lifetime) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_zone_associations`](#field-use-zone-associations) | Bool. | Optional/conditional | Yes | Yes | No |
| [`utilization`](#field-utilization) | Unsigned integer. | Optional/conditional | Yes | No | No |
| [`valid_lifetime`](#field-valid-lifetime) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`zone_associations`](#field-zone-associations) | A/An <a href="/reference/structs/#struct-zoneassociation">Zone association</a> struct array. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-auto-create-reversezone">
<span id="auto-create-reversezone"></span><span id="ipv6networkcontainer-auto-create-reversezone"></span><span id="ipv6networkcontainer.auto_create_reversezone"></span>

<h3 id="field-auto-create-reversezone"><code>auto_create_reversezone</code></h3>

<p>This flag controls whether reverse zones are automatically created
when the network is added.</p>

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

<p>The auto_create_reversezone cannot be updated.</p>
<p>auto_create_reversezone is not readable.</p></div>

#### auto_create_reversezone examples

<div class="field-examples" data-field-example="field-auto-create-reversezone">

Request body example:

```json
{
  "auto_create_reversezone": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-info">
<span id="cloud-info"></span><span id="ipv6networkcontainer-cloud-info"></span><span id="ipv6networkcontainer.cloud_info"></span>

<h3 id="field-cloud-info"><code>cloud_info</code></h3>

<p>Structure containing all cloud API related information for this object.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### cloud_info examples

<div class="field-examples" data-field-example="field-cloud-info">

Request body example:

```json
{
  "cloud_info": {"value":"<cloud_info>"}
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "cloud_info": {"value":"<cloud_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="ipv6networkcontainer-comment"></span><span id="ipv6networkcontainer.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the network; maximum 256 characters.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The comment is part of the base object.</p></div>

#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6networkcontainer?comment=%3Ccomment%3E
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
  "_ref": "ipv6networkcontainer/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-domainname">
<span id="ddns-domainname"></span><span id="ipv6networkcontainer-ddns-domainname"></span><span id="ipv6networkcontainer.ddns_domainname"></span>

<h3 id="field-ddns-domainname"><code>ddns_domainname</code></h3>

<p>The dynamic DNS domain name the appliance uses specifically for
DDNS updates for this network container.</p>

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

<p>ddns_domainname is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-ddns-domainname">use_ddns_domainname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "ipv6networkcontainer/<object-reference>",
  "ddns_domainname": "<ddns_domainname>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-enable-option-fqdn">
<span id="ddns-enable-option-fqdn"></span><span id="ipv6networkcontainer-ddns-enable-option-fqdn"></span><span id="ipv6networkcontainer.ddns_enable_option_fqdn"></span>

<h3 id="field-ddns-enable-option-fqdn"><code>ddns_enable_option_fqdn</code></h3>

<p>Use this method to set or retrieve the ddns_enable_option_fqdn flag of
a DHCP IPv6 Network Container object. This method controls whether the
FQDN option sent by the client is to be used, or if the server can
automatically generate the FQDN.
This setting overrides the upper-level settings.</p>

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

<p>ddns_enable_option_fqdn is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-ddns-enable-option-fqdn">use_ddns_enable_option_fqdn</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_enable_option_fqdn examples

<div class="field-examples" data-field-example="field-ddns-enable-option-fqdn">

Request body example:

```json
{
  "ddns_enable_option_fqdn": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "ddns_enable_option_fqdn": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-generate-hostname">
<span id="ddns-generate-hostname"></span><span id="ipv6networkcontainer-ddns-generate-hostname"></span><span id="ipv6networkcontainer.ddns_generate_hostname"></span>

<h3 id="field-ddns-generate-hostname"><code>ddns_generate_hostname</code></h3>

<p>If this field is set to True, the DHCP server generates a hostname
and updates DNS with it when the DHCP client request
does not contain a hostname.</p>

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

<p>ddns_generate_hostname is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-ddns-generate-hostname">use_ddns_generate_hostname</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_generate_hostname examples

<div class="field-examples" data-field-example="field-ddns-generate-hostname">

Request body example:

```json
{
  "ddns_generate_hostname": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "ddns_generate_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-server-always-updates">
<span id="ddns-server-always-updates"></span><span id="ipv6networkcontainer-ddns-server-always-updates"></span><span id="ipv6networkcontainer.ddns_server_always_updates"></span>

<h3 id="field-ddns-server-always-updates"><code>ddns_server_always_updates</code></h3>

<p>This field controls whether the DHCP server is allowed to update DNS,
regardless of the DHCP client requests.
Note that changes for this field take effect only if
ddns_enable_option_fqdn is True.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ddns_server_always_updates examples

<div class="field-examples" data-field-example="field-ddns-server-always-updates">

Request body example:

```json
{
  "ddns_server_always_updates": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "ddns_server_always_updates": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-ttl">
<span id="ddns-ttl"></span><span id="ipv6networkcontainer-ddns-ttl"></span><span id="ipv6networkcontainer.ddns_ttl"></span>

<h3 id="field-ddns-ttl"><code>ddns_ttl</code></h3>

<p>The DNS update Time to Live (TTL) value of a DHCP network container
object.</p>
<p>The TTL is a <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a> that represents the duration, in seconds,
for which the update is cached. Zero indicates that the update is not
cached.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 0 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>0</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_ttl is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-ddns-ttl">use_ddns_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_ttl examples

<div class="field-examples" data-field-example="field-ddns-ttl">

Request body example:

```json
{
  "ddns_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "ddns_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-delete-reason">
<span id="delete-reason"></span><span id="ipv6networkcontainer-delete-reason"></span><span id="ipv6networkcontainer.delete_reason"></span>

<h3 id="field-delete-reason"><code>delete_reason</code></h3>

<p>The reason for deleting the RIR registration request.</p>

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

<p>delete_reason is not readable.</p></div>

#### delete_reason examples

<div class="field-examples" data-field-example="field-delete-reason">

Request body example:

```json
{
  "delete_reason": "<delete_reason>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discover-now-status">
<span id="discover-now-status"></span><span id="ipv6networkcontainer-discover-now-status"></span><span id="ipv6networkcontainer.discover_now_status"></span>

<h3 id="field-discover-now-status"><code>discover_now_status</code></h3>

<p>Discover now status for this network container.</p>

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
  "_ref": "ipv6networkcontainer/<object-reference>",
  "discover_now_status": "<discover_now_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-basic-poll-settings">
<span id="discovery-basic-poll-settings"></span><span id="ipv6networkcontainer-discovery-basic-poll-settings"></span><span id="ipv6networkcontainer.discovery_basic_poll_settings"></span>

<h3 id="field-discovery-basic-poll-settings"><code>discovery_basic_poll_settings</code></h3>

<p>The discovery basic poll settings for this network container.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-discovery-basicpollsettings">Basic Poll Settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;auto_arp_refresh_before_switch_port_polling&#39;: True,
&#39;cli_collection&#39;: True,
&#39;complete_ping_sweep&#39;: False,
&#39;credential_group&#39;: &#39;default&#39;,
&#39;device_profile&#39;: False,
&#39;netbios_scanning&#39;: False,
&#39;polling_frequency_modifier&#39;: &#39;1&#39;,
&#39;port_scanning&#39;: False,
&#39;smart_subnet_ping_sweep&#39;: False,
&#39;snmp_collection&#39;: True,
&#39;switch_port_data_collection_polling&#39;: &#39;PERIODIC&#39;,
&#39;switch_port_data_collection_polling_interval&#39;: 3600,
&#39;use_global_polling_frequency_modifier&#39;: True}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovery_basic_poll_settings is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-discovery-basic-polling-settings">use_discovery_basic_polling_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### discovery_basic_poll_settings examples

<div class="field-examples" data-field-example="field-discovery-basic-poll-settings">

Request body example:

```json
{
  "discovery_basic_poll_settings": {"value":"<discovery_basic_poll_settings>"}
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "discovery_basic_poll_settings": {"value":"<discovery_basic_poll_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-blackout-setting">
<span id="discovery-blackout-setting"></span><span id="ipv6networkcontainer-discovery-blackout-setting"></span><span id="ipv6networkcontainer.discovery_blackout_setting"></span>

<h3 id="field-discovery-blackout-setting"><code>discovery_blackout_setting</code></h3>

<p>The discovery blackout setting for this network container.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>discovery_blackout_setting is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### discovery_blackout_setting examples

<div class="field-examples" data-field-example="field-discovery-blackout-setting">

Request body example:

```json
{
  "discovery_blackout_setting": {"value":"<discovery_blackout_setting>"}
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "discovery_blackout_setting": {"value":"<discovery_blackout_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-engine-type">
<span id="discovery-engine-type"></span><span id="ipv6networkcontainer-discovery-engine-type"></span><span id="ipv6networkcontainer.discovery_engine_type"></span>

<h3 id="field-discovery-engine-type"><code>discovery_engine_type</code></h3>

<p>The network discovery engine type.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NETMRI</p></li> <li><p>NETWORK_INSIGHT</p></li> <li><p>NONE</p></li> <li><p>UNKNOWN</p></li> <li><p>VDISCOVERY</p></li> </ul> </dd> </dl> |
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

<p>The discovery_engine_type cannot be updated.</p>
<p>discovery_engine_type cannot be written.</p></div>

#### discovery_engine_type examples

<div class="field-examples" data-field-example="field-discovery-engine-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6networkcontainer?discovery_engine_type=%3Cdiscovery_engine_type%3E
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "discovery_engine_type": "<discovery_engine_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-member">
<span id="discovery-member"></span><span id="ipv6networkcontainer-discovery-member"></span><span id="ipv6networkcontainer.discovery_member"></span>

<h3 id="field-discovery-member"><code>discovery_member</code></h3>

<p>The member that will run discovery for this network
container.</p>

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

<p>discovery_member is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### discovery_member examples

<div class="field-examples" data-field-example="field-discovery-member">

Request body example:

```json
{
  "discovery_member": "<discovery_member>"
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "discovery_member": "<discovery_member>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-domain-name-servers">
<span id="domain-name-servers"></span><span id="ipv6networkcontainer-domain-name-servers"></span><span id="ipv6networkcontainer.domain_name_servers"></span>

<h3 id="field-domain-name-servers"><code>domain_name_servers</code></h3>

<p>Use this method to set or retrieve the dynamic DNS updates flag
of a DHCP IPv6 Network Container object. The DHCP server can send DDNS
updates to DNS servers in the same Grid and to external DNS servers.
This setting overrides the member level settings.</p>

| Attribute | Value |
|---|---|
| Type | String array.</p> <p>This field allows +/- to be specified as part of the field name when updating the object that adds or removes the specified value(s) to the list. An error will be returned if you add already existing value(s) or if you remove non-existent values(s). Note that this is supported only if you use JSON to access the WAPI. |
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

<p>domain_name_servers is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-domain-name-servers">use_domain_name_servers</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### domain_name_servers examples

<div class="field-examples" data-field-example="field-domain-name-servers">

Request body example:

```json
{
  "domain_name_servers": ["<domain_name_servers>"]
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "domain_name_servers": ["<domain_name_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-ddns">
<span id="enable-ddns"></span><span id="ipv6networkcontainer-enable-ddns"></span><span id="ipv6networkcontainer.enable_ddns"></span>

<h3 id="field-enable-ddns"><code>enable_ddns</code></h3>

<p>The dynamic DNS updates flag of a DHCP IPv6 network container object.
If set to True, the DHCP server sends DDNS updates to DNS servers in
the same Grid, and to external DNS servers.</p>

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

<p>enable_ddns is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-enable-ddns">use_enable_ddns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "ipv6networkcontainer/<object-reference>",
  "enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-discovery">
<span id="enable-discovery"></span><span id="ipv6networkcontainer-enable-discovery"></span><span id="ipv6networkcontainer.enable_discovery"></span>

<h3 id="field-enable-discovery"><code>enable_discovery</code></h3>

<p>Determines whether a discovery is enabled or not for this network
container. When this is set to False, the network container discovery
is disabled.</p>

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

<p>enable_discovery is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-enable-discovery">use_enable_discovery</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_discovery examples

<div class="field-examples" data-field-example="field-enable-discovery">

Request body example:

```json
{
  "enable_discovery": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "enable_discovery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-immediate-discovery">
<span id="enable-immediate-discovery"></span><span id="ipv6networkcontainer-enable-immediate-discovery"></span><span id="ipv6networkcontainer.enable_immediate_discovery"></span>

<h3 id="field-enable-immediate-discovery"><code>enable_immediate_discovery</code></h3>

<p>Determines if the discovery for the network container should be
immediately enabled.</p>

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

<section class="field-detail" aria-labelledby="field-endpoint-sources">
<span id="endpoint-sources"></span><span id="ipv6networkcontainer-endpoint-sources"></span><span id="ipv6networkcontainer.endpoint_sources"></span>

<h3 id="field-endpoint-sources"><code>endpoint_sources</code></h3>

<p>The endpoints that provides data for the DHCP IPv6 Network Container.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="#legacy-link">pxgrid:endpoint</a> object array.</p> <p>This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable/updateable | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The endpoint_sources cannot be updated.</p>
<p>endpoint_sources cannot be written.</p></div>

#### endpoint_sources examples

<div class="field-examples" data-field-example="field-endpoint-sources">

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "endpoint_sources": ["<endpoint_sources>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="ipv6networkcontainer-extattrs"></span><span id="ipv6networkcontainer.extattrs"></span>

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
GET https://<host>/wapi/v2.13.7/ipv6networkcontainer?extattrs=%3Cextattrs%3E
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
  "_ref": "ipv6networkcontainer/<object-reference>",
  "extattrs": "<extattrs>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-federated-realms">
<span id="federated-realms"></span><span id="ipv6networkcontainer-federated-realms"></span><span id="ipv6networkcontainer.federated_realms"></span>

<h3 id="field-federated-realms"><code>federated_realms</code></h3>

<p>This field contains the federated realms associated to this network container.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-federatedrealm">Federated Realms</a> struct array. |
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



#### federated_realms examples

<div class="field-examples" data-field-example="field-federated-realms">

Request body example:

```json
{
  "federated_realms": ["<federated_realms>"]
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "federated_realms": ["<federated_realms>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-rir-registration-update-sent">
<span id="last-rir-registration-update-sent"></span><span id="ipv6networkcontainer-last-rir-registration-update-sent"></span><span id="ipv6networkcontainer.last_rir_registration_update_sent"></span>

<h3 id="field-last-rir-registration-update-sent"><code>last_rir_registration_update_sent</code></h3>

<p>The timestamp when the last RIR registration update was sent.</p>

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

<p>The last_rir_registration_update_sent cannot be updated.</p>
<p>last_rir_registration_update_sent cannot be written.</p></div>

#### last_rir_registration_update_sent examples

<div class="field-examples" data-field-example="field-last-rir-registration-update-sent">

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "last_rir_registration_update_sent": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-rir-registration-update-status">
<span id="last-rir-registration-update-status"></span><span id="ipv6networkcontainer-last-rir-registration-update-status"></span><span id="ipv6networkcontainer.last_rir_registration_update_status"></span>

<h3 id="field-last-rir-registration-update-status"><code>last_rir_registration_update_status</code></h3>

<p>Last RIR registration update status.</p>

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

<p>The last_rir_registration_update_status cannot be updated.</p>
<p>last_rir_registration_update_status cannot be written.</p></div>

#### last_rir_registration_update_status examples

<div class="field-examples" data-field-example="field-last-rir-registration-update-status">

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "last_rir_registration_update_status": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-logic-filter-rules">
<span id="logic-filter-rules"></span><span id="ipv6networkcontainer-logic-filter-rules"></span><span id="ipv6networkcontainer.logic_filter_rules"></span>

<h3 id="field-logic-filter-rules"><code>logic_filter_rules</code></h3>

<p>This field contains the logic filters to be applied on the this network
container.</p>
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

<p>logic_filter_rules is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-logic-filter-rules">use_logic_filter_rules</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "ipv6networkcontainer/<object-reference>",
  "logic_filter_rules": ["<logic_filter_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgm-private">
<span id="mgm-private"></span><span id="ipv6networkcontainer-mgm-private"></span><span id="ipv6networkcontainer.mgm_private"></span>

<h3 id="field-mgm-private"><code>mgm_private</code></h3>

<p>This field controls whether this object is synchronized with the
Multi-Grid Master. If this field is set to True, objects are not
synchronized.</p>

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

<p>mgm_private is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-mgm-private">use_mgm_private</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### mgm_private examples

<div class="field-examples" data-field-example="field-mgm-private">

Request body example:

```json
{
  "mgm_private": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "mgm_private": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgm-private-overridable">
<span id="mgm-private-overridable"></span><span id="ipv6networkcontainer-mgm-private-overridable"></span><span id="ipv6networkcontainer.mgm_private_overridable"></span>

<h3 id="field-mgm-private-overridable"><code>mgm_private_overridable</code></h3>

<p>This field is assumed to be True unless filled by any conforming
objects, such as Network, IPv6 Network, Network Container, IPv6 Network
Container, and Network View. This value is set to False if mgm_private
is set to True in the parent object.</p>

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

<p>The mgm_private_overridable cannot be updated.</p>
<p>mgm_private_overridable cannot be written.</p></div>

#### mgm_private_overridable examples

<div class="field-examples" data-field-example="field-mgm-private-overridable">

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "mgm_private_overridable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ms-ad-user-data">
<span id="ms-ad-user-data"></span><span id="ipv6networkcontainer-ms-ad-user-data"></span><span id="ipv6networkcontainer.ms_ad_user_data"></span>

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
  "_ref": "ipv6networkcontainer/<object-reference>",
  "ms_ad_user_data": {"value":"<ms_ad_user_data>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network">
<span id="network"></span><span id="ipv6networkcontainer-network"></span><span id="ipv6networkcontainer.network"></span>

<h3 id="field-network"><code>network</code></h3>

<p>The network address in <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a>/<a href="/reference/glossary/#glossary-cidr">CIDR</a> format. For
regular expression searches, only the <a href="/reference/glossary/#glossary-ipv6addr">IPv6 Address</a> portion
is supported. Searches for the <a href="/reference/glossary/#glossary-cidr">CIDR</a> portion is always an
exact match.</p>
<p>For example, both network containers 16::0/28 and 26::0/24 are matched
by expression ‘.6’ and only 26::0/24 is matched by ‘.6/24’.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <blockquote><blockquote><p>The field also supports automatic selection of the next available network with selected CIDR in the specified IPv6 network or network container. You can specify the IPv6 network or network container in the following ways:</p> <p>Using a IPv6 network or network container WAPI reference:</p> <ul> <li><p>func:nextavailablenetwork:&lt;reference&gt;,&lt;CIDR&gt;</p></li> </ul> <p>Using a IPv6 network lookup (if the view is not specified, the default view will be used):</p> <ul> <li><p>func:nextavailablenetwork:&lt;network&gt;[,&lt;network view&gt;],&lt;CIDR&gt;</p></li> </ul> <p>Scheduled and approval operations are not supported when using the automatic network selection.</p> <p>If you specify a network view for automatic network selection, you should also add a network_view field in the object to be inserted with the same network view because the network view for automatic network selection is not used for the actual object insertion.</p> <p>If the grid has multiple network views, it is recommended to specify the network view information in the input data when calling the next_available_network function and also specify the same network view for the actual object insertion.</p> <p>NOTE: Automatic selection is supported only for JSON and XML requests.</p> <p>Examples:</p> <ul> <li><p>func:nextavailablenetwork:ipv6network/ZG54dfgsrDFEFfsfsLzA:1000::/8/default,16</p></li> <li><p>func:nextavailablenetwork:1000::/8,16</p></li> <li><p>func:nextavailablenetwork:1000::/8,external,16</p></li> </ul> </blockquote> <p>This field can also be retrieved from a function call as part of an object insertion. The supported function calls for this field are:</p> <blockquote><ul> <li><p><a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-next-available-network">the next_available_network function call in object ipv6networkcontainer</a> (default parameters: <strong>{‘num’: 1}</strong>)</p></li> </ul> </blockquote> <p>To find out if the function can be called when _object_parameters matches multiple objects, see the function documentation.</p> <p>The default parameters are passed to the specified function call and can be overridden by passing different values for the same parameter in _parameters.</p> <p>To execute the function call, a dictionary must be set in this field with the following parameters:</p> <blockquote><table class="docutils align-default"> <colgroup> <col /> <col /> <col /> </colgroup> <thead> <tr class="row-odd"><th class="head"><p>Mandatory</p></th> <th class="head"><p>Name</p></th> <th class="head"><p>Comment</p></th> </tr> </thead> <tbody> <tr class="row-even"><td><p>Y</p></td> <td><p><strong>_object_function</strong></p></td> <td><p>The name of the function.</p></td> </tr> <tr class="row-odd"><td><p>Y</p></td> <td><p><strong>_result_field</strong></p></td> <td><p>The field in which the function returns its result.</p></td> </tr> <tr class="row-even"><td><p>See comment</p></td> <td><p><strong>_object</strong></p></td> <td><p>The WAPI object type on which the function calls. Either _object or _object_ref must be set.</p></td> </tr> <tr class="row-odd"><td><p>See comment</p></td> <td><p><strong>_object_ref</strong></p></td> <td><p>A WAPI object reference on which the function calls. Either _object or _object_ref must be set.</p></td> </tr> <tr class="row-even"><td><p>N</p></td> <td><p><strong>_parameters</strong></p></td> <td><p>The parameters to be passed to the function.</p></td> </tr> <tr class="row-odd"><td><p>See comment</p></td> <td><p><strong>_object_parameters</strong></p></td> <td><p>The parameters used for the object search, mandatory if _object is set.</p></td> </tr> </tbody> </table> </blockquote> <p>As part of the insertion, the object identified by _object and _object_parameters will be fetched, and the function identified by _object_function will be called with the parameters specified in _parameters. The result of this function will be retrieved and the field of this function specified in _result_field will be extracted and used as the value for this field.</p> <p>Note that if the function call returns a list, and the field requires a single value, the first value on the list will be used.</p> <p>The following example uses a value for the ‘next_available_ip’ field in the 9.0.0.0/8 network, excluding IP addresses 9.0.0.1 and 9.0.0.2:</p> <pre class="code-block"><code>{ &#39;_object_function&#39;: &#39;next_available_ip&#39;, &#39;_parameters&#39;: { &#39;exclude&#39;: [&#39;9.0.0.1&#39;, &#39;9.0.0.2&#39;], }, &#39;_result_field&#39;: &#39;ips&#39;, &#39;_object&#39;: &#39;network&#39;, &#39;_object_parameters&#39;: { &#39;network&#39;: &#39;9.0.0.0/8&#39;, &#39;network_view&#39;: &#39;newdefaultnv&#39;, } } </code></pre> <p>Note this function call might not be valid for this particular field, this is just an example.</p> </blockquote> |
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

<p>The network is part of the base object.</p></div>

#### network examples

<div class="field-examples" data-field-example="field-network">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6networkcontainer?network=%3Cnetwork%3E
```

Request body example:

```json
{
  "network": ["<network>"]
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "network": ["<network>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-container">
<span id="network-container"></span><span id="ipv6networkcontainer-network-container"></span><span id="ipv6networkcontainer.network_container"></span>

<h3 id="field-network-container"><code>network_container</code></h3>

<p>The network container to which this network belongs, if any.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The network_container cannot be updated.</p>
<p>network_container cannot be written.</p></div>

#### network_container examples

<div class="field-examples" data-field-example="field-network-container">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6networkcontainer?network_container=%3Cnetwork_container%3E
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "network_container": "<network_container>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="ipv6networkcontainer-network-view"></span><span id="ipv6networkcontainer.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view in which this network resides.</p>

| Attribute | Value |
|---|---|
| Type | String.</p> <p>Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | The default DNS view |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default DNS view</em>.</p></div>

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
GET https://<host>/wapi/v2.13.7/ipv6networkcontainer?network_view=%3Cnetwork_view%3E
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
  "_ref": "ipv6networkcontainer/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-options">
<span id="options"></span><span id="ipv6networkcontainer-options"></span><span id="ipv6networkcontainer.options"></span>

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

<p>options is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-options">use_options</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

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
  "_ref": "ipv6networkcontainer/<object-reference>",
  "options": ["<options>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-port-control-blackout-setting">
<span id="port-control-blackout-setting"></span><span id="ipv6networkcontainer-port-control-blackout-setting"></span><span id="ipv6networkcontainer.port_control_blackout_setting"></span>

<h3 id="field-port-control-blackout-setting"><code>port_control_blackout_setting</code></h3>

<p>The port control blackout setting for this network container.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-properties-blackoutsetting">Blackout Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_blackout&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>port_control_blackout_setting is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### port_control_blackout_setting examples

<div class="field-examples" data-field-example="field-port-control-blackout-setting">

Request body example:

```json
{
  "port_control_blackout_setting": {"value":"<port_control_blackout_setting>"}
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "port_control_blackout_setting": {"value":"<port_control_blackout_setting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-preferred-lifetime">
<span id="preferred-lifetime"></span><span id="ipv6networkcontainer-preferred-lifetime"></span><span id="ipv6networkcontainer.preferred_lifetime"></span>

<h3 id="field-preferred-lifetime"><code>preferred_lifetime</code></h3>

<p>Use this method to set or retrieve the preferred lifetime
value of a DHCP IPv6 Network Container object.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 27000 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>27000</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>preferred_lifetime is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-preferred-lifetime">use_preferred_lifetime</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### preferred_lifetime examples

<div class="field-examples" data-field-example="field-preferred-lifetime">

Request body example:

```json
{
  "preferred_lifetime": 10
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "preferred_lifetime": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-restart-if-needed">
<span id="restart-if-needed"></span><span id="ipv6networkcontainer-restart-if-needed"></span><span id="ipv6networkcontainer.restart_if_needed"></span>

<h3 id="field-restart-if-needed"><code>restart_if_needed</code></h3>

<p>Restarts the member service.</p>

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

<section class="field-detail" aria-labelledby="field-rir">
<span id="rir"></span><span id="ipv6networkcontainer-rir"></span><span id="ipv6networkcontainer.rir"></span>

<h3 id="field-rir"><code>rir</code></h3>

<p>The registry (RIR) that allocated the IPv6 network container address
space.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NONE</p></li> <li><p>RIPE</p></li> </ul> </dd> </dl> |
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

<p>The rir cannot be updated.</p>
<p>rir cannot be written.</p></div>

#### rir examples

<div class="field-examples" data-field-example="field-rir">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6networkcontainer?rir=%3Crir%3E
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "rir": "<rir>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rir-organization">
<span id="rir-organization"></span><span id="ipv6networkcontainer-rir-organization"></span><span id="ipv6networkcontainer.rir_organization"></span>

<h3 id="field-rir-organization"><code>rir_organization</code></h3>

<p>The RIR organization associated with the IPv6 network container.</p>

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
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### rir_organization examples

<div class="field-examples" data-field-example="field-rir-organization">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6networkcontainer?rir_organization=%3Crir_organization%3E
```

Request body example:

```json
{
  "rir_organization": "<rir_organization>"
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "rir_organization": "<rir_organization>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rir-registration-action">
<span id="rir-registration-action"></span><span id="ipv6networkcontainer-rir-registration-action"></span><span id="ipv6networkcontainer.rir_registration_action"></span>

<h3 id="field-rir-registration-action"><code>rir_registration_action</code></h3>

<p>The RIR registration action.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>CREATE</p></li> <li><p>DELETE</p></li> <li><p>MODIFY</p></li> <li><p>NONE</p></li> </ul> </dd> </dl> |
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

<p>rir_registration_action is not readable.</p></div>

#### rir_registration_action examples

<div class="field-examples" data-field-example="field-rir-registration-action">

Request body example:

```json
{
  "rir_registration_action": "<rir_registration_action>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rir-registration-status">
<span id="rir-registration-status"></span><span id="ipv6networkcontainer-rir-registration-status"></span><span id="ipv6networkcontainer.rir_registration_status"></span>

<h3 id="field-rir-registration-status"><code>rir_registration_status</code></h3>

<p>The registration status of the IPv6 network container in RIR.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>NOT_REGISTERED</p></li> <li><p>REGISTERED</p></li> </ul> </dd> </dl> |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | NOT_REGISTERED |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NOT_REGISTERED</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### rir_registration_status examples

<div class="field-examples" data-field-example="field-rir-registration-status">

Request body example:

```json
{
  "rir_registration_status": "<rir_registration_status>"
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "rir_registration_status": "<rir_registration_status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-same-port-control-discovery-blackout">
<span id="same-port-control-discovery-blackout"></span><span id="ipv6networkcontainer-same-port-control-discovery-blackout"></span><span id="ipv6networkcontainer.same_port_control_discovery_blackout"></span>

<h3 id="field-same-port-control-discovery-blackout"><code>same_port_control_discovery_blackout</code></h3>

<p>If the field is set to True, the discovery blackout setting will be
used for port control blackout setting.</p>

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

<p>same_port_control_discovery_blackout is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-blackout-setting">use_blackout_setting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### same_port_control_discovery_blackout examples

<div class="field-examples" data-field-example="field-same-port-control-discovery-blackout">

Request body example:

```json
{
  "same_port_control_discovery_blackout": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "same_port_control_discovery_blackout": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-send-rir-request">
<span id="send-rir-request"></span><span id="ipv6networkcontainer-send-rir-request"></span><span id="ipv6networkcontainer.send_rir_request"></span>

<h3 id="field-send-rir-request"><code>send_rir_request</code></h3>

<p>Determines whether to send the RIR registration request.</p>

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

<p>send_rir_request is not readable.</p></div>

#### send_rir_request examples

<div class="field-examples" data-field-example="field-send-rir-request">

Request body example:

```json
{
  "send_rir_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-subscribe-settings">
<span id="subscribe-settings"></span><span id="ipv6networkcontainer-subscribe-settings"></span><span id="ipv6networkcontainer.subscribe_settings"></span>

<h3 id="field-subscribe-settings"><code>subscribe_settings</code></h3>

<p>The DHCP IPv6 Network Container Cisco ISE subscribe settings.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-ciscoise-subscribesetting">Cisco ISE subscribe settings struct</a> struct. |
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

<p>subscribe_settings is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-subscribe-settings">use_subscribe_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### subscribe_settings examples

<div class="field-examples" data-field-example="field-subscribe-settings">

Request body example:

```json
{
  "subscribe_settings": {"value":"<subscribe_settings>"}
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "subscribe_settings": {"value":"<subscribe_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-unmanaged">
<span id="unmanaged"></span><span id="ipv6networkcontainer-unmanaged"></span><span id="ipv6networkcontainer.unmanaged"></span>

<h3 id="field-unmanaged"><code>unmanaged</code></h3>

<p>Determines whether the network container is unmanaged or not.</p>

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



#### unmanaged examples

<div class="field-examples" data-field-example="field-unmanaged">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/ipv6networkcontainer?unmanaged=%3Cunmanaged%3E
```

Request body example:

```json
{
  "unmanaged": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "unmanaged": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-update-dns-on-lease-renewal">
<span id="update-dns-on-lease-renewal"></span><span id="ipv6networkcontainer-update-dns-on-lease-renewal"></span><span id="ipv6networkcontainer.update_dns_on_lease_renewal"></span>

<h3 id="field-update-dns-on-lease-renewal"><code>update_dns_on_lease_renewal</code></h3>

<p>This field controls whether the DHCP server updates DNS when a DHCP
lease is renewed.</p>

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

<p>update_dns_on_lease_renewal is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-update-dns-on-lease-renewal">use_update_dns_on_lease_renewal</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### update_dns_on_lease_renewal examples

<div class="field-examples" data-field-example="field-update-dns-on-lease-renewal">

Request body example:

```json
{
  "update_dns_on_lease_renewal": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "update_dns_on_lease_renewal": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-blackout-setting">
<span id="use-blackout-setting"></span><span id="ipv6networkcontainer-use-blackout-setting"></span><span id="ipv6networkcontainer.use_blackout_setting"></span>

<h3 id="field-use-blackout-setting"><code>use_blackout_setting</code></h3>

<p>Use flag for: discovery_blackout_setting
, port_control_blackout_setting, same_port_control_discovery_blackout</p>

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



#### use_blackout_setting examples

<div class="field-examples" data-field-example="field-use-blackout-setting">

Request body example:

```json
{
  "use_blackout_setting": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_blackout_setting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-domainname">
<span id="use-ddns-domainname"></span><span id="ipv6networkcontainer-use-ddns-domainname"></span><span id="ipv6networkcontainer.use_ddns_domainname"></span>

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
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_ddns_domainname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-enable-option-fqdn">
<span id="use-ddns-enable-option-fqdn"></span><span id="ipv6networkcontainer-use-ddns-enable-option-fqdn"></span><span id="ipv6networkcontainer.use_ddns_enable_option_fqdn"></span>

<h3 id="field-use-ddns-enable-option-fqdn"><code>use_ddns_enable_option_fqdn</code></h3>

<p>Use flag for: ddns_enable_option_fqdn</p>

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



#### use_ddns_enable_option_fqdn examples

<div class="field-examples" data-field-example="field-use-ddns-enable-option-fqdn">

Request body example:

```json
{
  "use_ddns_enable_option_fqdn": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_ddns_enable_option_fqdn": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-generate-hostname">
<span id="use-ddns-generate-hostname"></span><span id="ipv6networkcontainer-use-ddns-generate-hostname"></span><span id="ipv6networkcontainer.use_ddns_generate_hostname"></span>

<h3 id="field-use-ddns-generate-hostname"><code>use_ddns_generate_hostname</code></h3>

<p>Use flag for: ddns_generate_hostname</p>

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



#### use_ddns_generate_hostname examples

<div class="field-examples" data-field-example="field-use-ddns-generate-hostname">

Request body example:

```json
{
  "use_ddns_generate_hostname": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_ddns_generate_hostname": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-ttl">
<span id="use-ddns-ttl"></span><span id="ipv6networkcontainer-use-ddns-ttl"></span><span id="ipv6networkcontainer.use_ddns_ttl"></span>

<h3 id="field-use-ddns-ttl"><code>use_ddns_ttl</code></h3>

<p>Use flag for: ddns_ttl</p>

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



#### use_ddns_ttl examples

<div class="field-examples" data-field-example="field-use-ddns-ttl">

Request body example:

```json
{
  "use_ddns_ttl": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_ddns_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-discovery-basic-polling-settings">
<span id="use-discovery-basic-polling-settings"></span><span id="ipv6networkcontainer-use-discovery-basic-polling-settings"></span><span id="ipv6networkcontainer.use_discovery_basic_polling_settings"></span>

<h3 id="field-use-discovery-basic-polling-settings"><code>use_discovery_basic_polling_settings</code></h3>

<p>Use flag for: discovery_basic_poll_settings</p>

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



#### use_discovery_basic_polling_settings examples

<div class="field-examples" data-field-example="field-use-discovery-basic-polling-settings">

Request body example:

```json
{
  "use_discovery_basic_polling_settings": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_discovery_basic_polling_settings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-domain-name-servers">
<span id="use-domain-name-servers"></span><span id="ipv6networkcontainer-use-domain-name-servers"></span><span id="ipv6networkcontainer.use_domain_name_servers"></span>

<h3 id="field-use-domain-name-servers"><code>use_domain_name_servers</code></h3>

<p>Use flag for: domain_name_servers</p>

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



#### use_domain_name_servers examples

<div class="field-examples" data-field-example="field-use-domain-name-servers">

Request body example:

```json
{
  "use_domain_name_servers": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_domain_name_servers": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-ddns">
<span id="use-enable-ddns"></span><span id="ipv6networkcontainer-use-enable-ddns"></span><span id="ipv6networkcontainer.use_enable_ddns"></span>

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
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_enable_ddns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-enable-discovery">
<span id="use-enable-discovery"></span><span id="ipv6networkcontainer-use-enable-discovery"></span><span id="ipv6networkcontainer.use_enable_discovery"></span>

<h3 id="field-use-enable-discovery"><code>use_enable_discovery</code></h3>

<p>Use flag for: discovery_member
, enable_discovery</p>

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



#### use_enable_discovery examples

<div class="field-examples" data-field-example="field-use-enable-discovery">

Request body example:

```json
{
  "use_enable_discovery": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_enable_discovery": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-logic-filter-rules">
<span id="use-logic-filter-rules"></span><span id="ipv6networkcontainer-use-logic-filter-rules"></span><span id="ipv6networkcontainer.use_logic_filter_rules"></span>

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
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_logic_filter_rules": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-mgm-private">
<span id="use-mgm-private"></span><span id="ipv6networkcontainer-use-mgm-private"></span><span id="ipv6networkcontainer.use_mgm_private"></span>

<h3 id="field-use-mgm-private"><code>use_mgm_private</code></h3>

<p>Use flag for: mgm_private</p>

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



#### use_mgm_private examples

<div class="field-examples" data-field-example="field-use-mgm-private">

Request body example:

```json
{
  "use_mgm_private": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_mgm_private": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-options">
<span id="use-options"></span><span id="ipv6networkcontainer-use-options"></span><span id="ipv6networkcontainer.use_options"></span>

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
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_options": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-preferred-lifetime">
<span id="use-preferred-lifetime"></span><span id="ipv6networkcontainer-use-preferred-lifetime"></span><span id="ipv6networkcontainer.use_preferred_lifetime"></span>

<h3 id="field-use-preferred-lifetime"><code>use_preferred_lifetime</code></h3>

<p>Use flag for: preferred_lifetime</p>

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



#### use_preferred_lifetime examples

<div class="field-examples" data-field-example="field-use-preferred-lifetime">

Request body example:

```json
{
  "use_preferred_lifetime": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_preferred_lifetime": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-subscribe-settings">
<span id="use-subscribe-settings"></span><span id="ipv6networkcontainer-use-subscribe-settings"></span><span id="ipv6networkcontainer.use_subscribe_settings"></span>

<h3 id="field-use-subscribe-settings"><code>use_subscribe_settings</code></h3>

<p>Use flag for: subscribe_settings</p>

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



#### use_subscribe_settings examples

<div class="field-examples" data-field-example="field-use-subscribe-settings">

Request body example:

```json
{
  "use_subscribe_settings": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_subscribe_settings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-update-dns-on-lease-renewal">
<span id="use-update-dns-on-lease-renewal"></span><span id="ipv6networkcontainer-use-update-dns-on-lease-renewal"></span><span id="ipv6networkcontainer.use_update_dns_on_lease_renewal"></span>

<h3 id="field-use-update-dns-on-lease-renewal"><code>use_update_dns_on_lease_renewal</code></h3>

<p>Use flag for: update_dns_on_lease_renewal</p>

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



#### use_update_dns_on_lease_renewal examples

<div class="field-examples" data-field-example="field-use-update-dns-on-lease-renewal">

Request body example:

```json
{
  "use_update_dns_on_lease_renewal": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_update_dns_on_lease_renewal": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-valid-lifetime">
<span id="use-valid-lifetime"></span><span id="ipv6networkcontainer-use-valid-lifetime"></span><span id="ipv6networkcontainer.use_valid_lifetime"></span>

<h3 id="field-use-valid-lifetime"><code>use_valid_lifetime</code></h3>

<p>Use flag for: valid_lifetime</p>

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



#### use_valid_lifetime examples

<div class="field-examples" data-field-example="field-use-valid-lifetime">

Request body example:

```json
{
  "use_valid_lifetime": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_valid_lifetime": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-zone-associations">
<span id="use-zone-associations"></span><span id="ipv6networkcontainer-use-zone-associations"></span><span id="ipv6networkcontainer.use_zone_associations"></span>

<h3 id="field-use-zone-associations"><code>use_zone_associations</code></h3>

<p>Use flag for: zone_associations</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_zone_associations examples

<div class="field-examples" data-field-example="field-use-zone-associations">

Request body example:

```json
{
  "use_zone_associations": true
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "use_zone_associations": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-utilization">
<span id="utilization"></span><span id="ipv6networkcontainer-utilization"></span><span id="ipv6networkcontainer.utilization"></span>

<h3 id="field-utilization"><code>utilization</code></h3>

<p>The network container utilization in percentage.</p>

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

<p>The utilization cannot be updated.</p>
<p>utilization cannot be written.</p></div>

#### utilization examples

<div class="field-examples" data-field-example="field-utilization">

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "utilization": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-valid-lifetime">
<span id="valid-lifetime"></span><span id="ipv6networkcontainer-valid-lifetime"></span><span id="ipv6networkcontainer.valid_lifetime"></span>

<h3 id="field-valid-lifetime"><code>valid_lifetime</code></h3>

<p>Use this method to set or retrieve the valid lifetime
value of a DHCP IPv6 Network Container object.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable/updateable | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 43200 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>43200</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>valid_lifetime is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-valid-lifetime">use_valid_lifetime</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### valid_lifetime examples

<div class="field-examples" data-field-example="field-valid-lifetime">

Request body example:

```json
{
  "valid_lifetime": 10
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "valid_lifetime": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-zone-associations">
<span id="zone-associations"></span><span id="ipv6networkcontainer-zone-associations"></span><span id="ipv6networkcontainer.zone_associations"></span>

<h3 id="field-zone-associations"><code>zone_associations</code></h3>

<p>The list of zones associated with this network container.</p>

| Attribute | Value |
|---|---|
| Type | A/An <a href="/reference/structs/#struct-zoneassociation">Zone association</a> struct array. |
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

<p>zone_associations is associated with the field <a href="/reference/objects/ipv6networkcontainer/#ipv6networkcontainer-use-zone-associations">use_zone_associations</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### zone_associations examples

<div class="field-examples" data-field-example="field-zone-associations">

Request body example:

```json
{
  "zone_associations": ["<zone_associations>"]
}
```

Response field example:

```json
{
  "_ref": "ipv6networkcontainer/<object-reference>",
  "zone_associations": ["<zone_associations>"]
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="next-available-network">
<a id="ipv6networkcontainer-next-available-network"></a><h3>next_available_network</h3>
<p>This function will retrieve the next available network
in the network container.</p>
<p>This function supports multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>cidr</strong> ( Unsigned integer. )
The <a href="/reference/glossary/#glossary-cidr">CIDR</a> of the requested network(s). This is a required
parameter.</p>
<p><strong>exclude</strong> ( String array. )
An array of networks you want to exclude from the results.</p>
<p><strong>num</strong> ( Unsigned integer. )
The number of networks you are requesting.</p>
<p><strong>Output fields</strong></p>
<p><strong>networks</strong> ( String array. )
The requested network(s).</p>
</section>
</section>

## Delete arguments

Every documented legacy delete argument is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`remove_subnets`](#field-remove-subnets) | Bool. | Delete argument | No | No | No |

<section class="field-detail" aria-labelledby="field-remove-subnets">
<span id="remove-subnets"></span><span id="ipv6networkcontainer-remove-subnets"></span><span id="ipv6networkcontainer.remove_subnets"></span>

<h3 id="field-remove-subnets"><code>remove_subnets</code></h3>

<p>Remove subnets delete option. Determines whether all child objects
should be removed alongside with the IPv6 network container or
child objects should be assigned to another parental container.
By default child objects are deleted with this network container.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable/updateable | No |
| Searchable | No |






<div class="field-notes"><strong>Additional notes:</strong>

<p>remove_subnets is a delete argument.</p></div>

#### remove_subnets examples

<div class="field-examples" data-field-example="field-remove-subnets">

Delete argument example:

```text
DELETE https://<host>/wapi/v2.13.7/<object-reference>?remove_subnets=%3Cremove_subnets%3E
```

</div>

</section>

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-338-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-338-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-338-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-338-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-338-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-338-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-338-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-338-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-338-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-338-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-338-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-338-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-338-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-338-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6networkcontainer?_return_fields=comment%2Cnetwork%2Cnetwork_view&_max_results=25"
```

</div>
<div id="tabs-338-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-338-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6networkcontainer?_return_fields=comment%2Cnetwork%2Cnetwork_view&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-338-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-338-python-tab" data-language="python">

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
    "ipv6networkcontainer",
    params={"_return_fields": "comment,network,network_view", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-338-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-338-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/ipv6networkcontainer?_return_fields=comment%2Cnetwork%2Cnetwork_view&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-338-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-338-go-tab" data-language="go">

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

    object := newWAPIObject("ipv6networkcontainer", []string{"comment", "network", "network_view"}, nil)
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
<div id="tabs-338-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-338-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/ipv6networkcontainer", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,network,network_view"), ("_max_results", "25")])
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
<button id="tabs-339-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-339-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-339-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-339-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-339-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-339-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-339-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-339-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-339-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-339-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-339-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-339-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-339-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-339-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "network": "<network>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6networkcontainer"
```

</div>
<div id="tabs-339-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-339-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "network": "<network>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/ipv6networkcontainer"
```

</div>
<div id="tabs-339-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-339-python-tab" data-language="python">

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
  "network": "<network>"
}

# Create operations target the object collection endpoint.
response = wapi.post("ipv6networkcontainer", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-339-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-339-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "network": "<network>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/ipv6networkcontainer"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-339-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-339-go-tab" data-language="go">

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
  "network": "<network>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("ipv6networkcontainer", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-339-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-339-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/ipv6networkcontainer", host);
    let payload: Value = serde_json::from_str(r#"{
  "network": "<network>"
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
<button id="tabs-340-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-340-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-340-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-340-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-340-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-340-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-340-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-340-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-340-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-340-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-340-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-340-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-340-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-340-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "auto_create_reversezone": true,   "cloud_info": {"value":"<cloud_info>"} }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-340-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-340-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "auto_create_reversezone": true,   "cloud_info": {"value":"<cloud_info>"} }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-340-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-340-python-tab" data-language="python">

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
  "auto_create_reversezone": True,
  "cloud_info": {"value":"<cloud_info>"}
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-340-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-340-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "auto_create_reversezone": true,
  "cloud_info": {"value":"<cloud_info>"}
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-340-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-340-go-tab" data-language="go">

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
  "auto_create_reversezone": true,
  "cloud_info": {"value":"<cloud_info>"}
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
<div id="tabs-340-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-340-rust-tab" data-language="rust">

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
  "auto_create_reversezone": true,
  "cloud_info": {"value":"<cloud_info>"}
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
<button id="tabs-341-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-341-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-341-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-341-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-341-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-341-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-341-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-341-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-341-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-341-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-341-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-341-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-341-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-341-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-341-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-341-bash-tab" data-language="bash">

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
<div id="tabs-341-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-341-python-tab" data-language="python">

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
<div id="tabs-341-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-341-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-341-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-341-go-tab" data-language="go">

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
<div id="tabs-341-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-341-rust-tab" data-language="rust">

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
    "_ref": "ipv6networkcontainer/<object-reference>",
    "cloud_info": {"value":"<cloud_info>"}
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
<tr class="row-even"><td><p>auto_create_reversezone</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>comment</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_domainname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_enable_option_fqdn</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_server_always_updates</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>delete_reason</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discover_now_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>discovery_basic_poll_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovery_blackout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>discovery_engine_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>discovery_member</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>domain_name_servers</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_discovery</p></td>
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
<tr class="row-even"><td><p>endpoint_sources</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-even"><td><p>federated_realms</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_rir_registration_update_sent</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_rir_registration_update_status</p></td>
<td><p>String</p></td>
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
<tr class="row-even"><td><p>mgm_private</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mgm_private_overridable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ms_ad_user_data</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>network_container</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>options</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>port_control_blackout_setting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>preferred_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>restart_if_needed</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rir</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>rir_organization</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>rir_registration_action</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rir_registration_status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>same_port_control_discovery_blackout</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>send_rir_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>subscribe_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>unmanaged</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_blackout_setting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_domainname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_enable_option_fqdn</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_generate_hostname</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_discovery_basic_polling_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_domain_name_servers</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_enable_ddns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_enable_discovery</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_logic_filter_rules</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_mgm_private</p></td>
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
<tr class="row-odd"><td><p>use_preferred_lifetime</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_subscribe_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_update_dns_on_lease_renewal</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_valid_lifetime</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_zone_associations</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>utilization</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>valid_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>zone_associations</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>

<section id="delete-arguments-list">
<h2>Delete Arguments List</h2>
<table class="docutils align-default">
<colgroup>
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Argument</p></th>
<th class="head"><p>Type</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>remove_subnets</p></td>
<td><p>Bool</p></td>
</tr>
</tbody>
</table>
</section>
