---
layout: "layouts/object.njk"
title: "notification:rule : Notification rule object."
objectName: "notification:rule"
objectTitle: "Notification rule object"
description: "Notification rule specifies the server to which this rule is applicable, certain conditions (i.e. triggers), and the action to be taken when the rule is hit. It also specifies where this rule engine is configured to be run."
sourcePath: "objects/notification.rule.html"
permalink: "/reference/objects/notification-rule/index.html"
---

<span id="module-notification:rule"></span><span id="notification-rule-notification-rule-object"></span>

## Object reference

<p>References to notification:rule are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of a notification rule reference has the following components:</p>
<blockquote><ul>
<li><p>The name of the notification rule</p></li>
</ul>
</blockquote>
<p>Example: notification:rule/ZG5zLm5ldHdvcmtfdmlldyQxMTk:rule1</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/notification:rule` | Collection query. Returns matching objects; request body is not used. |
| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |
| POST | `https://<host>/wapi/v2.13.7/notification:rule` | Create operation against the object collection. Request body contains writable fields. |
| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |
| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Restrictions

<p>The object does not support the following operations:</p>
<ul>
<li><p>Scheduling</p></li>
<li><p>CSV export</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

- `event_type`
- `expression_list`
- `name`
- `notification_action`
- `notification_target`

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`all_members`](#field-all-members) | Bool. | Optional/conditional | Yes | Yes | No |
| [`comment`](#field-comment) | String. | Optional/conditional | Yes | Yes | Yes |
| [`disable`](#field-disable) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_event_deduplication`](#field-enable-event-deduplication) | Bool. | Optional/conditional | Yes | Yes | No |
| [`enable_event_deduplication_log`](#field-enable-event-deduplication-log) | Bool. | Optional/conditional | Yes | Yes | No |
| [`event_deduplication_fields`](#field-event-deduplication-fields) | Enum values array. Valid values are: DISCOVERER DUID DXL_TOPIC IP_ADDRESS MAC_ADDRESS NETWORK NETWORK_VIEW OPERATION_TYPE QUERY_FQDN QUERY_NAME QUERY_TYPE RPZ_POLICY RPZ_TYPE RULE_ACTION RULE_CATEGORY RULE_SEVERITY RULE_SID SOURCE_IP SOURCE_PORT | Optional/conditional | Yes | Yes | No |
| [`event_deduplication_lookback_period`](#field-event-deduplication-lookback-period) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`event_priority`](#field-event-priority) | String. | Optional/conditional | Yes | Yes | Yes |
| [`event_type`](#field-event-type) | String. Valid values are: ANALYTICS_DNS_TUNNEL DB_CHANGE_DHCP_FIXED_ADDRESS_IPV4 DB_CHANGE_DHCP_FIXED_ADDRESS_IPV6 DB_CHANGE_DHCP_NETWORK_IPV4 DB_CHANGE_DHCP_NETWORK_IPV6 DB_CHANGE_DHCP_RANGE_IPV4 DB_CHANGE_DHCP_RANGE_IPV6 DB_CHANGE_DNS_DISCOVERY_DATA DB_CHANGE_DNS_HOST_ADDRESS_IPV4 DB_CHANGE_DNS_HOST_ADDRESS_IPV6 DB_CHANGE_DNS_RECORD DB_CHANGE_DNS_ZONE DHCP_LEASES DNS_RPZ DXL_EVENT_SUBSCRIBER IPAM SCHEDULE SECURITY_ADP | Required | Yes | Yes | Yes |
| [`expression_list`](#field-expression-list) | A <a href="/reference/structs/#struct-notification-ruleexpressionop">Notification rule expression operand</a> struct array. | Required | Yes | Yes | No |
| [`name`](#field-name) | String. Values with leading or trailing white space are not valid for this field. | Required | Yes | Yes | Yes |
| [`notification_action`](#field-notification-action) | String. Valid values are: CISCOISE_PUBLISH CISCOISE_QUARANTINE RESTAPI_TEMPLATE_INSTANCE | Required | Yes | Yes | Yes |
| [`notification_target`](#field-notification-target) | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Required | Yes | Yes | Yes |
| [`publish_settings`](#field-publish-settings) | A <a href="/reference/structs/#struct-ciscoise-publishsetting">Cisco ISE publish settings struct</a> struct. | Optional/conditional | Yes | Yes | No |
| [`scheduled_event`](#field-scheduled-event) | A <a href="/reference/structs/#struct-setting-schedule">Schedule Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`selected_members`](#field-selected-members) | String array. | Optional/conditional | Yes | Yes | No |
| [`template_instance`](#field-template-instance) | A <a href="/reference/structs/#struct-notification-rest-templateinstance">Notification REST template instance</a> struct. | Optional/conditional | Yes | Yes | No |
| [`use_publish_settings`](#field-use-publish-settings) | Bool. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-all-members">
<span id="all-members"></span><span id="notification-rule-all-members"></span><span id="notification:rule.all_members"></span>

<h3 id="field-all-members"><code>all_members</code></h3>

<p>Determines whether the notification rule is applied on all members or
not. When this is set to False, the notification rule is applied only
on selected_members.</p>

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



#### all_members examples

<div class="field-examples" data-field-example="field-all-members">

Request body example:

```json
{
  "all_members": true
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "all_members": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-comment">
<span id="comment"></span><span id="notification-rule-comment"></span><span id="notification:rule.comment"></span>

<h3 id="field-comment"><code>comment</code></h3>

<p>The notification rule descriptive comment.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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



#### comment examples

<div class="field-examples" data-field-example="field-comment">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/notification:rule?comment=%3Ccomment%3E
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
  "_ref": "notification:rule/<object-reference>",
  "comment": "<comment>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable">
<span id="disable"></span><span id="notification-rule-disable"></span><span id="notification:rule.disable"></span>

<h3 id="field-disable"><code>disable</code></h3>

<p>Determines whether a notification rule is disabled or not.
When this is set to False, the notification rule is enabled.</p>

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
  "_ref": "notification:rule/<object-reference>",
  "disable": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-event-deduplication">
<span id="enable-event-deduplication"></span><span id="notification-rule-enable-event-deduplication"></span><span id="notification:rule.enable_event_deduplication"></span>

<h3 id="field-enable-event-deduplication"><code>enable_event_deduplication</code></h3>

<p>Determines whether the notification rule for event deduplication is
enabled. Note that to enable event deduplication, you must set at
least one deduplication field.</p>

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



#### enable_event_deduplication examples

<div class="field-examples" data-field-example="field-enable-event-deduplication">

Request body example:

```json
{
  "enable_event_deduplication": true
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "enable_event_deduplication": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-enable-event-deduplication-log">
<span id="enable-event-deduplication-log"></span><span id="notification-rule-enable-event-deduplication-log"></span><span id="notification:rule.enable_event_deduplication_log"></span>

<h3 id="field-enable-event-deduplication-log"><code>enable_event_deduplication_log</code></h3>

<p>Determines whether the notification rule for the event deduplication
syslog is enabled.</p>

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



#### enable_event_deduplication_log examples

<div class="field-examples" data-field-example="field-enable-event-deduplication-log">

Request body example:

```json
{
  "enable_event_deduplication_log": true
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "enable_event_deduplication_log": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-event-deduplication-fields">
<span id="event-deduplication-fields"></span><span id="notification-rule-event-deduplication-fields"></span><span id="notification:rule.event_deduplication_fields"></span>

<h3 id="field-event-deduplication-fields"><code>event_deduplication_fields</code></h3>

<p>The list of fields that must be used in the notification rule for
event deduplication.</p>

| Attribute | Value |
|---|---|
| Type | Enum values array. Valid values are: DISCOVERER DUID DXL_TOPIC IP_ADDRESS MAC_ADDRESS NETWORK NETWORK_VIEW OPERATION_TYPE QUERY_FQDN QUERY_NAME QUERY_TYPE RPZ_POLICY RPZ_TYPE RULE_ACTION RULE_CATEGORY RULE_SEVERITY RULE_SID SOURCE_IP SOURCE_PORT |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### event_deduplication_fields examples

<div class="field-examples" data-field-example="field-event-deduplication-fields">

Request body example:

```json
{
  "event_deduplication_fields": ["<event_deduplication_fields>"]
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "event_deduplication_fields": ["<event_deduplication_fields>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-event-deduplication-lookback-period">
<span id="event-deduplication-lookback-period"></span><span id="notification-rule-event-deduplication-lookback-period"></span><span id="notification:rule.event_deduplication_lookback_period"></span>

<h3 id="field-event-deduplication-lookback-period"><code>event_deduplication_lookback_period</code></h3>

<p>The lookback period for the notification rule for event deduplication.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 600 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>600</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### event_deduplication_lookback_period examples

<div class="field-examples" data-field-example="field-event-deduplication-lookback-period">

Request body example:

```json
{
  "event_deduplication_lookback_period": 10
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "event_deduplication_lookback_period": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-event-priority">
<span id="event-priority"></span><span id="notification-rule-event-priority"></span><span id="notification:rule.event_priority"></span>

<h3 id="field-event-priority"><code>event_priority</code></h3>

<p>Event priority.</p>

| Attribute | Value |
|---|---|
| Type | String. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |
| Default | NORMAL |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>NORMAL</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul></div>



#### event_priority examples

<div class="field-examples" data-field-example="field-event-priority">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/notification:rule?event_priority=%3Cevent_priority%3E
```

Request body example:

```json
{
  "event_priority": "<event_priority>"
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "event_priority": "<event_priority>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-event-type">
<span id="event-type"></span><span id="notification-rule-event-type"></span><span id="notification:rule.event_type"></span>

<h3 id="field-event-type"><code>event_type</code></h3>

<p>The notification rule event type.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: ANALYTICS_DNS_TUNNEL DB_CHANGE_DHCP_FIXED_ADDRESS_IPV4 DB_CHANGE_DHCP_FIXED_ADDRESS_IPV6 DB_CHANGE_DHCP_NETWORK_IPV4 DB_CHANGE_DHCP_NETWORK_IPV6 DB_CHANGE_DHCP_RANGE_IPV4 DB_CHANGE_DHCP_RANGE_IPV6 DB_CHANGE_DNS_DISCOVERY_DATA DB_CHANGE_DNS_HOST_ADDRESS_IPV4 DB_CHANGE_DNS_HOST_ADDRESS_IPV6 DB_CHANGE_DNS_RECORD DB_CHANGE_DNS_ZONE DHCP_LEASES DNS_RPZ DXL_EVENT_SUBSCRIBER IPAM SCHEDULE SECURITY_ADP |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The event_type is part of the base object.</p></div>

#### event_type examples

<div class="field-examples" data-field-example="field-event-type">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/notification:rule?event_type=%3Cevent_type%3E
```

Request body example:

```json
{
  "event_type": "<event_type>"
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "event_type": "<event_type>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-expression-list">
<span id="expression-list"></span><span id="notification-rule-expression-list"></span><span id="notification:rule.expression_list"></span>

<h3 id="field-expression-list"><code>expression_list</code></h3>

<p>The notification rule expression list.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-notification-ruleexpressionop">Notification rule expression operand</a> struct array. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### expression_list examples

<div class="field-examples" data-field-example="field-expression-list">

Request body example:

```json
{
  "expression_list": ["<expression_list>"]
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "expression_list": ["<expression_list>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-name">
<span id="name"></span><span id="notification-rule-name"></span><span id="notification:rule.name"></span>

<h3 id="field-name"><code>name</code></h3>

<p>The notification rule name.</p>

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

<p>The name is part of the base object.</p>
<p>The name cannot be updated.</p></div>

#### name examples

<div class="field-examples" data-field-example="field-name">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/notification:rule?name=%3Cname%3E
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
  "_ref": "notification:rule/<object-reference>",
  "name": "<name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-notification-action">
<span id="notification-action"></span><span id="notification-rule-notification-action"></span><span id="notification:rule.notification_action"></span>

<h3 id="field-notification-action"><code>notification_action</code></h3>

<p>The notification rule action is applied if
expression list evaluates to True.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: CISCOISE_PUBLISH CISCOISE_QUARANTINE RESTAPI_TEMPLATE_INSTANCE |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The notification_action is part of the base object.</p></div>

#### notification_action examples

<div class="field-examples" data-field-example="field-notification-action">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/notification:rule?notification_action=%3Cnotification_action%3E
```

Request body example:

```json
{
  "notification_action": "<notification_action>"
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "notification_action": "<notification_action>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-notification-target">
<span id="notification-target"></span><span id="notification-rule-notification-target"></span><span id="notification:rule.notification_target"></span>

<h3 id="field-notification-target"><code>notification_target</code></h3>

<p>The notification target.</p>

| Attribute | Value |
|---|---|
| Type | String. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | Required on create |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | Yes |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The field is required on creation.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The notification_target is part of the base object.</p></div>

#### notification_target examples

<div class="field-examples" data-field-example="field-notification-target">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/notification:rule?notification_target=%3Cnotification_target%3E
```

Request body example:

```json
{
  "notification_target": "<notification_target>"
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "notification_target": "<notification_target>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-publish-settings">
<span id="publish-settings"></span><span id="notification-rule-publish-settings"></span><span id="notification:rule.publish_settings"></span>

<h3 id="field-publish-settings"><code>publish_settings</code></h3>

<p>The publish settings.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-ciscoise-publishsetting">Cisco ISE publish settings struct</a> struct. |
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

<p>publish_settings is associated with the field <a href="/reference/objects/notification-rule/#notification-rule-use-publish-settings">use_publish_settings</a> (see <a href="/reference/glossary/#glossary-use">use flag</a>).</p></div>

#### publish_settings examples

<div class="field-examples" data-field-example="field-publish-settings">

Request body example:

```json
{
  "publish_settings": {"value":"<publish_settings>"}
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "publish_settings": {"value":"<publish_settings>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-scheduled-event">
<span id="scheduled-event"></span><span id="notification-rule-scheduled-event"></span><span id="notification:rule.scheduled_event"></span>

<h3 id="field-scheduled-event"><code>scheduled_event</code></h3>

<p>Schedule setting that must be specified if event_type is SCHEDULE.</p>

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



#### scheduled_event examples

<div class="field-examples" data-field-example="field-scheduled-event">

Request body example:

```json
{
  "scheduled_event": {"value":"<scheduled_event>"}
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "scheduled_event": {"value":"<scheduled_event>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-selected-members">
<span id="selected-members"></span><span id="notification-rule-selected-members"></span><span id="notification:rule.selected_members"></span>

<h3 id="field-selected-members"><code>selected_members</code></h3>

<p>The list of the members on which the notification rule is applied.</p>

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



#### selected_members examples

<div class="field-examples" data-field-example="field-selected-members">

Request body example:

```json
{
  "selected_members": ["<selected_members>"]
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "selected_members": ["<selected_members>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-template-instance">
<span id="template-instance"></span><span id="notification-rule-template-instance"></span><span id="notification:rule.template_instance"></span>

<h3 id="field-template-instance"><code>template_instance</code></h3>

<p>The notification REST template instance.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-notification-rest-templateinstance">Notification REST template instance</a> struct. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### template_instance examples

<div class="field-examples" data-field-example="field-template-instance">

Request body example:

```json
{
  "template_instance": {"value":"<template_instance>"}
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "template_instance": {"value":"<template_instance>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-use-publish-settings">
<span id="use-publish-settings"></span><span id="notification-rule-use-publish-settings"></span><span id="notification:rule.use_publish_settings"></span>

<h3 id="field-use-publish-settings"><code>use_publish_settings</code></h3>

<p>Use flag for: publish_settings</p>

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



#### use_publish_settings examples

<div class="field-examples" data-field-example="field-use-publish-settings">

Request body example:

```json
{
  "use_publish_settings": true
}
```

Response field example:

```json
{
  "_ref": "notification:rule/<object-reference>",
  "use_publish_settings": true
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="trigger-outbound">
<a id="notification-rule-trigger-outbound"></a><h3>trigger_outbound</h3>
<p>Test notification rules by user created event.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>event_text</strong> ( String. ). This parameter is mandatory.
The event to trigger notification rule in a JSON text string.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-456-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-456-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-456-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-456-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-456-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-456-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-456-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-456-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-456-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-456-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-456-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-456-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-456-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-456-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rule?_return_fields=event_type%2Cname%2Cnotification_action%2Cnotification_target&_max_results=25"
```

</div>
<div id="tabs-456-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-456-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rule?_return_fields=event_type%2Cname%2Cnotification_action%2Cnotification_target&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-456-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-456-python-tab" data-language="python">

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
    "notification:rule",
    params={"_return_fields": "event_type,name,notification_action,notification_target", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-456-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-456-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/notification:rule?_return_fields=event_type%2Cname%2Cnotification_action%2Cnotification_target&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-456-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-456-go-tab" data-language="go">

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

    object := newWAPIObject("notification:rule", []string{"event_type", "name", "notification_action", "notification_target"}, nil)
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
<div id="tabs-456-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-456-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/notification:rule", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "event_type,name,notification_action,notification_target"), ("_max_results", "25")])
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
https://GRID_HOST/wapi/v2.13.7/notification:rule?comment%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-457-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-457-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-457-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-457-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-457-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-457-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-457-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-457-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-457-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-457-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-457-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-457-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-457-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-457-curl-tab" data-language="curl">

```bash
# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '{   "event_type": "<event_type>",   "expression_list": "<expression_list>",   "name": "<name>",   "notification_action": "<notification_action>",   "notification_target": "<notification_target>" }' \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rule"
```

</div>
<div id="tabs-457-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-457-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='{   "event_type": "<event_type>",   "expression_list": "<expression_list>",   "name": "<name>",   "notification_action": "<notification_action>",   "notification_target": "<notification_target>" }'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${WAPI_HOST}/wapi/v2.13.7/notification:rule"
```

</div>
<div id="tabs-457-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-457-python-tab" data-language="python">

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
  "event_type": "<event_type>",
  "expression_list": "<expression_list>",
  "name": "<name>",
  "notification_action": "<notification_action>",
  "notification_target": "<notification_target>"
}

# Create operations target the object collection endpoint.
response = wapi.post("notification:rule", json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-457-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-457-powershell-tab" data-language="powershell">

```powershell
# Replace placeholder payload values with valid data for your Grid.
$Body = @'
{
  "event_type": "<event_type>",
  "expression_list": "<expression_list>",
  "name": "<name>",
  "notification_action": "<notification_action>",
  "notification_target": "<notification_target>"
}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/notification:rule"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-457-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-457-go-tab" data-language="go">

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
  "event_type": "<event_type>",
  "expression_list": "<expression_list>",
  "name": "<name>",
  "notification_action": "<notification_action>",
  "notification_target": "<notification_target>"
}`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("notification:rule", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}
```

</div>
<div id="tabs-457-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-457-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/notification:rule", host);
    let payload: Value = serde_json::from_str(r#"{
  "event_type": "<event_type>",
  "expression_list": "<expression_list>",
  "name": "<name>",
  "notification_action": "<notification_action>",
  "notification_target": "<notification_target>"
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
<button id="tabs-458-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-458-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-458-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-458-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-458-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-458-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-458-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-458-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-458-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-458-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-458-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-458-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-458-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-458-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "all_members": true,   "comment": "<comment>" }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-458-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-458-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "all_members": true,   "comment": "<comment>" }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-458-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-458-python-tab" data-language="python">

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
  "all_members": True,
  "comment": "<comment>"
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-458-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-458-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "all_members": true,
  "comment": "<comment>"
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-458-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-458-go-tab" data-language="go">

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
  "all_members": true,
  "comment": "<comment>"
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
<div id="tabs-458-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-458-rust-tab" data-language="rust">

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
  "all_members": true,
  "comment": "<comment>"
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
<button id="tabs-459-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-459-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-459-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-459-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-459-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-459-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-459-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-459-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-459-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-459-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-459-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-459-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-459-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-459-curl-tab" data-language="curl">

```bash
# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Accept: application/json"   --request DELETE   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-459-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-459-bash-tab" data-language="bash">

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
<div id="tabs-459-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-459-python-tab" data-language="python">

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
<div id="tabs-459-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-459-powershell-tab" data-language="powershell">

```powershell
# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
```

</div>
<div id="tabs-459-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-459-go-tab" data-language="go">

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
<div id="tabs-459-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-459-rust-tab" data-language="rust">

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

Successful collection GET requests return matching objects. Successful create operations commonly return an object reference string unless return-field options request an object. Successful update operations commonly return an object reference string unless return-field options request an object. Successful delete operations commonly return the deleted object reference string.

```json
[
  {
    "_ref": "notification:rule/<object-reference>",
    "all_members": true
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
<tr class="row-even"><td><p>all_members</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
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
<tr class="row-even"><td><p>disable</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>enable_event_deduplication</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>enable_event_deduplication_log</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>event_deduplication_fields</p></td>
<td><p>[Enum]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>event_deduplication_lookback_period</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>event_priority</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>event_type</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>expression_list</p></td>
<td><p>[struct]</p></td>
<td><p>Y</p></td>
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
<tr class="row-odd"><td><p>notification_action</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>notification_target</p></td>
<td><p>String</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>publish_settings</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>scheduled_event</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>selected_members</p></td>
<td><p>[String]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>template_instance</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>use_publish_settings</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
