---
layout: "layouts/object.njk"
title: "view : DNS View object."
objectName: "view"
objectTitle: "DNS View object"
description: "DNS views provide the ability to serve one version of DNS data to one set of clients and another version to another set of clients. With DNS views, the appliance can provide a different answer to the same query, depending on the source of the query."
sourcePath: "objects/view.html"
permalink: "/reference/objects/view/index.html"
---

<span id="module-view"></span><span id="view-dns-view-object"></span>

## Object reference

<p>References to view are <a href="/getting-started/overview/#glossary-references">object references</a>.
The <em>name</em> part of a view object reference has the following components:</p>
<blockquote><ul>
<li><p>Name of DNS view</p></li>
<li><p>Displays ‘true’ for the default DNS view, ‘false’ otherwise</p></li>
</ul>
</blockquote>
<p>Example: view/ZG5zLm5ldHdvcmtfdmlldyQxMTk:default/true</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/view` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>CSV export</p></li>
</ul>
<p>In addition the object does not support the following operations when managed on Cloud Platform members:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Function calls</p></li>
</ul>

## Required fields for create

- `name`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`blacklist_action`](#field-blacklist-action) | String. Valid values are: REDIRECT REFUSE | Optional/conditional | Yes | Yes | Yes |
| [`blacklist_log_query`](#field-blacklist-log-query) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`blacklist_redirect_addresses`](#field-blacklist-redirect-addresses) | String array. | Optional/conditional | Yes | Yes | No |
| [`blacklist_redirect_ttl`](#field-blacklist-redirect-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`blacklist_rulesets`](#field-blacklist-rulesets) | String array. | Optional/conditional | Yes | Yes | No |
| [`cloud_info`](#field-cloud-info) | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. | Optional/conditional | Yes | No | No |
| [`comment`](#field-comment) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | Yes |
| [`custom_root_name_servers`](#field-custom-root-name-servers) | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`ddns_force_creation_timestamp_update`](#field-ddns-force-creation-timestamp-update) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_principal_group`](#field-ddns-principal-group) | String. | Optional/conditional | Yes | Yes | No |
| [`ddns_principal_tracking`](#field-ddns-principal-tracking) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_patterns`](#field-ddns-restrict-patterns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_patterns_list`](#field-ddns-restrict-patterns-list) | String array. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_protected`](#field-ddns-restrict-protected) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_secure`](#field-ddns-restrict-secure) | Bool. | Optional/conditional | Yes | Yes | No |
| [`ddns_restrict_static`](#field-ddns-restrict-static) | Bool. | Optional/conditional | Yes | Yes | No |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`dns64_enabled`](#field-dns64-enabled) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`dns64_groups`](#field-dns64-groups) | String array. | Optional/conditional | Yes | Yes | No |
| [`dnssec_enabled`](#field-dnssec-enabled) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`dnssec_expired_signatures_enabled`](#field-dnssec-expired-signatures-enabled) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`dnssec_negative_trust_anchors`](#field-dnssec-negative-trust-anchors) | String array. | Optional/conditional | Yes | Yes | No |
| [`dnssec_trusted_keys`](#field-dnssec-trusted-keys) | A <a href="/reference/structs/#struct-dnssectrustedkey">DNSSEC Trusted Key</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`dnssec_validation_enabled`](#field-dnssec-validation-enabled) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`edns_udp_size`](#field-edns-udp-size) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`enable_blacklist`](#field-enable-blacklist) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`enable_fixed_rrset_order_fqdns`](#field-enable-fixed-rrset-order-fqdns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_match_recursive_only`](#field-enable-match-recursive-only) | Bool. | Optional/conditional | Yes | Yes | No |
| [`extattrs`](#field-extattrs) | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. | Optional/conditional | Yes | Yes | Yes |
| [`filter_aaaa`](#field-filter-aaaa) | String. Valid values are: BREAK_DNSSEC NO YES | Optional/conditional | Yes | Yes | Yes |
| [`filter_aaaa_list`](#field-filter-aaaa-list) | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`fixed_rrset_order_fqdns`](#field-fixed-rrset-order-fqdns) | A <a href="/reference/structs/#struct-grid-dns-fixedrrsetorderfqdn">Fixed RRset order FQDN</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`forward_only`](#field-forward-only) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`forwarders`](#field-forwarders) | String array. | Optional/conditional | Yes | Yes | No |
| [`is_default`](#field-is-default) | Bool. | Optional/conditional | Yes | No | Yes |
| [`last_queried_acl`](#field-last-queried-acl) | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`match_clients`](#field-match-clients) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`match_destinations`](#field-match-destinations) | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`max_cache_ttl`](#field-max-cache-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`max_ncache_ttl`](#field-max-ncache-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`max_udp_size`](#field-max-udp-size) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`mgm_private`](#field-mgm-private) | Bool. | Optional/conditional | Yes | Yes | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`network_view`](#field-network-view) | String. | Optional/conditional | Yes | Yes | Yes |
| [`notify_delay`](#field-notify-delay) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_log_query`](#field-nxdomain-log-query) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`nxdomain_redirect`](#field-nxdomain-redirect) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`nxdomain_redirect_addresses`](#field-nxdomain-redirect-addresses) | String array. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_redirect_addresses_v6`](#field-nxdomain-redirect-addresses-v6) | String array. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_redirect_ttl`](#field-nxdomain-redirect-ttl) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`nxdomain_rulesets`](#field-nxdomain-rulesets) | String array. | Optional/conditional | Yes | Yes | No |
| [`recursion`](#field-recursion) | Bool. | Optional/conditional | Yes | Yes | Yes |
| [`response_rate_limiting`](#field-response-rate-limiting) | A <a href="/reference/structs/#struct-grid-responseratelimiting">DNS Response Rate Limiting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`root_name_server_type`](#field-root-name-server-type) | String. Valid values are: CUSTOM INTERNET | Optional/conditional | Yes | Yes | Yes |
| [`rpz_drop_ip_rule_enabled`](#field-rpz-drop-ip-rule-enabled) | Bool. | Optional/conditional | Yes | Yes | No |
| [`rpz_drop_ip_rule_min_prefix_length_ipv4`](#field-rpz-drop-ip-rule-min-prefix-length-ipv4) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_drop_ip_rule_min_prefix_length_ipv6`](#field-rpz-drop-ip-rule-min-prefix-length-ipv6) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_qname_wait_recurse`](#field-rpz-qname-wait-recurse) | Bool. | Optional/conditional | Yes | Yes | No |
| [`scavenging_settings`](#field-scavenging-settings) | A <a href="/reference/structs/#struct-setting-scavenging">DNS scavenging settings</a> struct. | Optional/conditional | Yes | Yes | No |
| [`sortlist`](#field-sortlist) | A <a href="/reference/structs/#struct-sortlist">DNS Sortlist</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`use_blacklist`](#field-use-blacklist) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_force_creation_timestamp_update`](#field-use-ddns-force-creation-timestamp-update) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_patterns_restriction`](#field-use-ddns-patterns-restriction) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_principal_security`](#field-use-ddns-principal-security) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_restrict_protected`](#field-use-ddns-restrict-protected) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_ddns_restrict_static`](#field-use-ddns-restrict-static) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dns64`](#field-use-dns64) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_dnssec`](#field-use-dnssec) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_edns_udp_size`](#field-use-edns-udp-size) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_filter_aaaa`](#field-use-filter-aaaa) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_fixed_rrset_order_fqdns`](#field-use-fixed-rrset-order-fqdns) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_forwarders`](#field-use-forwarders) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_max_cache_ttl`](#field-use-max-cache-ttl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_max_ncache_ttl`](#field-use-max-ncache-ttl) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_max_udp_size`](#field-use-max-udp-size) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_nxdomain_redirect`](#field-use-nxdomain-redirect) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_recursion`](#field-use-recursion) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_response_rate_limiting`](#field-use-response-rate-limiting) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_root_name_server`](#field-use-root-name-server) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_rpz_drop_ip_rule`](#field-use-rpz-drop-ip-rule) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_rpz_qname_wait_recurse`](#field-use-rpz-qname-wait-recurse) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_scavenging_settings`](#field-use-scavenging-settings) | Bool. | Optional/conditional | Yes | Yes | No |
| [`use_sortlist`](#field-use-sortlist) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-blacklist-action">
<span id="blacklist-action"></span><span id="view-blacklist-action"></span><span id="view.blacklist_action"></span>

<h3 id="field-blacklist-action"><code>blacklist_action</code></h3>

<p>The action to perform when a domain name matches the pattern defined
in a rule that is specified by the blacklist_ruleset method.
Valid values are “REDIRECT” or “REFUSE”. The default value is “REFUSE”.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: REDIRECT REFUSE |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | REDIRECT |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>REDIRECT</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>blacklist_action is associated with the field <a href="/reference/objects/view/#view-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### blacklist_action examples

<div class="field-examples" data-field-example="field-blacklist-action">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?blacklist_action=%3Cblacklist_action%3E
```

Request body example:

```json
{
  "blacklist_action": "<blacklist_action>"
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "blacklist_action": "<blacklist_action>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-log-query">
<span id="blacklist-log-query"></span><span id="view-blacklist-log-query"></span><span id="view.blacklist_log_query"></span>

<h3 id="field-blacklist-log-query"><code>blacklist_log_query</code></h3>

<p>The flag that indicates whether blacklist redirection queries are
logged. Specify “true” to enable logging, or “false” to disable it.
The default value is “false”.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>blacklist_log_query is associated with the field <a href="/reference/objects/view/#view-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### blacklist_log_query examples

<div class="field-examples" data-field-example="field-blacklist-log-query">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?blacklist_log_query=%3Cblacklist_log_query%3E
```

Request body example:

```json
{
  "blacklist_log_query": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "blacklist_log_query": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-redirect-addresses">
<span id="blacklist-redirect-addresses"></span><span id="view-blacklist-redirect-addresses"></span><span id="view.blacklist_redirect_addresses"></span>

<h3 id="field-blacklist-redirect-addresses"><code>blacklist_redirect_addresses</code></h3>

<p>The array of IP addresses the appliance includes in the response
it sends in place of a blacklisted IP address.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>blacklist_redirect_addresses is associated with the field <a href="/reference/objects/view/#view-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### blacklist_redirect_addresses examples

<div class="field-examples" data-field-example="field-blacklist-redirect-addresses">

Request body example:

```json
{
  "blacklist_redirect_addresses": ["<blacklist_redirect_addresses>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "blacklist_redirect_addresses": ["<blacklist_redirect_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-redirect-ttl">
<span id="blacklist-redirect-ttl"></span><span id="view-blacklist-redirect-ttl"></span><span id="view.blacklist_redirect_ttl"></span>

<h3 id="field-blacklist-redirect-ttl"><code>blacklist_redirect_ttl</code></h3>

<p>The Time To Live (TTL) value of the synthetic DNS responses
resulted from blacklist redirection. The TTL value is a <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a>
that represents the TTL in seconds.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 60 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>60</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>blacklist_redirect_ttl is associated with the field <a href="/reference/objects/view/#view-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### blacklist_redirect_ttl examples

<div class="field-examples" data-field-example="field-blacklist-redirect-ttl">

Request body example:

```json
{
  "blacklist_redirect_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "blacklist_redirect_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-blacklist-rulesets">
<span id="blacklist-rulesets"></span><span id="view-blacklist-rulesets"></span><span id="view.blacklist_rulesets"></span>

<h3 id="field-blacklist-rulesets"><code>blacklist_rulesets</code></h3>

<p>The name of the Ruleset object assigned at the Grid level for blacklist
redirection.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>blacklist_rulesets is associated with the field <a href="/reference/objects/view/#view-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### blacklist_rulesets examples

<div class="field-examples" data-field-example="field-blacklist-rulesets">

Request body example:

```json
{
  "blacklist_rulesets": ["<blacklist_rulesets>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "blacklist_rulesets": ["<blacklist_rulesets>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-cloud-info">
<span id="cloud-info"></span><span id="view-cloud-info"></span><span id="view.cloud_info"></span>

<h3 id="field-cloud-info"><code>cloud_info</code></h3>

<p>Structure containing all cloud API related information for this object.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-cloudapi-info">Cloud Information</a> struct. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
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
  "_ref": "view/<object-reference>",
  "cloud_info": {"value":"<cloud_info>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="view-comment"></span><span id="view.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>Comment for the DNS view; maximum 64 characters.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/view?comment=%3Ccomment%3E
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
  "_ref": "view/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-custom-root-name-servers">
<span id="custom-root-name-servers"></span><span id="view-custom-root-name-servers"></span><span id="view.custom_root_name_servers"></span>

<h3 id="field-custom-root-name-servers"><code>custom_root_name_servers</code></h3>

<p>The list of customized root name servers. You can either select and use
Internet root name servers or specify custom root name servers by
providing a host name and IP address to which the Infoblox appliance
can send queries. Include the specified parameter to set the attribute
value. Omit the parameter to retrieve the attribute value.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-extserver">External Server</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>custom_root_name_servers is associated with the field <a href="/reference/objects/view/#view-use-root-name-server">use_root_name_server</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### custom_root_name_servers examples

<div class="field-examples" data-field-example="field-custom-root-name-servers">

Request body example:

```json
{
  "custom_root_name_servers": ["<custom_root_name_servers>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "custom_root_name_servers": ["<custom_root_name_servers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-force-creation-timestamp-update">
<span id="ddns-force-creation-timestamp-update"></span><span id="view-ddns-force-creation-timestamp-update"></span><span id="view.ddns_force_creation_timestamp_update"></span>

<h3 id="field-ddns-force-creation-timestamp-update"><code>ddns_force_creation_timestamp_update</code></h3>

<p>Defines whether creation timestamp of RR should be updated ‘
when DDNS update happens even if there is no change to ‘
the RR.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_force_creation_timestamp_update is associated with the field <a href="/reference/objects/view/#view-use-ddns-force-creation-timestamp-update">use_ddns_force_creation_timestamp_update</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_force_creation_timestamp_update examples

<div class="field-examples" data-field-example="field-ddns-force-creation-timestamp-update">

Request body example:

```json
{
  "ddns_force_creation_timestamp_update": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "ddns_force_creation_timestamp_update": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-principal-group">
<span id="ddns-principal-group"></span><span id="view-ddns-principal-group"></span><span id="view.ddns_principal_group"></span>

<h3 id="field-ddns-principal-group"><code>ddns_principal_group</code></h3>

<p>The DDNS Principal cluster group name.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_principal_group is associated with the field <a href="/reference/objects/view/#view-use-ddns-principal-security">use_ddns_principal_security</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_principal_group examples

<div class="field-examples" data-field-example="field-ddns-principal-group">

Request body example:

```json
{
  "ddns_principal_group": "<ddns_principal_group>"
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "ddns_principal_group": "<ddns_principal_group>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-principal-tracking">
<span id="ddns-principal-tracking"></span><span id="view-ddns-principal-tracking"></span><span id="view.ddns_principal_tracking"></span>

<h3 id="field-ddns-principal-tracking"><code>ddns_principal_tracking</code></h3>

<p>The flag that indicates whether the DDNS principal track is enabled
or disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_principal_tracking is associated with the field <a href="/reference/objects/view/#view-use-ddns-principal-security">use_ddns_principal_security</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_principal_tracking examples

<div class="field-examples" data-field-example="field-ddns-principal-tracking">

Request body example:

```json
{
  "ddns_principal_tracking": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "ddns_principal_tracking": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-patterns">
<span id="ddns-restrict-patterns"></span><span id="view-ddns-restrict-patterns"></span><span id="view.ddns_restrict_patterns"></span>

<h3 id="field-ddns-restrict-patterns"><code>ddns_restrict_patterns</code></h3>

<p>The flag that indicates whether an option to restrict DDNS update
request based on FQDN patterns is enabled or disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_restrict_patterns is associated with the field <a href="/reference/objects/view/#view-use-ddns-patterns-restriction">use_ddns_patterns_restriction</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_restrict_patterns examples

<div class="field-examples" data-field-example="field-ddns-restrict-patterns">

Request body example:

```json
{
  "ddns_restrict_patterns": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "ddns_restrict_patterns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-patterns-list">
<span id="ddns-restrict-patterns-list"></span><span id="view-ddns-restrict-patterns-list"></span><span id="view.ddns_restrict_patterns_list"></span>

<h3 id="field-ddns-restrict-patterns-list"><code>ddns_restrict_patterns_list</code></h3>

<p>The unordered list of restriction patterns for an option of to
restrict DDNS updates based on FQDN patterns.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_restrict_patterns_list is associated with the field <a href="/reference/objects/view/#view-use-ddns-patterns-restriction">use_ddns_patterns_restriction</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_restrict_patterns_list examples

<div class="field-examples" data-field-example="field-ddns-restrict-patterns-list">

Request body example:

```json
{
  "ddns_restrict_patterns_list": ["<ddns_restrict_patterns_list>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "ddns_restrict_patterns_list": ["<ddns_restrict_patterns_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-protected">
<span id="ddns-restrict-protected"></span><span id="view-ddns-restrict-protected"></span><span id="view.ddns_restrict_protected"></span>

<h3 id="field-ddns-restrict-protected"><code>ddns_restrict_protected</code></h3>

<p>The flag that indicates whether an option to restrict DDNS update
request to protected resource records is enabled or disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_restrict_protected is associated with the field <a href="/reference/objects/view/#view-use-ddns-restrict-protected">use_ddns_restrict_protected</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_restrict_protected examples

<div class="field-examples" data-field-example="field-ddns-restrict-protected">

Request body example:

```json
{
  "ddns_restrict_protected": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "ddns_restrict_protected": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-secure">
<span id="ddns-restrict-secure"></span><span id="view-ddns-restrict-secure"></span><span id="view.ddns_restrict_secure"></span>

<h3 id="field-ddns-restrict-secure"><code>ddns_restrict_secure</code></h3>

<p>The flag that indicates whether DDNS update request for principal other
than target resource record’s principal is restricted.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_restrict_secure is associated with the field <a href="/reference/objects/view/#view-use-ddns-principal-security">use_ddns_principal_security</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_restrict_secure examples

<div class="field-examples" data-field-example="field-ddns-restrict-secure">

Request body example:

```json
{
  "ddns_restrict_secure": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "ddns_restrict_secure": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ddns-restrict-static">
<span id="ddns-restrict-static"></span><span id="view-ddns-restrict-static"></span><span id="view.ddns_restrict_static"></span>

<h3 id="field-ddns-restrict-static"><code>ddns_restrict_static</code></h3>

<p>The flag that indicates whether an option to restrict DDNS update
request to resource records which are marked as ‘STATIC’ is enabled
or disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>ddns_restrict_static is associated with the field <a href="/reference/objects/view/#view-use-ddns-restrict-static">use_ddns_restrict_static</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### ddns_restrict_static examples

<div class="field-examples" data-field-example="field-ddns-restrict-static">

Request body example:

```json
{
  "ddns_restrict_static": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "ddns_restrict_static": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="view-disable"></span><span id="view.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines if the DNS view is disabled or not.
When this is set to False, the DNS view is enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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
  "_ref": "view/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns64-enabled">
<span id="dns64-enabled"></span><span id="view-dns64-enabled"></span><span id="view.dns64_enabled"></span>

<h3 id="field-dns64-enabled"><code>dns64_enabled</code></h3>

<p>Determines if the DNS64 s enabled or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>dns64_enabled is associated with the field <a href="/reference/objects/view/#view-use-dns64">use_dns64</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dns64_enabled examples

<div class="field-examples" data-field-example="field-dns64-enabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?dns64_enabled=%3Cdns64_enabled%3E
```

Request body example:

```json
{
  "dns64_enabled": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "dns64_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dns64-groups">
<span id="dns64-groups"></span><span id="view-dns64-groups"></span><span id="view.dns64_groups"></span>

<h3 id="field-dns64-groups"><code>dns64_groups</code></h3>

<p>The list of DNS64 synthesis groups associated with this DNS view.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>dns64_groups is associated with the field <a href="/reference/objects/view/#view-use-dns64">use_dns64</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dns64_groups examples

<div class="field-examples" data-field-example="field-dns64-groups">

Request body example:

```json
{
  "dns64_groups": ["<dns64_groups>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "dns64_groups": ["<dns64_groups>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-enabled">
<span id="dnssec-enabled"></span><span id="view-dnssec-enabled"></span><span id="view.dnssec_enabled"></span>

<h3 id="field-dnssec-enabled"><code>dnssec_enabled</code></h3>

<p>Determines if the DNS security extension is enabled or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>dnssec_enabled is associated with the field <a href="/reference/objects/view/#view-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dnssec_enabled examples

<div class="field-examples" data-field-example="field-dnssec-enabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?dnssec_enabled=%3Cdnssec_enabled%3E
```

Request body example:

```json
{
  "dnssec_enabled": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "dnssec_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-expired-signatures-enabled">
<span id="dnssec-expired-signatures-enabled"></span><span id="view-dnssec-expired-signatures-enabled"></span><span id="view.dnssec_expired_signatures_enabled"></span>

<h3 id="field-dnssec-expired-signatures-enabled"><code>dnssec_expired_signatures_enabled</code></h3>

<p>Determines if the DNS security extension accepts expired signatures
or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>dnssec_expired_signatures_enabled is associated with the field <a href="/reference/objects/view/#view-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dnssec_expired_signatures_enabled examples

<div class="field-examples" data-field-example="field-dnssec-expired-signatures-enabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?dnssec_expired_signatures_enabled=%3Cdnssec_expired_signatures_enabled%3E
```

Request body example:

```json
{
  "dnssec_expired_signatures_enabled": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "dnssec_expired_signatures_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-negative-trust-anchors">
<span id="dnssec-negative-trust-anchors"></span><span id="view-dnssec-negative-trust-anchors"></span><span id="view.dnssec_negative_trust_anchors"></span>

<h3 id="field-dnssec-negative-trust-anchors"><code>dnssec_negative_trust_anchors</code></h3>

<p>A list of zones for which the server does not perform DNSSEC validation.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### dnssec_negative_trust_anchors examples

<div class="field-examples" data-field-example="field-dnssec-negative-trust-anchors">

Request body example:

```json
{
  "dnssec_negative_trust_anchors": ["<dnssec_negative_trust_anchors>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "dnssec_negative_trust_anchors": ["<dnssec_negative_trust_anchors>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-trusted-keys">
<span id="dnssec-trusted-keys"></span><span id="view-dnssec-trusted-keys"></span><span id="view.dnssec_trusted_keys"></span>

<h3 id="field-dnssec-trusted-keys"><code>dnssec_trusted_keys</code></h3>

<p>The list of trusted keys for the DNS security extension.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-dnssectrustedkey">DNSSEC Trusted Key</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>dnssec_trusted_keys is associated with the field <a href="/reference/objects/view/#view-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dnssec_trusted_keys examples

<div class="field-examples" data-field-example="field-dnssec-trusted-keys">

Request body example:

```json
{
  "dnssec_trusted_keys": ["<dnssec_trusted_keys>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "dnssec_trusted_keys": ["<dnssec_trusted_keys>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-dnssec-validation-enabled">
<span id="dnssec-validation-enabled"></span><span id="view-dnssec-validation-enabled"></span><span id="view.dnssec_validation_enabled"></span>

<h3 id="field-dnssec-validation-enabled"><code>dnssec_validation_enabled</code></h3>

<p>Determines if the DNS security validation is enabled or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>dnssec_validation_enabled is associated with the field <a href="/reference/objects/view/#view-use-dnssec">use_dnssec</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### dnssec_validation_enabled examples

<div class="field-examples" data-field-example="field-dnssec-validation-enabled">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?dnssec_validation_enabled=%3Cdnssec_validation_enabled%3E
```

Request body example:

```json
{
  "dnssec_validation_enabled": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "dnssec_validation_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-edns-udp-size">
<span id="edns-udp-size"></span><span id="view-edns-udp-size"></span><span id="view.edns_udp_size"></span>

<h3 id="field-edns-udp-size"><code>edns_udp_size</code></h3>

<p>Advertises the EDNS0 buffer size to the upstream server.
The value should be between 512 and 4096 bytes.
The recommended value is between 512 and 1220 bytes.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1220 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1220</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>edns_udp_size is associated with the field <a href="/reference/objects/view/#view-use-edns-udp-size">use_edns_udp_size</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### edns_udp_size examples

<div class="field-examples" data-field-example="field-edns-udp-size">

Request body example:

```json
{
  "edns_udp_size": 10
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "edns_udp_size": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-blacklist">
<span id="enable-blacklist"></span><span id="view-enable-blacklist"></span><span id="view.enable_blacklist"></span>

<h3 id="field-enable-blacklist"><code>enable_blacklist</code></h3>

<p>Determines if the blacklist in a DNS view is enabled or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>enable_blacklist is associated with the field <a href="/reference/objects/view/#view-use-blacklist">use_blacklist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_blacklist examples

<div class="field-examples" data-field-example="field-enable-blacklist">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?enable_blacklist=%3Cenable_blacklist%3E
```

Request body example:

```json
{
  "enable_blacklist": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "enable_blacklist": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-fixed-rrset-order-fqdns">
<span id="enable-fixed-rrset-order-fqdns"></span><span id="view-enable-fixed-rrset-order-fqdns"></span><span id="view.enable_fixed_rrset_order_fqdns"></span>

<h3 id="field-enable-fixed-rrset-order-fqdns"><code>enable_fixed_rrset_order_fqdns</code></h3>

<p>Determines if the fixed RRset order FQDN is enabled or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>enable_fixed_rrset_order_fqdns is associated with the field <a href="/reference/objects/view/#view-use-fixed-rrset-order-fqdns">use_fixed_rrset_order_fqdns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### enable_fixed_rrset_order_fqdns examples

<div class="field-examples" data-field-example="field-enable-fixed-rrset-order-fqdns">

Request body example:

```json
{
  "enable_fixed_rrset_order_fqdns": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "enable_fixed_rrset_order_fqdns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-match-recursive-only">
<span id="enable-match-recursive-only"></span><span id="view-enable-match-recursive-only"></span><span id="view.enable_match_recursive_only"></span>

<h3 id="field-enable-match-recursive-only"><code>enable_match_recursive_only</code></h3>

<p>Determines if the ‘match-recursive-only’ option in a DNS view is
enabled or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_match_recursive_only examples

<div class="field-examples" data-field-example="field-enable-match-recursive-only">

Request body example:

```json
{
  "enable_match_recursive_only": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "enable_match_recursive_only": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-extattrs">
<span id="extattrs"></span><span id="view-extattrs"></span><span id="view.extattrs"></span>

<h3 id="field-extattrs"><code>extattrs</code></h3>

<p>Extensible attributes associated with the object.</p>
<p>For valid values for extensible attributes,
see <a href="/reference/extensible-attribute-reference/#extattrs-values">the following information</a>.</p>

| Attribute | Value |
|---|---|
| Type | Extensible attributes. This field allows +/- to be specified as part of the field name when updating the object, see <a href="/reference/extensible-attribute-reference/#extattrs-update">the following information</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/view?extattrs=%3Cextattrs%3E
```

Request body example:

```json
{
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "extattrs": {"<attribute-name>": {"value": "<value>"}}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-filter-aaaa">
<span id="filter-aaaa"></span><span id="view-filter-aaaa"></span><span id="view.filter_aaaa"></span>

<h3 id="field-filter-aaaa"><code>filter_aaaa</code></h3>

<p>The type of AAAA filtering for this DNS view object.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: BREAK_DNSSEC NO YES |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | NO |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NO</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>filter_aaaa is associated with the field <a href="/reference/objects/view/#view-use-filter-aaaa">use_filter_aaaa</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### filter_aaaa examples

<div class="field-examples" data-field-example="field-filter-aaaa">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?filter_aaaa=%3Cfilter_aaaa%3E
```

Request body example:

```json
{
  "filter_aaaa": "<filter_aaaa>"
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "filter_aaaa": "<filter_aaaa>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-filter-aaaa-list">
<span id="filter-aaaa-list"></span><span id="view-filter-aaaa-list"></span><span id="view.filter_aaaa_list"></span>

<h3 id="field-filter-aaaa-list"><code>filter_aaaa_list</code></h3>

<p>Applies AAAA filtering to a named ACL, or to a list of IPv4/IPv6
addresses and networks from which queries are received. This field does
not allow TSIG keys.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>filter_aaaa_list is associated with the field <a href="/reference/objects/view/#view-use-filter-aaaa">use_filter_aaaa</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### filter_aaaa_list examples

<div class="field-examples" data-field-example="field-filter-aaaa-list">

Request body example:

```json
{
  "filter_aaaa_list": ["<filter_aaaa_list>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "filter_aaaa_list": ["<filter_aaaa_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-fixed-rrset-order-fqdns">
<span id="fixed-rrset-order-fqdns"></span><span id="view-fixed-rrset-order-fqdns"></span><span id="view.fixed_rrset_order_fqdns"></span>

<h3 id="field-fixed-rrset-order-fqdns"><code>fixed_rrset_order_fqdns</code></h3>

<p>The fixed RRset order FQDN.
If this field does not contain an empty value, the appliance will
automatically set the enable_fixed_rrset_order_fqdns field to ‘true’,
unless the same request sets the enable field to ‘false’.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-dns-fixedrrsetorderfqdn">Fixed RRset order FQDN</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>fixed_rrset_order_fqdns is associated with the field <a href="/reference/objects/view/#view-use-fixed-rrset-order-fqdns">use_fixed_rrset_order_fqdns</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### fixed_rrset_order_fqdns examples

<div class="field-examples" data-field-example="field-fixed-rrset-order-fqdns">

Request body example:

```json
{
  "fixed_rrset_order_fqdns": ["<fixed_rrset_order_fqdns>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "fixed_rrset_order_fqdns": ["<fixed_rrset_order_fqdns>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-forward-only">
<span id="forward-only"></span><span id="view-forward-only"></span><span id="view.forward_only"></span>

<h3 id="field-forward-only"><code>forward_only</code></h3>

<p>Determines if this DNS view sends queries to forwarders only or not.
When the value is True, queries are sent to forwarders only, and not
to other internal or Internet root servers.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>forward_only is associated with the field <a href="/reference/objects/view/#view-use-forwarders">use_forwarders</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### forward_only examples

<div class="field-examples" data-field-example="field-forward-only">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?forward_only=%3Cforward_only%3E
```

Request body example:

```json
{
  "forward_only": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "forward_only": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-forwarders">
<span id="forwarders"></span><span id="view-forwarders"></span><span id="view.forwarders"></span>

<h3 id="field-forwarders"><code>forwarders</code></h3>

<p>The list of forwarders for the DNS view. A forwarder is
a name server to which other name servers first send their
off-site queries. The forwarder builds up a cache of information,
avoiding the need for other name servers to send queries off-site.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>forwarders is associated with the field <a href="/reference/objects/view/#view-use-forwarders">use_forwarders</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### forwarders examples

<div class="field-examples" data-field-example="field-forwarders">

Request body example:

```json
{
  "forwarders": ["<forwarders>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "forwarders": ["<forwarders>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-is-default">
<span id="is-default"></span><span id="view-is-default"></span><span id="view.is_default"></span>

<h3 id="field-is-default"><code>is_default</code></h3>

<p>The NIOS appliance provides one default DNS view. You can rename the
default view and change its settings, but you cannot delete it. There
must always be at least one DNS view in the appliance.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | Yes |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The is_default is part of the base object.</p>
<p>The is_default cannot be updated.</p>
<p>is_default cannot be written.</p></div>

#### is_default examples

<div class="field-examples" data-field-example="field-is-default">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?is_default=%3Cis_default%3E
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "is_default": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-queried-acl">
<span id="last-queried-acl"></span><span id="view-last-queried-acl"></span><span id="view.last_queried_acl"></span>

<h3 id="field-last-queried-acl"><code>last_queried_acl</code></h3>

<p>Determines last queried ACL for the specified IPv4 or
IPv6 addresses and networks in scavenging settings.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-addressac">Address ac</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>last_queried_acl is associated with the field <a href="/reference/objects/view/#view-use-scavenging-settings">use_scavenging_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### last_queried_acl examples

<div class="field-examples" data-field-example="field-last-queried-acl">

Request body example:

```json
{
  "last_queried_acl": ["<last_queried_acl>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "last_queried_acl": ["<last_queried_acl>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-match-clients">
<span id="match-clients"></span><span id="view-match-clients"></span><span id="view.match_clients"></span>

<h3 id="field-match-clients"><code>match_clients</code></h3>

<p>A list of forwarders for the match clients. This list specifies a named
ACL, or a list of IPv4/IPv6 addresses, networks, TSIG keys of clients
that are allowed or denied access to the DNS view.</p>

| Attribute | Value |
|---|---|
| Type | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### match_clients examples

<div class="field-examples" data-field-example="field-match-clients">

Request body example:

```json
{
  "match_clients": ["<match_clients>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "match_clients": ["<match_clients>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-match-destinations">
<span id="match-destinations"></span><span id="view-match-destinations"></span><span id="view.match_destinations"></span>

<h3 id="field-match-destinations"><code>match_destinations</code></h3>

<p>A list of forwarders for the match destinations. This list specifies a
name ACL, or a list of IPv4/IPv6 addresses, networks, TSIG keys of
clients that are allowed or denied access to the DNS view.</p>

| Attribute | Value |
|---|---|
| Type | One of the following: <a href="/reference/structs/#struct-addressac">Address ac</a> struct, <a href="/reference/structs/#struct-tsigac">TSIG ac</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### match_destinations examples

<div class="field-examples" data-field-example="field-match-destinations">

Request body example:

```json
{
  "match_destinations": ["<match_destinations>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "match_destinations": ["<match_destinations>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-cache-ttl">
<span id="max-cache-ttl"></span><span id="view-max-cache-ttl"></span><span id="view.max_cache_ttl"></span>

<h3 id="field-max-cache-ttl"><code>max_cache_ttl</code></h3>

<p>The maximum number of seconds to cache ordinary (positive) answers.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 604800 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>604800</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>max_cache_ttl is associated with the field <a href="/reference/objects/view/#view-use-max-cache-ttl">use_max_cache_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### max_cache_ttl examples

<div class="field-examples" data-field-example="field-max-cache-ttl">

Request body example:

```json
{
  "max_cache_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "max_cache_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-ncache-ttl">
<span id="max-ncache-ttl"></span><span id="view-max-ncache-ttl"></span><span id="view.max_ncache_ttl"></span>

<h3 id="field-max-ncache-ttl"><code>max_ncache_ttl</code></h3>

<p>The maximum number of seconds to cache negative (NXDOMAIN) answers.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 10800 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>10800</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>max_ncache_ttl is associated with the field <a href="/reference/objects/view/#view-use-max-ncache-ttl">use_max_ncache_ttl</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### max_ncache_ttl examples

<div class="field-examples" data-field-example="field-max-ncache-ttl">

Request body example:

```json
{
  "max_ncache_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "max_ncache_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-max-udp-size">
<span id="max-udp-size"></span><span id="view-max-udp-size"></span><span id="view.max_udp_size"></span>

<h3 id="field-max-udp-size"><code>max_udp_size</code></h3>

<p>The value is used by authoritative DNS servers to
never send DNS responses larger than the configured value.
The value should be between 512 and 4096 bytes.
The recommended value is between 512 and 1220 bytes.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1220 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1220</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>max_udp_size is associated with the field <a href="/reference/objects/view/#view-use-max-udp-size">use_max_udp_size</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### max_udp_size examples

<div class="field-examples" data-field-example="field-max-udp-size">

Request body example:

```json
{
  "max_udp_size": 10
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "max_udp_size": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mgm-private">
<span id="mgm-private"></span><span id="view-mgm-private"></span><span id="view.mgm_private"></span>

<h3 id="field-mgm-private"><code>mgm_private</code></h3>

<p>This field controls whether this object is synchronized with the
Multi-Grid Master. If this field is set to True, objects are not
synchronized.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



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
  "_ref": "view/<object-reference>",
  "mgm_private": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="view-name"></span><span id="view.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>Name of the DNS view.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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
GET https://<host>/wapi/v2.13.7/view?name=%3Cname%3E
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
  "_ref": "view/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="view-network-view"></span><span id="view.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>The name of the network view object associated with this DNS view.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | The default DNS view |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default DNS view</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>



#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?network_view=%3Cnetwork_view%3E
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
  "_ref": "view/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-notify-delay">
<span id="notify-delay"></span><span id="view-notify-delay"></span><span id="view.notify_delay"></span>

<h3 id="field-notify-delay"><code>notify_delay</code></h3>

<p>The number of seconds of delay the notify messages are sent to
secondaries.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 5 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>5</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### notify_delay examples

<div class="field-examples" data-field-example="field-notify-delay">

Request body example:

```json
{
  "notify_delay": 10
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "notify_delay": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-log-query">
<span id="nxdomain-log-query"></span><span id="view-nxdomain-log-query"></span><span id="view.nxdomain_log_query"></span>

<h3 id="field-nxdomain-log-query"><code>nxdomain_log_query</code></h3>

<p>The flag that indicates whether NXDOMAIN redirection queries are
logged. Specify “true” to enable logging, or “false” to disable it.
The default value is “false”.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>nxdomain_log_query is associated with the field <a href="/reference/objects/view/#view-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nxdomain_log_query examples

<div class="field-examples" data-field-example="field-nxdomain-log-query">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?nxdomain_log_query=%3Cnxdomain_log_query%3E
```

Request body example:

```json
{
  "nxdomain_log_query": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "nxdomain_log_query": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-redirect">
<span id="nxdomain-redirect"></span><span id="view-nxdomain-redirect"></span><span id="view.nxdomain_redirect"></span>

<h3 id="field-nxdomain-redirect"><code>nxdomain_redirect</code></h3>

<p>Determines if NXDOMAIN redirection in a DNS view is enabled
or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>nxdomain_redirect is associated with the field <a href="/reference/objects/view/#view-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nxdomain_redirect examples

<div class="field-examples" data-field-example="field-nxdomain-redirect">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?nxdomain_redirect=%3Cnxdomain_redirect%3E
```

Request body example:

```json
{
  "nxdomain_redirect": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "nxdomain_redirect": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-redirect-addresses">
<span id="nxdomain-redirect-addresses"></span><span id="view-nxdomain-redirect-addresses"></span><span id="view.nxdomain_redirect_addresses"></span>

<h3 id="field-nxdomain-redirect-addresses"><code>nxdomain_redirect_addresses</code></h3>

<p>The array with IPv4 addresses the appliance includes in the response it
sends in place of an NXDOMAIN response.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>nxdomain_redirect_addresses is associated with the field <a href="/reference/objects/view/#view-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nxdomain_redirect_addresses examples

<div class="field-examples" data-field-example="field-nxdomain-redirect-addresses">

Request body example:

```json
{
  "nxdomain_redirect_addresses": ["<nxdomain_redirect_addresses>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "nxdomain_redirect_addresses": ["<nxdomain_redirect_addresses>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-redirect-addresses-v6">
<span id="nxdomain-redirect-addresses-v6"></span><span id="view-nxdomain-redirect-addresses-v6"></span><span id="view.nxdomain_redirect_addresses_v6"></span>

<h3 id="field-nxdomain-redirect-addresses-v6"><code>nxdomain_redirect_addresses_v6</code></h3>

<p>The array with IPv6 addresses the appliance includes in the response it
sends in place of an NXDOMAIN response.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>nxdomain_redirect_addresses_v6 is associated with the field <a href="/reference/objects/view/#view-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nxdomain_redirect_addresses_v6 examples

<div class="field-examples" data-field-example="field-nxdomain-redirect-addresses-v6">

Request body example:

```json
{
  "nxdomain_redirect_addresses_v6": ["<nxdomain_redirect_addresses_v6>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "nxdomain_redirect_addresses_v6": ["<nxdomain_redirect_addresses_v6>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-redirect-ttl">
<span id="nxdomain-redirect-ttl"></span><span id="view-nxdomain-redirect-ttl"></span><span id="view.nxdomain_redirect_ttl"></span>

<h3 id="field-nxdomain-redirect-ttl"><code>nxdomain_redirect_ttl</code></h3>

<p>The Time To Live (TTL) value of the synthetic DNS responses
resulted from NXDOMAIN redirection. The TTL value is a <a href="/reference/glossary/#glossary-uint">32-bit unsigned integer</a>
that represents the TTL in seconds.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 60 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>60</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>nxdomain_redirect_ttl is associated with the field <a href="/reference/objects/view/#view-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nxdomain_redirect_ttl examples

<div class="field-examples" data-field-example="field-nxdomain-redirect-ttl">

Request body example:

```json
{
  "nxdomain_redirect_ttl": 10
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "nxdomain_redirect_ttl": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nxdomain-rulesets">
<span id="nxdomain-rulesets"></span><span id="view-nxdomain-rulesets"></span><span id="view.nxdomain_rulesets"></span>

<h3 id="field-nxdomain-rulesets"><code>nxdomain_rulesets</code></h3>

<p>The names of the Ruleset objects assigned at the grid level for NXDOMAIN
redirection.</p>

| Attribute | Value |
|---|---|
| Type | String array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>nxdomain_rulesets is associated with the field <a href="/reference/objects/view/#view-use-nxdomain-redirect">use_nxdomain_redirect</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### nxdomain_rulesets examples

<div class="field-examples" data-field-example="field-nxdomain-rulesets">

Request body example:

```json
{
  "nxdomain_rulesets": ["<nxdomain_rulesets>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "nxdomain_rulesets": ["<nxdomain_rulesets>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-recursion">
<span id="recursion"></span><span id="view-recursion"></span><span id="view.recursion"></span>

<h3 id="field-recursion"><code>recursion</code></h3>

<p>Determines if recursion is enabled or not.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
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

<p>recursion is associated with the field <a href="/reference/objects/view/#view-use-recursion">use_recursion</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### recursion examples

<div class="field-examples" data-field-example="field-recursion">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?recursion=%3Crecursion%3E
```

Request body example:

```json
{
  "recursion": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "recursion": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-response-rate-limiting">
<span id="response-rate-limiting"></span><span id="view-response-rate-limiting"></span><span id="view.response_rate_limiting"></span>

<h3 id="field-response-rate-limiting"><code>response_rate_limiting</code></h3>

<p>The response rate limiting settings for the DNS View.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-grid-responseratelimiting">DNS Response Rate Limiting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;enable_rrl&#39;: False,
&#39;log_only&#39;: False,
&#39;responses_per_second&#39;: 100,
&#39;slip&#39;: 2,
&#39;window&#39;: 15}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>response_rate_limiting is associated with the field <a href="/reference/objects/view/#view-use-response-rate-limiting">use_response_rate_limiting</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### response_rate_limiting examples

<div class="field-examples" data-field-example="field-response-rate-limiting">

Request body example:

```json
{
  "response_rate_limiting": {"value":"<response_rate_limiting>"}
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "response_rate_limiting": {"value":"<response_rate_limiting>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-root-name-server-type">
<span id="root-name-server-type"></span><span id="view-root-name-server-type"></span><span id="view.root_name_server_type"></span>

<h3 id="field-root-name-server-type"><code>root_name_server_type</code></h3>

<p>Determines the type of root name servers.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: CUSTOM INTERNET |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | INTERNET |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>INTERNET</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>root_name_server_type is associated with the field <a href="/reference/objects/view/#view-use-root-name-server">use_root_name_server</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### root_name_server_type examples

<div class="field-examples" data-field-example="field-root-name-server-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/view?root_name_server_type=%3Croot_name_server_type%3E
```

Request body example:

```json
{
  "root_name_server_type": "<root_name_server_type>"
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "root_name_server_type": "<root_name_server_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-drop-ip-rule-enabled">
<span id="rpz-drop-ip-rule-enabled"></span><span id="view-rpz-drop-ip-rule-enabled"></span><span id="view.rpz_drop_ip_rule_enabled"></span>

<h3 id="field-rpz-drop-ip-rule-enabled"><code>rpz_drop_ip_rule_enabled</code></h3>

<p>Enables the appliance to ignore RPZ-IP triggers with prefix lengths
less than the specified minimum prefix length.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>rpz_drop_ip_rule_enabled is associated with the field <a href="/reference/objects/view/#view-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### rpz_drop_ip_rule_enabled examples

<div class="field-examples" data-field-example="field-rpz-drop-ip-rule-enabled">

Request body example:

```json
{
  "rpz_drop_ip_rule_enabled": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "rpz_drop_ip_rule_enabled": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-drop-ip-rule-min-prefix-length-ipv4">
<span id="rpz-drop-ip-rule-min-prefix-length-ipv4"></span><span id="view-rpz-drop-ip-rule-min-prefix-length-ipv4"></span><span id="view.rpz_drop_ip_rule_min_prefix_length_ipv4"></span>

<h3 id="field-rpz-drop-ip-rule-min-prefix-length-ipv4"><code>rpz_drop_ip_rule_min_prefix_length_ipv4</code></h3>

<p>The minimum prefix length for IPv4 RPZ-IP triggers. The appliance
ignores RPZ-IP triggers with prefix lengths less than the specified
minimum IPv4 prefix length.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 29 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>29</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>rpz_drop_ip_rule_min_prefix_length_ipv4 is associated with the field <a href="/reference/objects/view/#view-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### rpz_drop_ip_rule_min_prefix_length_ipv4 examples

<div class="field-examples" data-field-example="field-rpz-drop-ip-rule-min-prefix-length-ipv4">

Request body example:

```json
{
  "rpz_drop_ip_rule_min_prefix_length_ipv4": 10
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "rpz_drop_ip_rule_min_prefix_length_ipv4": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-drop-ip-rule-min-prefix-length-ipv6">
<span id="rpz-drop-ip-rule-min-prefix-length-ipv6"></span><span id="view-rpz-drop-ip-rule-min-prefix-length-ipv6"></span><span id="view.rpz_drop_ip_rule_min_prefix_length_ipv6"></span>

<h3 id="field-rpz-drop-ip-rule-min-prefix-length-ipv6"><code>rpz_drop_ip_rule_min_prefix_length_ipv6</code></h3>

<p>The minimum prefix length for IPv6 RPZ-IP triggers. The appliance
ignores RPZ-IP triggers with prefix lengths less than the specified
minimum IPv6 prefix length.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 112 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>112</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>rpz_drop_ip_rule_min_prefix_length_ipv6 is associated with the field <a href="/reference/objects/view/#view-use-rpz-drop-ip-rule">use_rpz_drop_ip_rule</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### rpz_drop_ip_rule_min_prefix_length_ipv6 examples

<div class="field-examples" data-field-example="field-rpz-drop-ip-rule-min-prefix-length-ipv6">

Request body example:

```json
{
  "rpz_drop_ip_rule_min_prefix_length_ipv6": 10
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "rpz_drop_ip_rule_min_prefix_length_ipv6": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-qname-wait-recurse">
<span id="rpz-qname-wait-recurse"></span><span id="view-rpz-qname-wait-recurse"></span><span id="view.rpz_qname_wait_recurse"></span>

<h3 id="field-rpz-qname-wait-recurse"><code>rpz_qname_wait_recurse</code></h3>

<p>The flag that indicates whether recursive RPZ lookups are enabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>rpz_qname_wait_recurse is associated with the field <a href="/reference/objects/view/#view-use-rpz-qname-wait-recurse">use_rpz_qname_wait_recurse</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### rpz_qname_wait_recurse examples

<div class="field-examples" data-field-example="field-rpz-qname-wait-recurse">

Request body example:

```json
{
  "rpz_qname_wait_recurse": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "rpz_qname_wait_recurse": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-scavenging-settings">
<span id="scavenging-settings"></span><span id="view-scavenging-settings"></span><span id="view.scavenging_settings"></span>

<h3 id="field-scavenging-settings"><code>scavenging_settings</code></h3>

<p>The scavenging settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-scavenging">DNS scavenging settings</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  { &#39;ea_expression_list&#39;: [],
&#39;enable_auto_reclamation&#39;: False,
&#39;enable_recurrent_scavenging&#39;: False,
&#39;enable_rr_last_queried&#39;: False,
&#39;enable_scavenging&#39;: False,
&#39;enable_zone_last_queried&#39;: False,
&#39;expression_list&#39;: [],
&#39;reclaim_associated_records&#39;: False}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>scavenging_settings is associated with the field <a href="/reference/objects/view/#view-use-scavenging-settings">use_scavenging_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### scavenging_settings examples

<div class="field-examples" data-field-example="field-scavenging-settings">

Request body example:

```json
{
  "scavenging_settings": {"value":"<scavenging_settings>"}
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "scavenging_settings": {"value":"<scavenging_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-sortlist">
<span id="sortlist"></span><span id="view-sortlist"></span><span id="view.sortlist"></span>

<h3 id="field-sortlist"><code>sortlist</code></h3>

<p>A sort list that determines the order of IP addresses in responses sent
to DNS queries.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-sortlist">DNS Sortlist</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>sortlist is associated with the field <a href="/reference/objects/view/#view-use-sortlist">use_sortlist</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### sortlist examples

<div class="field-examples" data-field-example="field-sortlist">

Request body example:

```json
{
  "sortlist": ["<sortlist>"]
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "sortlist": ["<sortlist>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-blacklist">
<span id="use-blacklist"></span><span id="view-use-blacklist"></span><span id="view.use_blacklist"></span>

<h3 id="field-use-blacklist"><code>use_blacklist</code></h3>

<p>Use flag for: blacklist_action
, blacklist_log_query, blacklist_redirect_addresses, blacklist_redirect_ttl, blacklist_rulesets, enable_blacklist</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_blacklist examples

<div class="field-examples" data-field-example="field-use-blacklist">

Request body example:

```json
{
  "use_blacklist": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_blacklist": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-force-creation-timestamp-update">
<span id="use-ddns-force-creation-timestamp-update"></span><span id="view-use-ddns-force-creation-timestamp-update"></span><span id="view.use_ddns_force_creation_timestamp_update"></span>

<h3 id="field-use-ddns-force-creation-timestamp-update"><code>use_ddns_force_creation_timestamp_update</code></h3>

<p>Use flag for: ddns_force_creation_timestamp_update</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_ddns_force_creation_timestamp_update examples

<div class="field-examples" data-field-example="field-use-ddns-force-creation-timestamp-update">

Request body example:

```json
{
  "use_ddns_force_creation_timestamp_update": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_ddns_force_creation_timestamp_update": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-patterns-restriction">
<span id="use-ddns-patterns-restriction"></span><span id="view-use-ddns-patterns-restriction"></span><span id="view.use_ddns_patterns_restriction"></span>

<h3 id="field-use-ddns-patterns-restriction"><code>use_ddns_patterns_restriction</code></h3>

<p>Use flag for: ddns_restrict_patterns_list
, ddns_restrict_patterns</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_ddns_patterns_restriction examples

<div class="field-examples" data-field-example="field-use-ddns-patterns-restriction">

Request body example:

```json
{
  "use_ddns_patterns_restriction": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_ddns_patterns_restriction": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-principal-security">
<span id="use-ddns-principal-security"></span><span id="view-use-ddns-principal-security"></span><span id="view.use_ddns_principal_security"></span>

<h3 id="field-use-ddns-principal-security"><code>use_ddns_principal_security</code></h3>

<p>Use flag for: ddns_restrict_secure
, ddns_principal_tracking, ddns_principal_group</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_ddns_principal_security examples

<div class="field-examples" data-field-example="field-use-ddns-principal-security">

Request body example:

```json
{
  "use_ddns_principal_security": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_ddns_principal_security": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-restrict-protected">
<span id="use-ddns-restrict-protected"></span><span id="view-use-ddns-restrict-protected"></span><span id="view.use_ddns_restrict_protected"></span>

<h3 id="field-use-ddns-restrict-protected"><code>use_ddns_restrict_protected</code></h3>

<p>Use flag for: ddns_restrict_protected</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_ddns_restrict_protected examples

<div class="field-examples" data-field-example="field-use-ddns-restrict-protected">

Request body example:

```json
{
  "use_ddns_restrict_protected": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_ddns_restrict_protected": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-ddns-restrict-static">
<span id="use-ddns-restrict-static"></span><span id="view-use-ddns-restrict-static"></span><span id="view.use_ddns_restrict_static"></span>

<h3 id="field-use-ddns-restrict-static"><code>use_ddns_restrict_static</code></h3>

<p>Use flag for: ddns_restrict_static</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_ddns_restrict_static examples

<div class="field-examples" data-field-example="field-use-ddns-restrict-static">

Request body example:

```json
{
  "use_ddns_restrict_static": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_ddns_restrict_static": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dns64">
<span id="use-dns64"></span><span id="view-use-dns64"></span><span id="view.use_dns64"></span>

<h3 id="field-use-dns64"><code>use_dns64</code></h3>

<p>Use flag for: dns64_enabled
, dns64_groups</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_dns64 examples

<div class="field-examples" data-field-example="field-use-dns64">

Request body example:

```json
{
  "use_dns64": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_dns64": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-dnssec">
<span id="use-dnssec"></span><span id="view-use-dnssec"></span><span id="view.use_dnssec"></span>

<h3 id="field-use-dnssec"><code>use_dnssec</code></h3>

<p>Use flag for: dnssec_enabled
, dnssec_expired_signatures_enabled, dnssec_validation_enabled, dnssec_trusted_keys</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_dnssec examples

<div class="field-examples" data-field-example="field-use-dnssec">

Request body example:

```json
{
  "use_dnssec": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_dnssec": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-edns-udp-size">
<span id="use-edns-udp-size"></span><span id="view-use-edns-udp-size"></span><span id="view.use_edns_udp_size"></span>

<h3 id="field-use-edns-udp-size"><code>use_edns_udp_size</code></h3>

<p>Use flag for: edns_udp_size</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_edns_udp_size examples

<div class="field-examples" data-field-example="field-use-edns-udp-size">

Request body example:

```json
{
  "use_edns_udp_size": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_edns_udp_size": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-filter-aaaa">
<span id="use-filter-aaaa"></span><span id="view-use-filter-aaaa"></span><span id="view.use_filter_aaaa"></span>

<h3 id="field-use-filter-aaaa"><code>use_filter_aaaa</code></h3>

<p>Use flag for: filter_aaaa
, filter_aaaa_list</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_filter_aaaa examples

<div class="field-examples" data-field-example="field-use-filter-aaaa">

Request body example:

```json
{
  "use_filter_aaaa": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_filter_aaaa": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-fixed-rrset-order-fqdns">
<span id="use-fixed-rrset-order-fqdns"></span><span id="view-use-fixed-rrset-order-fqdns"></span><span id="view.use_fixed_rrset_order_fqdns"></span>

<h3 id="field-use-fixed-rrset-order-fqdns"><code>use_fixed_rrset_order_fqdns</code></h3>

<p>Use flag for: fixed_rrset_order_fqdns
, enable_fixed_rrset_order_fqdns</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_fixed_rrset_order_fqdns examples

<div class="field-examples" data-field-example="field-use-fixed-rrset-order-fqdns">

Request body example:

```json
{
  "use_fixed_rrset_order_fqdns": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_fixed_rrset_order_fqdns": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-forwarders">
<span id="use-forwarders"></span><span id="view-use-forwarders"></span><span id="view.use_forwarders"></span>

<h3 id="field-use-forwarders"><code>use_forwarders</code></h3>

<p>Use flag for: forwarders
, forward_only</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_forwarders examples

<div class="field-examples" data-field-example="field-use-forwarders">

Request body example:

```json
{
  "use_forwarders": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_forwarders": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-max-cache-ttl">
<span id="use-max-cache-ttl"></span><span id="view-use-max-cache-ttl"></span><span id="view.use_max_cache_ttl"></span>

<h3 id="field-use-max-cache-ttl"><code>use_max_cache_ttl</code></h3>

<p>Use flag for: max_cache_ttl</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_max_cache_ttl examples

<div class="field-examples" data-field-example="field-use-max-cache-ttl">

Request body example:

```json
{
  "use_max_cache_ttl": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_max_cache_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-max-ncache-ttl">
<span id="use-max-ncache-ttl"></span><span id="view-use-max-ncache-ttl"></span><span id="view.use_max_ncache_ttl"></span>

<h3 id="field-use-max-ncache-ttl"><code>use_max_ncache_ttl</code></h3>

<p>Use flag for: max_ncache_ttl</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_max_ncache_ttl examples

<div class="field-examples" data-field-example="field-use-max-ncache-ttl">

Request body example:

```json
{
  "use_max_ncache_ttl": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_max_ncache_ttl": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-max-udp-size">
<span id="use-max-udp-size"></span><span id="view-use-max-udp-size"></span><span id="view.use_max_udp_size"></span>

<h3 id="field-use-max-udp-size"><code>use_max_udp_size</code></h3>

<p>Use flag for: max_udp_size</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_max_udp_size examples

<div class="field-examples" data-field-example="field-use-max-udp-size">

Request body example:

```json
{
  "use_max_udp_size": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_max_udp_size": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-nxdomain-redirect">
<span id="use-nxdomain-redirect"></span><span id="view-use-nxdomain-redirect"></span><span id="view.use_nxdomain_redirect"></span>

<h3 id="field-use-nxdomain-redirect"><code>use_nxdomain_redirect</code></h3>

<p>Use flag for: nxdomain_redirect
, nxdomain_redirect_addresses, nxdomain_redirect_addresses_v6, nxdomain_redirect_ttl, nxdomain_log_query, nxdomain_rulesets</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_nxdomain_redirect examples

<div class="field-examples" data-field-example="field-use-nxdomain-redirect">

Request body example:

```json
{
  "use_nxdomain_redirect": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_nxdomain_redirect": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-recursion">
<span id="use-recursion"></span><span id="view-use-recursion"></span><span id="view.use_recursion"></span>

<h3 id="field-use-recursion"><code>use_recursion</code></h3>

<p>Use flag for: recursion</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_recursion examples

<div class="field-examples" data-field-example="field-use-recursion">

Request body example:

```json
{
  "use_recursion": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_recursion": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-response-rate-limiting">
<span id="use-response-rate-limiting"></span><span id="view-use-response-rate-limiting"></span><span id="view.use_response_rate_limiting"></span>

<h3 id="field-use-response-rate-limiting"><code>use_response_rate_limiting</code></h3>

<p>Use flag for: response_rate_limiting</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_response_rate_limiting examples

<div class="field-examples" data-field-example="field-use-response-rate-limiting">

Request body example:

```json
{
  "use_response_rate_limiting": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_response_rate_limiting": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-root-name-server">
<span id="use-root-name-server"></span><span id="view-use-root-name-server"></span><span id="view.use_root_name_server"></span>

<h3 id="field-use-root-name-server"><code>use_root_name_server</code></h3>

<p>Use flag for: custom_root_name_servers
, root_name_server_type</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_root_name_server examples

<div class="field-examples" data-field-example="field-use-root-name-server">

Request body example:

```json
{
  "use_root_name_server": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_root_name_server": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-rpz-drop-ip-rule">
<span id="use-rpz-drop-ip-rule"></span><span id="view-use-rpz-drop-ip-rule"></span><span id="view.use_rpz_drop_ip_rule"></span>

<h3 id="field-use-rpz-drop-ip-rule"><code>use_rpz_drop_ip_rule</code></h3>

<p>Use flag for: rpz_drop_ip_rule_enabled
, rpz_drop_ip_rule_min_prefix_length_ipv4, rpz_drop_ip_rule_min_prefix_length_ipv6</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_rpz_drop_ip_rule examples

<div class="field-examples" data-field-example="field-use-rpz-drop-ip-rule">

Request body example:

```json
{
  "use_rpz_drop_ip_rule": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_rpz_drop_ip_rule": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-rpz-qname-wait-recurse">
<span id="use-rpz-qname-wait-recurse"></span><span id="view-use-rpz-qname-wait-recurse"></span><span id="view.use_rpz_qname_wait_recurse"></span>

<h3 id="field-use-rpz-qname-wait-recurse"><code>use_rpz_qname_wait_recurse</code></h3>

<p>Use flag for: rpz_qname_wait_recurse</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_rpz_qname_wait_recurse examples

<div class="field-examples" data-field-example="field-use-rpz-qname-wait-recurse">

Request body example:

```json
{
  "use_rpz_qname_wait_recurse": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_rpz_qname_wait_recurse": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-scavenging-settings">
<span id="use-scavenging-settings"></span><span id="view-use-scavenging-settings"></span><span id="view.use_scavenging_settings"></span>

<h3 id="field-use-scavenging-settings"><code>use_scavenging_settings</code></h3>

<p>Use flag for: scavenging_settings
, last_queried_acl</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_scavenging_settings examples

<div class="field-examples" data-field-example="field-use-scavenging-settings">

Request body example:

```json
{
  "use_scavenging_settings": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_scavenging_settings": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-sortlist">
<span id="use-sortlist"></span><span id="view-use-sortlist"></span><span id="view.use_sortlist"></span>

<h3 id="field-use-sortlist"><code>use_sortlist</code></h3>

<p>Use flag for: sortlist</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | False |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>False</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### use_sortlist examples

<div class="field-examples" data-field-example="field-use-sortlist">

Request body example:

```json
{
  "use_sortlist": true
}
```

Response field example:

```json
{
  "_ref": "view/<object-reference>",
  "use_sortlist": true
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="run-scavenging">
<a id="view-run-scavenging"></a><h3>run_scavenging</h3>
<p>This function performs the scavenging of the DNS Records.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “ANALYZE”, “RECLAIM”, “ANALYZE_RECLAIM”, “RESET” ). This parameter is mandatory.
The scavenging action to perform.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-802-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-802-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-802-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-802-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-802-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-802-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-802-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-802-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-802-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-802-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-802-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-802-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-802-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-802-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/view?_return_fields=comment%2Cis_default%2Cname&_max_results=25"
```

</div>
<div id="tabs-802-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-802-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/view?_return_fields=comment%2Cis_default%2Cname&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-802-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-802-python-tab" data-language="python">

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
    "view",
    params={"_return_fields": "comment,is_default,name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-802-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-802-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/view?_return_fields=comment%2Cis_default%2Cname&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-802-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-802-go-tab" data-language="go">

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

    object := newWAPIObject("view", []string{"comment", "is_default", "name"}, nil)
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
<div id="tabs-802-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-802-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/view", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "comment,is_default,name"), ("_max_results", "25")])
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

### Regular-expression search

Field capability evidence here is from the **WAPI 2.13.7 legacy source snapshot**; migration to 2.14 has not yet been validated. Per-field documented search modifiers are authoritative.

See [Search and inheritance](/getting-started/search-and-inheritance/) for shared guidance. A search may return multiple instances of this object type; it is not a cross-object-type search.

Never use regex as an unchecked mutation target. Review all results, verify each intended object's identity and permissions, and use its explicit `_ref` only for separately approved changes.

The Search section for `comment` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/view?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-803-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-803-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-803-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-803-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-803-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-803-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-803-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-803-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-803-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-803-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-803-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-803-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-803-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-803-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "blacklist_action": "<blacklist_action>",   "blacklist_log_query": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-803-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-803-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "blacklist_action": "<blacklist_action>",   "blacklist_log_query": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-803-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-803-python-tab" data-language="python">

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
  "blacklist_action": "<blacklist_action>",
  "blacklist_log_query": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-803-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-803-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "blacklist_action": "<blacklist_action>",
  "blacklist_log_query": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-803-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-803-go-tab" data-language="go">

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
  "blacklist_action": "<blacklist_action>",
  "blacklist_log_query": true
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
<div id="tabs-803-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-803-rust-tab" data-language="rust">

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
  "blacklist_action": "<blacklist_action>",
  "blacklist_log_query": true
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

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects. Successful update operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "view/<object-reference>",
    "blacklist_action": "<blacklist_action>"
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
<tr class="row-even"><td><p>blacklist_action</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>blacklist_log_query</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>blacklist_redirect_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>blacklist_redirect_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>blacklist_rulesets</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>cloud_info</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>custom_root_name_servers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_force_creation_timestamp_update</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_principal_group</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_principal_tracking</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_restrict_patterns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_restrict_patterns_list</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_restrict_protected</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ddns_restrict_secure</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ddns_restrict_static</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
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
<tr class="row-odd"><td><p>dns64_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>dns64_groups</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_expired_signatures_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_negative_trust_anchors</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>dnssec_trusted_keys</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>dnssec_validation_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>edns_udp_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_blacklist</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>enable_fixed_rrset_order_fqdns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_match_recursive_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>extattrs</p></td>
<td><p>Extattr</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>ext</p></td>
</tr>
<tr class="row-odd"><td><p>filter_aaaa</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>filter_aaaa_list</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>fixed_rrset_order_fqdns</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>forward_only</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>forwarders</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>is_default</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>last_queried_acl</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>match_clients</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>match_destinations</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_cache_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>max_ncache_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>max_udp_size</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>mgm_private</p></td>
<td><p>Bool</p></td>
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
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>notify_delay</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nxdomain_log_query</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>nxdomain_redirect</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>nxdomain_redirect_addresses</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nxdomain_redirect_addresses_v6</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nxdomain_redirect_ttl</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>nxdomain_rulesets</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>recursion</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>response_rate_limiting</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>root_name_server_type</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>rpz_drop_ip_rule_enabled</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_drop_ip_rule_min_prefix_length_ipv4</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_drop_ip_rule_min_prefix_length_ipv6</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_qname_wait_recurse</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>scavenging_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>sortlist</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_blacklist</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_force_creation_timestamp_update</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_patterns_restriction</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_principal_security</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_ddns_restrict_protected</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_ddns_restrict_static</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_dns64</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_dnssec</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_edns_udp_size</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_filter_aaaa</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_fixed_rrset_order_fqdns</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_forwarders</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_max_cache_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_max_ncache_ttl</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_max_udp_size</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_nxdomain_redirect</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_recursion</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_response_rate_limiting</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_root_name_server</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_rpz_drop_ip_rule</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_rpz_qname_wait_recurse</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_scavenging_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>use_sortlist</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
