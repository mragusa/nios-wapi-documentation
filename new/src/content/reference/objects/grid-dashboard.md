---
layout: "layouts/object.njk"
title: "grid:dashboard : Grid Dashboard object."
objectName: "grid:dashboard"
objectTitle: "Grid Dashboard object"
description: "The Grid Dashboard object provides a configuration interface for threshold values that are used to warn about critical ATP, RPZ and Analytics events. These threshold values are used to calculate the security status for ATP, RPZ, and Analytics."
sourcePath: "objects/grid.dashboard.html"
permalink: "/reference/objects/grid-dashboard/index.html"
---

<span id="module-grid:dashboard"></span><span id="grid-dashboard-grid-dashboard-object"></span>

## Object reference

<p>References to grid:dashboard are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the object reference is always the “GridDashboard” string.</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/grid:dashboard` | Collection query. Returns matching objects; request body is not used. |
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
| [`analytics_tunneling_event_critical_threshold`](#field-analytics-tunneling-event-critical-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`analytics_tunneling_event_warning_threshold`](#field-analytics-tunneling-event-warning-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`atp_critical_event_critical_threshold`](#field-atp-critical-event-critical-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`atp_critical_event_warning_threshold`](#field-atp-critical-event-warning-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`atp_major_event_critical_threshold`](#field-atp-major-event-critical-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`atp_major_event_warning_threshold`](#field-atp-major-event-warning-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`atp_warning_event_critical_threshold`](#field-atp-warning-event-critical-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`atp_warning_event_warning_threshold`](#field-atp-warning-event-warning-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_blocked_hit_critical_threshold`](#field-rpz-blocked-hit-critical-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_blocked_hit_warning_threshold`](#field-rpz-blocked-hit-warning-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_passthru_event_critical_threshold`](#field-rpz-passthru-event-critical-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_passthru_event_warning_threshold`](#field-rpz-passthru-event-warning-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_substituted_hit_critical_threshold`](#field-rpz-substituted-hit-critical-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`rpz_substituted_hit_warning_threshold`](#field-rpz-substituted-hit-warning-threshold) | Unsigned integer. | Optional/conditional | Yes | Yes | No |

<section class="field-detail" aria-labelledby="field-analytics-tunneling-event-critical-threshold">
<span id="analytics-tunneling-event-critical-threshold"></span><span id="grid-dashboard-analytics-tunneling-event-critical-threshold"></span><span id="grid:dashboard.analytics_tunneling_event_critical_threshold"></span>

<h3 id="field-analytics-tunneling-event-critical-threshold"><code>analytics_tunneling_event_critical_threshold</code></h3>

<p>The Grid Dashboard critical threshold for Analytics tunneling events.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The analytics_tunneling_event_critical_threshold is part of the base object.</p></div>

#### analytics_tunneling_event_critical_threshold examples

<div class="field-examples" data-field-example="field-analytics-tunneling-event-critical-threshold">

Request body example:

```json
{
  "analytics_tunneling_event_critical_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "analytics_tunneling_event_critical_threshold": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-analytics-tunneling-event-warning-threshold">
<span id="analytics-tunneling-event-warning-threshold"></span><span id="grid-dashboard-analytics-tunneling-event-warning-threshold"></span><span id="grid:dashboard.analytics_tunneling_event_warning_threshold"></span>

<h3 id="field-analytics-tunneling-event-warning-threshold"><code>analytics_tunneling_event_warning_threshold</code></h3>

<p>The Grid Dashboard warning threshold for Analytics tunneling events.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The analytics_tunneling_event_warning_threshold is part of the base object.</p></div>

#### analytics_tunneling_event_warning_threshold examples

<div class="field-examples" data-field-example="field-analytics-tunneling-event-warning-threshold">

Request body example:

```json
{
  "analytics_tunneling_event_warning_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "analytics_tunneling_event_warning_threshold": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-atp-critical-event-critical-threshold">
<span id="atp-critical-event-critical-threshold"></span><span id="grid-dashboard-atp-critical-event-critical-threshold"></span><span id="grid:dashboard.atp_critical_event_critical_threshold"></span>

<h3 id="field-atp-critical-event-critical-threshold"><code>atp_critical_event_critical_threshold</code></h3>

<p>The Grid Dashboard critical threshold for ATP critical events.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The atp_critical_event_critical_threshold is part of the base object.</p></div>

#### atp_critical_event_critical_threshold examples

<div class="field-examples" data-field-example="field-atp-critical-event-critical-threshold">

Request body example:

```json
{
  "atp_critical_event_critical_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "atp_critical_event_critical_threshold": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-atp-critical-event-warning-threshold">
<span id="atp-critical-event-warning-threshold"></span><span id="grid-dashboard-atp-critical-event-warning-threshold"></span><span id="grid:dashboard.atp_critical_event_warning_threshold"></span>

<h3 id="field-atp-critical-event-warning-threshold"><code>atp_critical_event_warning_threshold</code></h3>

<p>The Grid Dashboard warning threshold for ATP critical events.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The atp_critical_event_warning_threshold is part of the base object.</p></div>

#### atp_critical_event_warning_threshold examples

<div class="field-examples" data-field-example="field-atp-critical-event-warning-threshold">

Request body example:

```json
{
  "atp_critical_event_warning_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "atp_critical_event_warning_threshold": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-atp-major-event-critical-threshold">
<span id="atp-major-event-critical-threshold"></span><span id="grid-dashboard-atp-major-event-critical-threshold"></span><span id="grid:dashboard.atp_major_event_critical_threshold"></span>

<h3 id="field-atp-major-event-critical-threshold"><code>atp_major_event_critical_threshold</code></h3>

<p>The Grid Dashboard critical threshold for ATP major events.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 100 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>100</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The atp_major_event_critical_threshold is part of the base object.</p></div>

#### atp_major_event_critical_threshold examples

<div class="field-examples" data-field-example="field-atp-major-event-critical-threshold">

Request body example:

```json
{
  "atp_major_event_critical_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "atp_major_event_critical_threshold": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-atp-major-event-warning-threshold">
<span id="atp-major-event-warning-threshold"></span><span id="grid-dashboard-atp-major-event-warning-threshold"></span><span id="grid:dashboard.atp_major_event_warning_threshold"></span>

<h3 id="field-atp-major-event-warning-threshold"><code>atp_major_event_warning_threshold</code></h3>

<p>The Grid Dashboard warning threshold for ATP major events.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 20 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>20</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The atp_major_event_warning_threshold is part of the base object.</p></div>

#### atp_major_event_warning_threshold examples

<div class="field-examples" data-field-example="field-atp-major-event-warning-threshold">

Request body example:

```json
{
  "atp_major_event_warning_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "atp_major_event_warning_threshold": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-atp-warning-event-critical-threshold">
<span id="atp-warning-event-critical-threshold"></span><span id="grid-dashboard-atp-warning-event-critical-threshold"></span><span id="grid:dashboard.atp_warning_event_critical_threshold"></span>

<h3 id="field-atp-warning-event-critical-threshold"><code>atp_warning_event_critical_threshold</code></h3>

<p>The Grid Dashboard critical threshold for ATP warning events.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1000 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1000</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The atp_warning_event_critical_threshold is part of the base object.</p></div>

#### atp_warning_event_critical_threshold examples

<div class="field-examples" data-field-example="field-atp-warning-event-critical-threshold">

Request body example:

```json
{
  "atp_warning_event_critical_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "atp_warning_event_critical_threshold": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-atp-warning-event-warning-threshold">
<span id="atp-warning-event-warning-threshold"></span><span id="grid-dashboard-atp-warning-event-warning-threshold"></span><span id="grid:dashboard.atp_warning_event_warning_threshold"></span>

<h3 id="field-atp-warning-event-warning-threshold"><code>atp_warning_event_warning_threshold</code></h3>

<p>The Grid Dashboard warning threshold for ATP warning events.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 100 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>100</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The atp_warning_event_warning_threshold is part of the base object.</p></div>

#### atp_warning_event_warning_threshold examples

<div class="field-examples" data-field-example="field-atp-warning-event-warning-threshold">

Request body example:

```json
{
  "atp_warning_event_warning_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "atp_warning_event_warning_threshold": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-blocked-hit-critical-threshold">
<span id="rpz-blocked-hit-critical-threshold"></span><span id="grid-dashboard-rpz-blocked-hit-critical-threshold"></span><span id="grid:dashboard.rpz_blocked_hit_critical_threshold"></span>

<h3 id="field-rpz-blocked-hit-critical-threshold"><code>rpz_blocked_hit_critical_threshold</code></h3>

<p>The critical threshold value for blocked RPZ hits in the Grid
dashboard.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 100 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>100</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The rpz_blocked_hit_critical_threshold is part of the base object.</p></div>

#### rpz_blocked_hit_critical_threshold examples

<div class="field-examples" data-field-example="field-rpz-blocked-hit-critical-threshold">

Request body example:

```json
{
  "rpz_blocked_hit_critical_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "rpz_blocked_hit_critical_threshold": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-blocked-hit-warning-threshold">
<span id="rpz-blocked-hit-warning-threshold"></span><span id="grid-dashboard-rpz-blocked-hit-warning-threshold"></span><span id="grid:dashboard.rpz_blocked_hit_warning_threshold"></span>

<h3 id="field-rpz-blocked-hit-warning-threshold"><code>rpz_blocked_hit_warning_threshold</code></h3>

<p>The warning threshold value for blocked RPZ hits in the Grid dashboard.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 10 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>10</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The rpz_blocked_hit_warning_threshold is part of the base object.</p></div>

#### rpz_blocked_hit_warning_threshold examples

<div class="field-examples" data-field-example="field-rpz-blocked-hit-warning-threshold">

Request body example:

```json
{
  "rpz_blocked_hit_warning_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "rpz_blocked_hit_warning_threshold": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-passthru-event-critical-threshold">
<span id="rpz-passthru-event-critical-threshold"></span><span id="grid-dashboard-rpz-passthru-event-critical-threshold"></span><span id="grid:dashboard.rpz_passthru_event_critical_threshold"></span>

<h3 id="field-rpz-passthru-event-critical-threshold"><code>rpz_passthru_event_critical_threshold</code></h3>

<p>The Grid Dashboard critical threshold for RPZ passthru events.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 1000 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>1000</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The rpz_passthru_event_critical_threshold is part of the base object.</p></div>

#### rpz_passthru_event_critical_threshold examples

<div class="field-examples" data-field-example="field-rpz-passthru-event-critical-threshold">

Request body example:

```json
{
  "rpz_passthru_event_critical_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "rpz_passthru_event_critical_threshold": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-passthru-event-warning-threshold">
<span id="rpz-passthru-event-warning-threshold"></span><span id="grid-dashboard-rpz-passthru-event-warning-threshold"></span><span id="grid:dashboard.rpz_passthru_event_warning_threshold"></span>

<h3 id="field-rpz-passthru-event-warning-threshold"><code>rpz_passthru_event_warning_threshold</code></h3>

<p>The Grid Dashboard warning threshold for RPZ passthru events.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 100 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>100</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The rpz_passthru_event_warning_threshold is part of the base object.</p></div>

#### rpz_passthru_event_warning_threshold examples

<div class="field-examples" data-field-example="field-rpz-passthru-event-warning-threshold">

Request body example:

```json
{
  "rpz_passthru_event_warning_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "rpz_passthru_event_warning_threshold": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-substituted-hit-critical-threshold">
<span id="rpz-substituted-hit-critical-threshold"></span><span id="grid-dashboard-rpz-substituted-hit-critical-threshold"></span><span id="grid:dashboard.rpz_substituted_hit_critical_threshold"></span>

<h3 id="field-rpz-substituted-hit-critical-threshold"><code>rpz_substituted_hit_critical_threshold</code></h3>

<p>The critical threshold value for substituted RPZ hits in the Grid
dashboard.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 10 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>10</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The rpz_substituted_hit_critical_threshold is part of the base object.</p></div>

#### rpz_substituted_hit_critical_threshold examples

<div class="field-examples" data-field-example="field-rpz-substituted-hit-critical-threshold">

Request body example:

```json
{
  "rpz_substituted_hit_critical_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "rpz_substituted_hit_critical_threshold": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-rpz-substituted-hit-warning-threshold">
<span id="rpz-substituted-hit-warning-threshold"></span><span id="grid-dashboard-rpz-substituted-hit-warning-threshold"></span><span id="grid:dashboard.rpz_substituted_hit_warning_threshold"></span>

<h3 id="field-rpz-substituted-hit-warning-threshold"><code>rpz_substituted_hit_warning_threshold</code></h3>

<p>The warning threshold value for substituted RPZ hits in the Grid
dashboard.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The rpz_substituted_hit_warning_threshold is part of the base object.</p></div>

#### rpz_substituted_hit_warning_threshold examples

<div class="field-examples" data-field-example="field-rpz-substituted-hit-warning-threshold">

Request body example:

```json
{
  "rpz_substituted_hit_warning_threshold": 10
}
```

Response field example:

```json
{
  "_ref": "grid:dashboard/<object-reference>",
  "rpz_substituted_hit_warning_threshold": 10
}
```

</div>

</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-265-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-265-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-265-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-265-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-265-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-265-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-265-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-265-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-265-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-265-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-265-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-265-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-265-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-265-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:dashboard?_return_fields=analytics_tunneling_event_critical_threshold%2Canalytics_tunneling_event_warning_threshold%2Catp_critical_event_critical_threshold%2Catp_critical_event_warning_threshold&_max_results=25"
```

</div>
<div id="tabs-265-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-265-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/grid:dashboard?_return_fields=analytics_tunneling_event_critical_threshold%2Canalytics_tunneling_event_warning_threshold%2Catp_critical_event_critical_threshold%2Catp_critical_event_warning_threshold&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-265-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-265-python-tab" data-language="python">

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
    "grid:dashboard",
    params={"_return_fields": "analytics_tunneling_event_critical_threshold,analytics_tunneling_event_warning_threshold,atp_critical_event_critical_threshold,atp_critical_event_warning_threshold", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-265-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-265-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/grid:dashboard?_return_fields=analytics_tunneling_event_critical_threshold%2Canalytics_tunneling_event_warning_threshold%2Catp_critical_event_critical_threshold%2Catp_critical_event_warning_threshold&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-265-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-265-go-tab" data-language="go">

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

    object := newWAPIObject("grid:dashboard", []string{"analytics_tunneling_event_critical_threshold", "analytics_tunneling_event_warning_threshold", "atp_critical_event_critical_threshold", "atp_critical_event_warning_threshold"}, nil)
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
<div id="tabs-265-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-265-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/grid:dashboard", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "analytics_tunneling_event_critical_threshold,analytics_tunneling_event_warning_threshold,atp_critical_event_critical_threshold,atp_critical_event_warning_threshold"), ("_max_results", "25")])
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
<button id="tabs-266-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-266-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-266-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-266-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-266-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-266-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-266-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-266-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-266-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-266-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-266-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-266-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-266-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-266-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "analytics_tunneling_event_critical_threshold": 10,   "analytics_tunneling_event_warning_threshold": 10 }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-266-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-266-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "analytics_tunneling_event_critical_threshold": 10,   "analytics_tunneling_event_warning_threshold": 10 }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-266-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-266-python-tab" data-language="python">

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
  "analytics_tunneling_event_critical_threshold": 10,
  "analytics_tunneling_event_warning_threshold": 10
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-266-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-266-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "analytics_tunneling_event_critical_threshold": 10,
  "analytics_tunneling_event_warning_threshold": 10
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-266-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-266-go-tab" data-language="go">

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
  "analytics_tunneling_event_critical_threshold": 10,
  "analytics_tunneling_event_warning_threshold": 10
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
<div id="tabs-266-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-266-rust-tab" data-language="rust">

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
  "analytics_tunneling_event_critical_threshold": 10,
  "analytics_tunneling_event_warning_threshold": 10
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
    "_ref": "grid:dashboard/<object-reference>",
    "analytics_tunneling_event_critical_threshold": 10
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
<tr class="row-even"><td><p>analytics_tunneling_event_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>analytics_tunneling_event_warning_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>atp_critical_event_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>atp_critical_event_warning_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>atp_major_event_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>atp_major_event_warning_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>atp_warning_event_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>atp_warning_event_warning_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_blocked_hit_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_blocked_hit_warning_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_passthru_event_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_passthru_event_warning_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>rpz_substituted_hit_critical_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>rpz_substituted_hit_warning_threshold</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
