---
layout: "layouts/object.njk"
title: "search : Search object."
objectName: "search"
objectTitle: "Search object"
description: "The search object is used to perform global searches for multiple object types in the database. This object contains only search parameters and returns objects that match the search criteria. The returned objects are base objects for the respective object types."
sourcePath: "objects/search.html"
permalink: "/reference/objects/search/index.html"
---

<span id="module-search"></span><span id="search-search-object"></span>

## Object reference

<p><strong>search</strong> objects are search only and will not be returned.
They can not be referenced.</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/search` | Collection query. Returns matching objects; request body is not used. |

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
<li><p>Global search (searches via <a href="/reference/objects/search/#">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Search-only fields

Every documented legacy search-only field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
| [`address`](#field-address) | String. | Search-only | No | No | Yes |
| [`duid`](#field-duid) | String. | Search-only | No | No | Yes |
| [`fqdn`](#field-fqdn) | String. | Search-only | No | No | Yes |
| [`mac_address`](#field-mac-address) | String. | Search-only | No | No | Yes |
| [`objtype`](#field-objtype) | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>All</p></li> <li><p>AllNetwork</p></li> <li><p>AllZone</p></li> <li><p>IPAMObjects</p></li> <li><p>ad_auth_service</p></li> <li><p>admingroup</p></li> <li><p>adminrole</p></li> <li><p>adminuser</p></li> <li><p>allendpoints</p></li> <li><p>allnsgroup</p></li> <li><p>approvalworkflow</p></li> <li><p>awsrte53taskgroup</p></li> <li><p>awsuser</p></li> <li><p>azurednstaskgroup</p></li> <li><p>azureuser</p></li> <li><p>bulkhost</p></li> <li><p>certificate:authservice</p></li> <li><p>ciscoise:notificationrule</p></li> <li><p>datacollectioncluster</p></li> <li><p>dhcpfailover</p></li> <li><p>dhcpoptionspace</p></li> <li><p>discovery:device</p></li> <li><p>discovery:deviceinterface</p></li> <li><p>discovery:memberproperties</p></li> <li><p>dns64group</p></li> <li><p>dtc:lbdn</p></li> <li><p>dtc:monitor:http</p></li> <li><p>dtc:monitor:icmp</p></li> <li><p>dtc:monitor:pdp</p></li> <li><p>dtc:monitor:sip</p></li> <li><p>dtc:monitor:snmp</p></li> <li><p>dtc:monitor:tcp</p></li> <li><p>dtc:pool</p></li> <li><p>dtc:server</p></li> <li><p>dtc:topology</p></li> <li><p>filterfingerprint</p></li> <li><p>filtermac</p></li> <li><p>filternac</p></li> <li><p>filteroption</p></li> <li><p>filterrelayagent</p></li> <li><p>fingerprint</p></li> <li><p>fixedaddress</p></li> <li><p>fixedaddresstemplate</p></li> <li><p>ftpuser</p></li> <li><p>gcpdnstaskgroup</p></li> <li><p>gcpuser</p></li> <li><p>gmcschedule</p></li> <li><p>grid:dhcpproperties</p></li> <li><p>grid:dns</p></li> <li><p>grid:filedistribution</p></li> <li><p>grid:servicerestart:group</p></li> <li><p>grid:threatinsight</p></li> <li><p>ipv6dhcpoptionspace</p></li> <li><p>ipv6filteroption</p></li> <li><p>ipv6fixedaddress</p></li> <li><p>ipv6fixedaddresstemplate</p></li> <li><p>ipv6network</p></li> <li><p>ipv6networkcontainer</p></li> <li><p>ipv6networktemplate</p></li> <li><p>ipv6range</p></li> <li><p>ipv6rangetemplate</p></li> <li><p>ipv6sharednetwork</p></li> <li><p>kerberoskey</p></li> <li><p>ldap_auth_service</p></li> <li><p>lease</p></li> <li><p>macfilteraddress</p></li> <li><p>mastergrid</p></li> <li><p>member</p></li> <li><p>member:dhcpproperties</p></li> <li><p>member:dns</p></li> <li><p>member:filedistribution</p></li> <li><p>member:threatprotection</p></li> <li><p>mgm:allrecords</p></li> <li><p>mgm:dhcpobjects</p></li> <li><p>mgm:discovery_data</p></li> <li><p>mgm:dnsview</p></li> <li><p>mgm:exclude</p></li> <li><p>mgm:grid</p></li> <li><p>mgm:host</p></li> <li><p>mgm:lease</p></li> <li><p>mgm:member</p></li> <li><p>mgm:network</p></li> <li><p>mgm:networkview</p></li> <li><p>mgm:zone</p></li> <li><p>msserver</p></li> <li><p>msserver:adsites:domain</p></li> <li><p>msserver:adsites:site</p></li> <li><p>msserver:dhcp</p></li> <li><p>msserver:dns</p></li> <li><p>mssuperscope</p></li> <li><p>multiregions</p></li> <li><p>namedacl</p></li> <li><p>natgroup</p></li> <li><p>network</p></li> <li><p>networkcontainer</p></li> <li><p>networktemplate</p></li> <li><p>networkuser</p></li> <li><p>networkview</p></li> <li><p>notification:rule</p></li> <li><p>nsgroup</p></li> <li><p>nsgroup:delegation</p></li> <li><p>nsgroup:forwardingmember</p></li> <li><p>nsgroup:forwardstubserver</p></li> <li><p>nsgroup:stubmember</p></li> <li><p>parentalcontrol:avp</p></li> <li><p>parentalcontrol:subscribersite</p></li> <li><p>radius:authservice</p></li> <li><p>range</p></li> <li><p>rangetemplate</p></li> <li><p>record:a</p></li> <li><p>record:aaaa</p></li> <li><p>record:alias</p></li> <li><p>record:caa</p></li> <li><p>record:cname</p></li> <li><p>record:dhcid</p></li> <li><p>record:dname</p></li> <li><p>record:dnskey</p></li> <li><p>record:ds</p></li> <li><p>record:host</p></li> <li><p>record:host_ipv4addr</p></li> <li><p>record:host_ipv6addr</p></li> <li><p>record:https</p></li> <li><p>record:mx</p></li> <li><p>record:naptr</p></li> <li><p>record:ns</p></li> <li><p>record:nsec</p></li> <li><p>record:nsec3param</p></li> <li><p>record:ptr</p></li> <li><p>record:rpz:a</p></li> <li><p>record:rpz:a:ipaddress</p></li> <li><p>record:rpz:aaaa</p></li> <li><p>record:rpz:aaaa:ipaddress</p></li> <li><p>record:rpz:cname</p></li> <li><p>record:rpz:cname:clientipaddress</p></li> <li><p>record:rpz:cname:clientipaddressdn</p></li> <li><p>record:rpz:cname:ipaddress</p></li> <li><p>record:rpz:cname:ipaddressdn</p></li> <li><p>record:rpz:https</p></li> <li><p>record:rpz:mx</p></li> <li><p>record:rpz:naptr</p></li> <li><p>record:rpz:ptr</p></li> <li><p>record:rpz:srv</p></li> <li><p>record:rpz:svcb</p></li> <li><p>record:rpz:txt</p></li> <li><p>record:rrsig</p></li> <li><p>record:srv</p></li> <li><p>record:svcb</p></li> <li><p>record:tlsa</p></li> <li><p>record:txt</p></li> <li><p>record:unknown</p></li> <li><p>rir:organization</p></li> <li><p>roaminghost</p></li> <li><p>ruleset</p></li> <li><p>saml:authservice</p></li> <li><p>sharednetwork</p></li> <li><p>sharedrecord:a</p></li> <li><p>sharedrecord:aaaa</p></li> <li><p>sharedrecord:cname</p></li> <li><p>sharedrecord:mx</p></li> <li><p>sharedrecord:srv</p></li> <li><p>sharedrecord:txt</p></li> <li><p>sharedrecordgroup</p></li> <li><p>snmpuser</p></li> <li><p>superhost</p></li> <li><p>tacacsplus:authservice</p></li> <li><p>tftpfiledir</p></li> <li><p>threatinsight:insight_allowlist</p></li> <li><p>threatinsight:moduleset</p></li> <li><p>threatprotection:profile</p></li> <li><p>upgradegroup</p></li> <li><p>vdiscoverytask</p></li> <li><p>view</p></li> <li><p>vlan</p></li> <li><p>vlanrange</p></li> <li><p>vlanview</p></li> </ul> </dd> </dl> | Search-only | No | No | Yes |
| [`search_string`](#field-search-string) | String. | Search-only | No | No | Yes |

<section class="field-detail" aria-labelledby="field-address">
<span id="address"></span><span id="search-address"></span><span id="search.address"></span>

<h3 id="field-address"><code>address</code></h3>

<p>IP address is used as the search criterion.</p>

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

<p>address is a search-only field.</p></div>

#### address examples

<div class="field-examples" data-field-example="field-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/search?address=%3Caddress%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-duid">
<span id="duid"></span><span id="search-duid"></span><span id="search.duid"></span>

<h3 id="field-duid"><code>duid</code></h3>

<p>DUID is used as the search criterion.</p>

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

<p>duid is a search-only field.</p></div>

#### duid examples

<div class="field-examples" data-field-example="field-duid">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/search?duid=%3Cduid%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fqdn">
<span id="fqdn"></span><span id="search-fqdn"></span><span id="search.fqdn"></span>

<h3 id="field-fqdn"><code>fqdn</code></h3>

<p>FQDN is used as the search criterion. Note that the following special characters
‘{}’, ‘[]’, ‘()’, and ‘+’ are not supported in the regular expression
for an FQDN pattern search.</p>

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
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>fqdn is a search-only field.</p></div>

#### fqdn examples

<div class="field-examples" data-field-example="field-fqdn">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/search?fqdn=%3Cfqdn%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mac-address">
<span id="mac-address"></span><span id="search-mac-address"></span><span id="search.mac_address"></span>

<h3 id="field-mac-address"><code>mac_address</code></h3>

<p>MAC address is used as the search criterion.</p>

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

<p>mac_address is a search-only field.</p></div>

#### mac_address examples

<div class="field-examples" data-field-example="field-mac-address">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/search?mac_address=%3Cmac_address%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-objtype">
<span id="objtype"></span><span id="search-objtype"></span><span id="search.objtype"></span>

<h3 id="field-objtype"><code>objtype</code></h3>

<p>Type of object to search for. If not specified, all object
types will be searched.</p>

| Attribute | Value |
|---|---|
| Type | <p>String.</p> <dl> <dt>Valid values are:</dt><dd><ul> <li><p>All</p></li> <li><p>AllNetwork</p></li> <li><p>AllZone</p></li> <li><p>IPAMObjects</p></li> <li><p>ad_auth_service</p></li> <li><p>admingroup</p></li> <li><p>adminrole</p></li> <li><p>adminuser</p></li> <li><p>allendpoints</p></li> <li><p>allnsgroup</p></li> <li><p>approvalworkflow</p></li> <li><p>awsrte53taskgroup</p></li> <li><p>awsuser</p></li> <li><p>azurednstaskgroup</p></li> <li><p>azureuser</p></li> <li><p>bulkhost</p></li> <li><p>certificate:authservice</p></li> <li><p>ciscoise:notificationrule</p></li> <li><p>datacollectioncluster</p></li> <li><p>dhcpfailover</p></li> <li><p>dhcpoptionspace</p></li> <li><p>discovery:device</p></li> <li><p>discovery:deviceinterface</p></li> <li><p>discovery:memberproperties</p></li> <li><p>dns64group</p></li> <li><p>dtc:lbdn</p></li> <li><p>dtc:monitor:http</p></li> <li><p>dtc:monitor:icmp</p></li> <li><p>dtc:monitor:pdp</p></li> <li><p>dtc:monitor:sip</p></li> <li><p>dtc:monitor:snmp</p></li> <li><p>dtc:monitor:tcp</p></li> <li><p>dtc:pool</p></li> <li><p>dtc:server</p></li> <li><p>dtc:topology</p></li> <li><p>filterfingerprint</p></li> <li><p>filtermac</p></li> <li><p>filternac</p></li> <li><p>filteroption</p></li> <li><p>filterrelayagent</p></li> <li><p>fingerprint</p></li> <li><p>fixedaddress</p></li> <li><p>fixedaddresstemplate</p></li> <li><p>ftpuser</p></li> <li><p>gcpdnstaskgroup</p></li> <li><p>gcpuser</p></li> <li><p>gmcschedule</p></li> <li><p>grid:dhcpproperties</p></li> <li><p>grid:dns</p></li> <li><p>grid:filedistribution</p></li> <li><p>grid:servicerestart:group</p></li> <li><p>grid:threatinsight</p></li> <li><p>ipv6dhcpoptionspace</p></li> <li><p>ipv6filteroption</p></li> <li><p>ipv6fixedaddress</p></li> <li><p>ipv6fixedaddresstemplate</p></li> <li><p>ipv6network</p></li> <li><p>ipv6networkcontainer</p></li> <li><p>ipv6networktemplate</p></li> <li><p>ipv6range</p></li> <li><p>ipv6rangetemplate</p></li> <li><p>ipv6sharednetwork</p></li> <li><p>kerberoskey</p></li> <li><p>ldap_auth_service</p></li> <li><p>lease</p></li> <li><p>macfilteraddress</p></li> <li><p>mastergrid</p></li> <li><p>member</p></li> <li><p>member:dhcpproperties</p></li> <li><p>member:dns</p></li> <li><p>member:filedistribution</p></li> <li><p>member:threatprotection</p></li> <li><p>mgm:allrecords</p></li> <li><p>mgm:dhcpobjects</p></li> <li><p>mgm:discovery_data</p></li> <li><p>mgm:dnsview</p></li> <li><p>mgm:exclude</p></li> <li><p>mgm:grid</p></li> <li><p>mgm:host</p></li> <li><p>mgm:lease</p></li> <li><p>mgm:member</p></li> <li><p>mgm:network</p></li> <li><p>mgm:networkview</p></li> <li><p>mgm:zone</p></li> <li><p>msserver</p></li> <li><p>msserver:adsites:domain</p></li> <li><p>msserver:adsites:site</p></li> <li><p>msserver:dhcp</p></li> <li><p>msserver:dns</p></li> <li><p>mssuperscope</p></li> <li><p>multiregions</p></li> <li><p>namedacl</p></li> <li><p>natgroup</p></li> <li><p>network</p></li> <li><p>networkcontainer</p></li> <li><p>networktemplate</p></li> <li><p>networkuser</p></li> <li><p>networkview</p></li> <li><p>notification:rule</p></li> <li><p>nsgroup</p></li> <li><p>nsgroup:delegation</p></li> <li><p>nsgroup:forwardingmember</p></li> <li><p>nsgroup:forwardstubserver</p></li> <li><p>nsgroup:stubmember</p></li> <li><p>parentalcontrol:avp</p></li> <li><p>parentalcontrol:subscribersite</p></li> <li><p>radius:authservice</p></li> <li><p>range</p></li> <li><p>rangetemplate</p></li> <li><p>record:a</p></li> <li><p>record:aaaa</p></li> <li><p>record:alias</p></li> <li><p>record:caa</p></li> <li><p>record:cname</p></li> <li><p>record:dhcid</p></li> <li><p>record:dname</p></li> <li><p>record:dnskey</p></li> <li><p>record:ds</p></li> <li><p>record:host</p></li> <li><p>record:host_ipv4addr</p></li> <li><p>record:host_ipv6addr</p></li> <li><p>record:https</p></li> <li><p>record:mx</p></li> <li><p>record:naptr</p></li> <li><p>record:ns</p></li> <li><p>record:nsec</p></li> <li><p>record:nsec3param</p></li> <li><p>record:ptr</p></li> <li><p>record:rpz:a</p></li> <li><p>record:rpz:a:ipaddress</p></li> <li><p>record:rpz:aaaa</p></li> <li><p>record:rpz:aaaa:ipaddress</p></li> <li><p>record:rpz:cname</p></li> <li><p>record:rpz:cname:clientipaddress</p></li> <li><p>record:rpz:cname:clientipaddressdn</p></li> <li><p>record:rpz:cname:ipaddress</p></li> <li><p>record:rpz:cname:ipaddressdn</p></li> <li><p>record:rpz:https</p></li> <li><p>record:rpz:mx</p></li> <li><p>record:rpz:naptr</p></li> <li><p>record:rpz:ptr</p></li> <li><p>record:rpz:srv</p></li> <li><p>record:rpz:svcb</p></li> <li><p>record:rpz:txt</p></li> <li><p>record:rrsig</p></li> <li><p>record:srv</p></li> <li><p>record:svcb</p></li> <li><p>record:tlsa</p></li> <li><p>record:txt</p></li> <li><p>record:unknown</p></li> <li><p>rir:organization</p></li> <li><p>roaminghost</p></li> <li><p>ruleset</p></li> <li><p>saml:authservice</p></li> <li><p>sharednetwork</p></li> <li><p>sharedrecord:a</p></li> <li><p>sharedrecord:aaaa</p></li> <li><p>sharedrecord:cname</p></li> <li><p>sharedrecord:mx</p></li> <li><p>sharedrecord:srv</p></li> <li><p>sharedrecord:txt</p></li> <li><p>sharedrecordgroup</p></li> <li><p>snmpuser</p></li> <li><p>superhost</p></li> <li><p>tacacsplus:authservice</p></li> <li><p>tftpfiledir</p></li> <li><p>threatinsight:insight_allowlist</p></li> <li><p>threatinsight:moduleset</p></li> <li><p>threatprotection:profile</p></li> <li><p>upgradegroup</p></li> <li><p>vdiscoverytask</p></li> <li><p>view</p></li> <li><p>vlan</p></li> <li><p>vlanrange</p></li> <li><p>vlanview</p></li> </ul> </dd> </dl> |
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

<p>objtype is a search-only field.</p></div>

#### objtype examples

<div class="field-examples" data-field-example="field-objtype">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/search?objtype=%3Cobjtype%3E
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-search-string">
<span id="search-string"></span><span id="search-search-string"></span><span id="search.search_string"></span>

<h3 id="field-search-string"><code>search_string</code></h3>

<p>Pattern to search for. In most cases, using regular expression (~=)
will be the preferred method. Using equal match (=) matches only
complete, not partial, fields.</p>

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

<p>search_string is a search-only field.</p></div>

#### search_string examples

<div class="field-examples" data-field-example="field-search-string">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/search?search_string=%3Csearch_string%3E
```

</div>

</section>

## Fields

The legacy reference does not document object member fields for this object.

## Examples

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-698-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-698-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-698-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-698-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-698-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-698-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-698-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-698-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-698-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-698-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-698-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-698-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-698-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-698-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/search?_return_fields=_ref&_max_results=25"
```

</div>
<div id="tabs-698-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-698-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/search?_return_fields=_ref&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-698-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-698-python-tab" data-language="python">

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
    "search",
    params={"_return_fields": "_ref", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-698-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-698-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/search?_return_fields=_ref&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-698-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-698-go-tab" data-language="go">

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

    object := newWAPIObject("search", []string{"_ref"}, nil)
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
<div id="tabs-698-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-698-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/search", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "_ref"), ("_max_results", "25")])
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
    "_ref": "search/<object-reference>"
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
<tr class="row-even"><td><p>address</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>duid</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>fqdn</p></td>
<td><p>String</p></td>
<td><p>: ~</p></td>
</tr>
<tr class="row-odd"><td><p>mac_address</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>objtype</p></td>
<td><p>String</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>search_string</p></td>
<td><p>String</p></td>
<td><p>: = ~</p></td>
</tr>
</tbody>
</table>
</section>
