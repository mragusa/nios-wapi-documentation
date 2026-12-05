---
layout: "layouts/object.njk"
title: "grid:threatprotection : The Grid threat protection object."
objectName: "grid:threatprotection"
objectTitle: "The Grid threat protection object"
description: "The Grid threat protection settings."
sourcePath: "objects/grid.threatprotection.html"
permalink: "/reference/objects/grid-threatprotection/index.html"
---

<span id="module-grid:threatprotection"></span><span id="grid-threatprotection-the-grid-threat-protection-object"></span>

## Object reference

<p>References to grid:threatprotection are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the grid:threatprotection object reference has the
following components:</p>
<blockquote><ul>
<li><p>The name of the Grid.</p></li>
</ul>
</blockquote>
<dl>
<dt>Example:</dt><dd><p>grid:threatprotection/YXRwLmNsdXN0ZXJfYXRwX3Byb3BlcnRpZXMkMA:Infoblox</p>
</dd>
</dl>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:threatprotection` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Permissions</p></li>
<li><p>Global search (searches via <a href="#legacy-link">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`current_ruleset`](#field-current-ruleset) | String. | Optional/conditional | Yes | Yes | No |
| [`disable_multiple_dns_tcp_request`](#field-disable-multiple-dns-tcp-request) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_accel_resp_before_threat_protection`](#field-enable-accel-resp-before-threat-protection) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_auto_download`](#field-enable-auto-download) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_nat_rules`](#field-enable-nat-rules) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_scheduled_download`](#field-enable-scheduled-download) | Bool. | Optional/conditional | Yes | Yes | No |
| [`events_per_second_per_rule`](#field-events-per-second-per-rule) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`grid_name`](#field-grid-name) | String. | Optional/conditional | Yes | No | No |
| [`last_checked_for_update`](#field-last-checked-for-update) | Timestamp. | Optional/conditional | Yes | No | No |
| [`last_rule_update_timestamp`](#field-last-rule-update-timestamp) | Timestamp. | Optional/conditional | Yes | No | No |
| [`last_rule_update_version`](#field-last-rule-update-version) | String. | Optional/conditional | Yes | No | No |
| [`nat_rules`](#field-nat-rules) | A <a href="/reference/structs/#struct-threatprotection-natrule">NAT Threat Protection Rule</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`outbound_settings`](#field-outbound-settings) | An <a href="/reference/structs/#struct-setting-atpoutbound">Outbound settings for ATP events</a> struct. | Optional/conditional | Yes | Yes | No |
| [`rule_update_policy`](#field-rule-update-policy) | String. Valid values are: AUTOMATIC MANUAL | Optional/conditional | Yes | Yes | No |
| [`scheduled_download`](#field-scheduled-download) | A <a href="/reference/structs/#struct-setting-schedule">Schedule Setting</a> struct. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-current-ruleset">
<span id="current-ruleset"></span><span id="grid-threatprotection-current-ruleset"></span><span id="grid:threatprotection.current_ruleset"></span>

<h3 id="field-current-ruleset"><code>current_ruleset</code></h3>

<p>The current Grid ruleset.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | undefined |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>undefined</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### current_ruleset examples

<div class="field-examples" data-field-example="field-current-ruleset">

Request body example:

```json
{
  "current_ruleset": "<current_ruleset>"
}
```

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "current_ruleset": "<current_ruleset>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-multiple-dns-tcp-request">
<span id="disable-multiple-dns-tcp-request"></span><span id="grid-threatprotection-disable-multiple-dns-tcp-request"></span><span id="grid:threatprotection.disable_multiple_dns_tcp_request"></span>

<h3 id="field-disable-multiple-dns-tcp-request"><code>disable_multiple_dns_tcp_request</code></h3>

<p>Determines if multiple BIND responses via TCP connection are disabled.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### disable_multiple_dns_tcp_request examples

<div class="field-examples" data-field-example="field-disable-multiple-dns-tcp-request">

Request body example:

```json
{
  "disable_multiple_dns_tcp_request": true
}
```

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "disable_multiple_dns_tcp_request": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-accel-resp-before-threat-protection">
<span id="enable-accel-resp-before-threat-protection"></span><span id="grid-threatprotection-enable-accel-resp-before-threat-protection"></span><span id="grid:threatprotection.enable_accel_resp_before_threat_protection"></span>

<h3 id="field-enable-accel-resp-before-threat-protection"><code>enable_accel_resp_before_threat_protection</code></h3>

<p>Determines if DNS responses are sent from acceleration cache before
applying Threat Protection rules. Recommended for better performance
when using DNS Cache Acceleration.</p>

| Attribute | Value |
|---|---|
| Type | Bool. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | True |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>True</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### enable_accel_resp_before_threat_protection examples

<div class="field-examples" data-field-example="field-enable-accel-resp-before-threat-protection">

Request body example:

```json
{
  "enable_accel_resp_before_threat_protection": true
}
```

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "enable_accel_resp_before_threat_protection": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-auto-download">
<span id="enable-auto-download"></span><span id="grid-threatprotection-enable-auto-download"></span><span id="grid:threatprotection.enable_auto_download"></span>

<h3 id="field-enable-auto-download"><code>enable_auto_download</code></h3>

<p>Determines if auto download service is enabled.</p>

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



#### enable_auto_download examples

<div class="field-examples" data-field-example="field-enable-auto-download">

Request body example:

```json
{
  "enable_auto_download": true
}
```

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "enable_auto_download": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-nat-rules">
<span id="enable-nat-rules"></span><span id="grid-threatprotection-enable-nat-rules"></span><span id="grid:threatprotection.enable_nat_rules"></span>

<h3 id="field-enable-nat-rules"><code>enable_nat_rules</code></h3>

<p>Determines if NAT (Network Address Translation) mapping for
threat protection is enabled or not.</p>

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



#### enable_nat_rules examples

<div class="field-examples" data-field-example="field-enable-nat-rules">

Request body example:

```json
{
  "enable_nat_rules": true
}
```

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "enable_nat_rules": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-scheduled-download">
<span id="enable-scheduled-download"></span><span id="grid-threatprotection-enable-scheduled-download"></span><span id="grid:threatprotection.enable_scheduled_download"></span>

<h3 id="field-enable-scheduled-download"><code>enable_scheduled_download</code></h3>

<p>Determines if scheduled download is enabled.
The default frequency is once in every 24 hours if it is disabled.</p>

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



#### enable_scheduled_download examples

<div class="field-examples" data-field-example="field-enable-scheduled-download">

Request body example:

```json
{
  "enable_scheduled_download": true
}
```

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "enable_scheduled_download": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-events-per-second-per-rule">
<span id="events-per-second-per-rule"></span><span id="grid-threatprotection-events-per-second-per-rule"></span><span id="grid:threatprotection.events_per_second_per_rule"></span>

<h3 id="field-events-per-second-per-rule"><code>events_per_second_per_rule</code></h3>

<p>The number of events logged per second per rule.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### events_per_second_per_rule examples

<div class="field-examples" data-field-example="field-events-per-second-per-rule">

Request body example:

```json
{
  "events_per_second_per_rule": 10
}
```

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "events_per_second_per_rule": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-grid-name">
<span id="grid-name"></span><span id="grid-threatprotection-grid-name"></span><span id="grid:threatprotection.grid_name"></span>

<h3 id="field-grid-name"><code>grid_name</code></h3>

<p>The Grid name.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The grid_name is part of the base object.</p>
<p>The grid_name cannot be updated.</p>
<p>grid_name cannot be written.</p></div>

#### grid_name examples

<div class="field-examples" data-field-example="field-grid-name">

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "grid_name": "<grid_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-checked-for-update">
<span id="last-checked-for-update"></span><span id="grid-threatprotection-last-checked-for-update"></span><span id="grid:threatprotection.last_checked_for_update"></span>

<h3 id="field-last-checked-for-update"><code>last_checked_for_update</code></h3>

<p>The time when the Grid last checked for updates.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The last_checked_for_update cannot be updated.</p>
<p>last_checked_for_update cannot be written.</p></div>

#### last_checked_for_update examples

<div class="field-examples" data-field-example="field-last-checked-for-update">

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "last_checked_for_update": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-rule-update-timestamp">
<span id="last-rule-update-timestamp"></span><span id="grid-threatprotection-last-rule-update-timestamp"></span><span id="grid:threatprotection.last_rule_update_timestamp"></span>

<h3 id="field-last-rule-update-timestamp"><code>last_rule_update_timestamp</code></h3>

<p>The last rule update timestamp.</p>

| Attribute | Value |
|---|---|
| Type | Timestamp. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The last_rule_update_timestamp cannot be updated.</p>
<p>last_rule_update_timestamp cannot be written.</p></div>

#### last_rule_update_timestamp examples

<div class="field-examples" data-field-example="field-last-rule-update-timestamp">

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "last_rule_update_timestamp": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-last-rule-update-version">
<span id="last-rule-update-version"></span><span id="grid-threatprotection-last-rule-update-version"></span><span id="grid:threatprotection.last_rule_update_version"></span>

<h3 id="field-last-rule-update-version"><code>last_rule_update_version</code></h3>

<p>The version of last rule update.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The last_rule_update_version cannot be updated.</p>
<p>last_rule_update_version cannot be written.</p></div>

#### last_rule_update_version examples

<div class="field-examples" data-field-example="field-last-rule-update-version">

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "last_rule_update_version": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-nat-rules">
<span id="nat-rules"></span><span id="grid-threatprotection-nat-rules"></span><span id="grid:threatprotection.nat_rules"></span>

<h3 id="field-nat-rules"><code>nat_rules</code></h3>

<p>The list of NAT mapping rules for threat protection.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-threatprotection-natrule">NAT Threat Protection Rule</a> struct array. |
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



#### nat_rules examples

<div class="field-examples" data-field-example="field-nat-rules">

Request body example:

```json
{
  "nat_rules": ["<nat_rules>"]
}
```

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "nat_rules": ["<nat_rules>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-outbound-settings">
<span id="outbound-settings"></span><span id="grid-threatprotection-outbound-settings"></span><span id="grid:threatprotection.outbound_settings"></span>

<h3 id="field-outbound-settings"><code>outbound_settings</code></h3>

<p>Outbound settings for ATP events.</p>

| Attribute | Value |
|---|---|
| Type | An <a href="/reference/structs/#struct-setting-atpoutbound">Outbound settings for ATP events</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>{&#39;enable_query_fqdn&#39;: False, &#39;query_fqdn_limit&#39;: 2}
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### outbound_settings examples

<div class="field-examples" data-field-example="field-outbound-settings">

Request body example:

```json
{
  "outbound_settings": {"value":"<outbound_settings>"}
}
```

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "outbound_settings": {"value":"<outbound_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rule-update-policy">
<span id="rule-update-policy"></span><span id="grid-threatprotection-rule-update-policy"></span><span id="grid:threatprotection.rule_update_policy"></span>

<h3 id="field-rule-update-policy"><code>rule_update_policy</code></h3>

<p>The update rule policy.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: AUTOMATIC MANUAL |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | AUTOMATIC |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>AUTOMATIC</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### rule_update_policy examples

<div class="field-examples" data-field-example="field-rule-update-policy">

Request body example:

```json
{
  "rule_update_policy": "2026-01-01T00:00:00Z"
}
```

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "rule_update_policy": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-scheduled-download">
<span id="scheduled-download"></span><span id="grid-threatprotection-scheduled-download"></span><span id="grid:threatprotection.scheduled_download"></span>

<h3 id="field-scheduled-download"><code>scheduled_download</code></h3>

<p>The schedule setting for automatic rule update.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-setting-schedule">Schedule Setting</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### scheduled_download examples

<div class="field-examples" data-field-example="field-scheduled-download">

Request body example:

```json
{
  "scheduled_download": {"value":"<scheduled_download>"}
}
```

Response field example:

```json
{
  "_ref": "grid:threatprotection/<object-reference>",
  "scheduled_download": {"value":"<scheduled_download>"}
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="atp-object-reset">
<a id="grid-threatprotection-atp-object-reset"></a><h3>atp_object_reset</h3>
<p>This function is used to invoke a factory reset on an ATP object.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>atp_object</strong> ( String. ). This parameter is mandatory.
The reference to object to reset. It can be a rule, ruleset,
or a category.</p>
<p><strong>delete_custom_rules</strong> ( Bool. ). This parameter is mandatory.
Determines if custom rules will be deleted. Applicable only if
atp_object is a ruleset or a category.
The default value is “False”.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
<section id="test-atp-server-connectivity">
<a id="grid-threatprotection-test-atp-server-connectivity"></a><h3>test_atp_server_connectivity</h3>
<p>This function is used to test the connectivity to the ATP server.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>None</strong></p>
<p><strong>Output fields</strong></p>
<p><strong>error_messages</strong> ( String array. )
List of errors that occured.</p>
<p><strong>overall_status</strong> ( String. Valid values are: “SUCCESS”, “FAILED” )
Overall status of the test.</p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-288-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-288-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-288-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-288-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-288-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-288-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-288-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-288-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-288-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-288-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-288-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-288-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-288-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-288-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:threatprotection?_return_fields=grid_name&_max_results=25"
```

</div>
<div id="tabs-288-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-288-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:threatprotection?_return_fields=grid_name&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-288-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-288-python-tab" data-language="python">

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
    "grid:threatprotection",
    params={"_return_fields": "grid_name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-288-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-288-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:threatprotection?_return_fields=grid_name&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-288-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-288-go-tab" data-language="go">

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

    object := newWAPIObject("grid:threatprotection", []string{"grid_name"}, nil)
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
<div id="tabs-288-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-288-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:threatprotection", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "grid_name"), ("_max_results", "25")])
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

No regex-capable search field is established by this source snapshot.

Use the documented read/list example above to inspect this collection; no executable regex request is inferred.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-289-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-289-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-289-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-289-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-289-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-289-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-289-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-289-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-289-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-289-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-289-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-289-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-289-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-289-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "current_ruleset": "<current_ruleset>",   "disable_multiple_dns_tcp_request": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-289-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-289-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "current_ruleset": "<current_ruleset>",   "disable_multiple_dns_tcp_request": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-289-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-289-python-tab" data-language="python">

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
  "current_ruleset": "<current_ruleset>",
  "disable_multiple_dns_tcp_request": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-289-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-289-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "current_ruleset": "<current_ruleset>",
  "disable_multiple_dns_tcp_request": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-289-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-289-go-tab" data-language="go">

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
  "current_ruleset": "<current_ruleset>",
  "disable_multiple_dns_tcp_request": true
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
<div id="tabs-289-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-289-rust-tab" data-language="rust">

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
  "current_ruleset": "<current_ruleset>",
  "disable_multiple_dns_tcp_request": true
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
    "_ref": "grid:threatprotection/<object-reference>",
    "current_ruleset": "<current_ruleset>"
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
<tr class="row-even"><td><p>current_ruleset</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable_multiple_dns_tcp_request</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_accel_resp_before_threat_protection</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_auto_download</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_nat_rules</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_scheduled_download</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>events_per_second_per_rule</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>grid_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_checked_for_update</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>last_rule_update_timestamp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>last_rule_update_version</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>nat_rules</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>outbound_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rule_update_policy</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>scheduled_download</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
