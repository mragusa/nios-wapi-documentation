---
layout: "layouts/object.njk"
title: "discoverytask : The discovery task object."
objectName: "discoverytask"
objectTitle: "The discovery task object"
description: "Represents the configuration of network discovery jobs. Configuration parameters have control over the behavior of network discovery jobs."
sourcePath: "objects/discoverytask.html"
permalink: "/reference/objects/discoverytask/index.html"
---

<span id="module-discoverytask"></span><span id="discoverytask-the-discovery-task-object"></span>

## Object reference

<p>References to discoverytask are <a href="/getting-started/overview/#glossary-references">object references</a>.</p>
<p>The <em>name</em> part of the discovery task object reference has the
following components:</p>
<blockquote><ul>
<li><p>discovery_task_oid</p></li>
</ul>
</blockquote>
<p>Example: discoverytask/ZG5zLm5ldHdvcmtfdmlldyQxMTk:current</p>

## Endpoints

| Method | URL | Behavior |
|---|---|---|
| GET | `https://<host>/wapi/v2.13.7/discoverytask` | Collection query. Returns matching objects; request body is not used. |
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
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>

## Required fields for create

This object has no required create fields documented in the source reference, or creation is not supported.

## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`csv_file_name`](#field-csv-file-name) | String. | Optional/conditional | Yes | No | No |
| [`disable_ip_scanning`](#field-disable-ip-scanning) | Bool. | Optional/conditional | Yes | Yes | No |
| [`disable_vmware_scanning`](#field-disable-vmware-scanning) | Bool. | Optional/conditional | Yes | Yes | No |
| [`discovery_task_oid`](#field-discovery-task-oid) | String. | Optional/conditional | Yes | No | Yes |
| [`member_name`](#field-member-name) | String. | Optional/conditional | Yes | Yes | No |
| [`merge_data`](#field-merge-data) | Bool. | Optional/conditional | Yes | Yes | No |
| [`mode`](#field-mode) | String. Valid values are: CSV FULL ICMP NETBIOS TCP | Optional/conditional | Yes | Yes | No |
| [`network_view`](#field-network-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`networks`](#field-networks) | A <a href="#legacy-link">network</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. | Optional/conditional | Yes | Yes | No |
| [`ping_retries`](#field-ping-retries) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`ping_timeout`](#field-ping-timeout) | Unsigned integer. | Optional/conditional | Yes | Yes | No |
| [`scheduled_run`](#field-scheduled-run) | A <a href="/reference/structs/#struct-setting-schedule">Schedule Setting</a> struct. | Optional/conditional | Yes | Yes | No |
| [`state`](#field-state) | String. Valid values are: COMPLETE END_PENDING ERROR PAUSED PAUSE_PENDING RUNNING | Optional/conditional | Yes | No | No |
| [`state_time`](#field-state-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`status`](#field-status) | String. | Optional/conditional | Yes | No | No |
| [`status_time`](#field-status-time) | Timestamp. | Optional/conditional | Yes | No | No |
| [`tcp_ports`](#field-tcp-ports) | A <a href="/reference/structs/#struct-discoverytaskport">The network discovery TCP port</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`tcp_scan_technique`](#field-tcp-scan-technique) | String. Valid values are: CONNECT SYN | Optional/conditional | Yes | Yes | No |
| [`v_network_view`](#field-v-network-view) | String. Values with leading or trailing white space are not valid for this field. | Optional/conditional | Yes | Yes | No |
| [`vservers`](#field-vservers) | A <a href="/reference/structs/#struct-discoverytaskvserver">VMWare discovery server</a> struct array. | Optional/conditional | Yes | Yes | No |
| [`warning`](#field-warning) | String. | Optional/conditional | Yes | No | No |

<section class="field-detail" aria-labelledby="field-csv-file-name">
<span id="csv-file-name"></span><span id="discoverytask-csv-file-name"></span><span id="discoverytask.csv_file_name"></span>

<h3 id="field-csv-file-name"><code>csv_file_name</code></h3>

<p>The network discovery CSV file name.</p>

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

<p>The csv_file_name cannot be updated.</p>
<p>csv_file_name cannot be written.</p></div>

#### csv_file_name examples

<div class="field-examples" data-field-example="field-csv-file-name">

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "csv_file_name": "<csv_file_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-ip-scanning">
<span id="disable-ip-scanning"></span><span id="discoverytask-disable-ip-scanning"></span><span id="discoverytask.disable_ip_scanning"></span>

<h3 id="field-disable-ip-scanning"><code>disable_ip_scanning</code></h3>

<p>Determines whether IP scanning is disabled.</p>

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



#### disable_ip_scanning examples

<div class="field-examples" data-field-example="field-disable-ip-scanning">

Request body example:

```json
{
  "disable_ip_scanning": true
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "disable_ip_scanning": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-disable-vmware-scanning">
<span id="disable-vmware-scanning"></span><span id="discoverytask-disable-vmware-scanning"></span><span id="discoverytask.disable_vmware_scanning"></span>

<h3 id="field-disable-vmware-scanning"><code>disable_vmware_scanning</code></h3>

<p>Determines whether VMWare scanning is disabled.</p>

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



#### disable_vmware_scanning examples

<div class="field-examples" data-field-example="field-disable-vmware-scanning">

Request body example:

```json
{
  "disable_vmware_scanning": true
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "disable_vmware_scanning": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-discovery-task-oid">
<span id="discovery-task-oid"></span><span id="discoverytask-discovery-task-oid"></span><span id="discoverytask.discovery_task_oid"></span>

<h3 id="field-discovery-task-oid"><code>discovery_task_oid</code></h3>

<p>The discovery task identifier.</p>

| Attribute | Value |
|---|---|
| Type | String. |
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

<p>The discovery_task_oid is part of the base object.</p>
<p>The discovery_task_oid cannot be updated.</p>
<p>discovery_task_oid cannot be written.</p></div>

#### discovery_task_oid examples

<div class="field-examples" data-field-example="field-discovery-task-oid">

Search by this field:

```text
GET https://<host>/wapi/v2.13.7/discoverytask?discovery_task_oid=%3Cdiscovery_task_oid%3E
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "discovery_task_oid": "<discovery_task_oid>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-member-name">
<span id="member-name"></span><span id="discoverytask-member-name"></span><span id="discoverytask.member_name"></span>

<h3 id="field-member-name"><code>member_name</code></h3>

<p>The Grid member that runs the discovery.</p>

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

<div class="field-notes"><strong>Additional notes:</strong>

<p>The member_name is part of the base object.</p></div>

#### member_name examples

<div class="field-examples" data-field-example="field-member-name">

Request body example:

```json
{
  "member_name": "<member_name>"
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "member_name": "<member_name>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-merge-data">
<span id="merge-data"></span><span id="discoverytask-merge-data"></span><span id="discoverytask.merge_data"></span>

<h3 id="field-merge-data"><code>merge_data</code></h3>

<p>Determines whether to replace or merge new data with existing data.</p>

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



#### merge_data examples

<div class="field-examples" data-field-example="field-merge-data">

Request body example:

```json
{
  "merge_data": true
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "merge_data": true
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-mode">
<span id="mode"></span><span id="discoverytask-mode"></span><span id="discoverytask.mode"></span>

<h3 id="field-mode"><code>mode</code></h3>

<p>Network discovery scanning mode.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: CSV FULL ICMP NETBIOS TCP |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | FULL |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>FULL</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### mode examples

<div class="field-examples" data-field-example="field-mode">

Request body example:

```json
{
  "mode": "<mode>"
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "mode": "<mode>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-network-view">
<span id="network-view"></span><span id="discoverytask-network-view"></span><span id="discoverytask.network_view"></span>

<h3 id="field-network-view"><code>network_view</code></h3>

<p>Name of the network view in which target networks for network
discovery reside.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### network_view examples

<div class="field-examples" data-field-example="field-network-view">

Request body example:

```json
{
  "network_view": "<network_view>"
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "network_view": "<network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-networks">
<span id="networks"></span><span id="discoverytask-networks"></span><span id="discoverytask.networks"></span>

<h3 id="field-networks"><code>networks</code></h3>

<p>The list of the networks on which the network discovery will be
invoked.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="#legacy-link">network</a> object array. This field supports nested return fields as described <a href="/getting-started/overview/#subreturnfields">here</a>. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | empty |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>empty</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### networks examples

<div class="field-examples" data-field-example="field-networks">

Request body example:

```json
{
  "networks": ["<networks>"]
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "networks": ["<networks>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ping-retries">
<span id="ping-retries"></span><span id="discoverytask-ping-retries"></span><span id="discoverytask.ping_retries"></span>

<h3 id="field-ping-retries"><code>ping_retries</code></h3>

<p>The number of times to perfrom ping for ICMP and FULL modes.</p>

| Attribute | Value |
|---|---|
| Type | Unsigned integer. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | 2 |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>2</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### ping_retries examples

<div class="field-examples" data-field-example="field-ping-retries">

Request body example:

```json
{
  "ping_retries": 10
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "ping_retries": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-ping-timeout">
<span id="ping-timeout"></span><span id="discoverytask-ping-timeout"></span><span id="discoverytask.ping_timeout"></span>

<h3 id="field-ping-timeout"><code>ping_timeout</code></h3>

<p>The ping timeout for ICMP and FULL modes.</p>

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



#### ping_timeout examples

<div class="field-examples" data-field-example="field-ping-timeout">

Request body example:

```json
{
  "ping_timeout": 10
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "ping_timeout": 10
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-scheduled-run">
<span id="scheduled-run"></span><span id="discoverytask-scheduled-run"></span><span id="discoverytask.scheduled_run"></span>

<h3 id="field-scheduled-run"><code>scheduled_run</code></h3>

<p>The schedule setting for network discovery task.</p>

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



#### scheduled_run examples

<div class="field-examples" data-field-example="field-scheduled-run">

Request body example:

```json
{
  "scheduled_run": {"value":"<scheduled_run>"}
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "scheduled_run": {"value":"<scheduled_run>"}
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-state">
<span id="state"></span><span id="discoverytask-state"></span><span id="discoverytask.state"></span>

<h3 id="field-state"><code>state</code></h3>

<p>The network discovery process state.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: COMPLETE END_PENDING ERROR PAUSED PAUSE_PENDING RUNNING |
| Create status | Optional or conditional when writable |
| Readable | Yes |
| Writable on update | No |
| Searchable | No |




<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>

<div class="field-notes"><strong>Additional notes:</strong>

<p>The state cannot be updated.</p>
<p>state cannot be written.</p></div>

#### state examples

<div class="field-examples" data-field-example="field-state">

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "state": "<state>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-state-time">
<span id="state-time"></span><span id="discoverytask-state-time"></span><span id="discoverytask.state_time"></span>

<h3 id="field-state-time"><code>state_time</code></h3>

<p>Time when the network discovery process state was last updated.</p>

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

<p>The state_time cannot be updated.</p>
<p>state_time cannot be written.</p></div>

#### state_time examples

<div class="field-examples" data-field-example="field-state-time">

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "state_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status">
<span id="status"></span><span id="discoverytask-status"></span><span id="discoverytask.status"></span>

<h3 id="field-status"><code>status</code></h3>

<p>The network discovery process descriptive status.</p>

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

<p>The status cannot be updated.</p>
<p>status cannot be written.</p></div>

#### status examples

<div class="field-examples" data-field-example="field-status">

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "status": "<status>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-status-time">
<span id="status-time"></span><span id="discoverytask-status-time"></span><span id="discoverytask.status_time"></span>

<h3 id="field-status-time"><code>status_time</code></h3>

<p>The time when the network discovery process status was last updated.</p>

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

<p>The status_time cannot be updated.</p>
<p>status_time cannot be written.</p></div>

#### status_time examples

<div class="field-examples" data-field-example="field-status-time">

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "status_time": "2026-01-01T00:00:00Z"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tcp-ports">
<span id="tcp-ports"></span><span id="discoverytask-tcp-ports"></span><span id="discoverytask.tcp_ports"></span>

<h3 id="field-tcp-ports"><code>tcp_ports</code></h3>

<p>The ports to scan for FULL and TCP modes.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discoverytaskport">The network discovery TCP port</a> struct array. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is:</p>
<pre class="code-block"><code>  [ {&#39;comment&#39;: &#39;ftp&#39;, &#39;number&#39;: 21},
{&#39;comment&#39;: &#39;ssh&#39;, &#39;number&#39;: 22},
{&#39;comment&#39;: &#39;telnet&#39;, &#39;number&#39;: 23},
{&#39;comment&#39;: &#39;smtp&#39;, &#39;number&#39;: 25},
{&#39;comment&#39;: &#39;finger&#39;, &#39;number&#39;: 79},
{&#39;comment&#39;: &#39;http&#39;, &#39;number&#39;: 80},
{&#39;comment&#39;: &#39;kerberos-sec&#39;, &#39;number&#39;: 88},
{&#39;comment&#39;: &#39;pop3&#39;, &#39;number&#39;: 110},
{&#39;comment&#39;: &#39;rpcbind&#39;, &#39;number&#39;: 111},
{&#39;comment&#39;: &#39;auth&#39;, &#39;number&#39;: 113},
{&#39;comment&#39;: &#39;msrpc&#39;, &#39;number&#39;: 135},
{&#39;comment&#39;: &#39;netbios-ns&#39;, &#39;number&#39;: 137},
{&#39;comment&#39;: &#39;netbios-dgm&#39;, &#39;number&#39;: 138},
{&#39;comment&#39;: &#39;netbios-ssn&#39;, &#39;number&#39;: 139},
{&#39;comment&#39;: &#39;imap&#39;, &#39;number&#39;: 143},
{&#39;comment&#39;: &#39;https&#39;, &#39;number&#39;: 443},
{&#39;comment&#39;: &#39;microsoft-ds&#39;, &#39;number&#39;: 445},
{&#39;comment&#39;: &#39;login&#39;, &#39;number&#39;: 513},
{&#39;comment&#39;: &#39;shell&#39;, &#39;number&#39;: 514},
{&#39;comment&#39;: &#39;printer&#39;, &#39;number&#39;: 515},
{&#39;comment&#39;: &#39;klogin&#39;, &#39;number&#39;: 543},
{&#39;comment&#39;: &#39;kerberos&#39;, &#39;number&#39;: 750},
{&#39;comment&#39;: &#39;kdm&#39;, &#39;number&#39;: 1024},
{&#39;comment&#39;: &#39;NFS-or-IIS&#39;, &#39;number&#39;: 1025}]
</code></pre></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### tcp_ports examples

<div class="field-examples" data-field-example="field-tcp-ports">

Request body example:

```json
{
  "tcp_ports": ["<tcp_ports>"]
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "tcp_ports": ["<tcp_ports>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-tcp-scan-technique">
<span id="tcp-scan-technique"></span><span id="discoverytask-tcp-scan-technique"></span><span id="discoverytask.tcp_scan_technique"></span>

<h3 id="field-tcp-scan-technique"><code>tcp_scan_technique</code></h3>

<p>The TCP scan techinque for FULL and TCP modes.</p>

| Attribute | Value |
|---|---|
| Type | String. Valid values are: CONNECT SYN |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | SYN |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>SYN</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### tcp_scan_technique examples

<div class="field-examples" data-field-example="field-tcp-scan-technique">

Request body example:

```json
{
  "tcp_scan_technique": "<tcp_scan_technique>"
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "tcp_scan_technique": "<tcp_scan_technique>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-v-network-view">
<span id="v-network-view"></span><span id="discoverytask-v-network-view"></span><span id="discoverytask.v_network_view"></span>

<h3 id="field-v-network-view"><code>v_network_view</code></h3>

<p>Name of the network view in which target networks for VMWare
scanning reside.</p>

| Attribute | Value |
|---|---|
| Type | String. Values with leading or trailing white space are not valid for this field. |
| Create status | See create notes |
| Readable | Yes |
| Writable on update | Yes, when operation restrictions allow it |
| Searchable | No |
| Default | The default network view |


<div class="field-notes"><strong>Create/default notes:</strong>

<p>The default value is <em>The default network view</em>.</p></div>

<div class="field-notes"><strong>Search notes:</strong>

<p>The field is not available for search.</p></div>



#### v_network_view examples

<div class="field-examples" data-field-example="field-v-network-view">

Request body example:

```json
{
  "v_network_view": "<v_network_view>"
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "v_network_view": "<v_network_view>"
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-vservers">
<span id="vservers"></span><span id="discoverytask-vservers"></span><span id="discoverytask.vservers"></span>

<h3 id="field-vservers"><code>vservers</code></h3>

<p>The list of VMware vSphere servers for VM discovery.</p>

| Attribute | Value |
|---|---|
| Type | A <a href="/reference/structs/#struct-discoverytaskvserver">VMWare discovery server</a> struct array. |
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



#### vservers examples

<div class="field-examples" data-field-example="field-vservers">

Request body example:

```json
{
  "vservers": ["<vservers>"]
}
```

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "vservers": ["<vservers>"]
}
```

</div>

</section>

<section class="field-detail" aria-labelledby="field-warning">
<span id="warning"></span><span id="discoverytask-warning"></span><span id="discoverytask.warning"></span>

<h3 id="field-warning"><code>warning</code></h3>

<p>The network discovery process warning.</p>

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

<p>The warning cannot be updated.</p>
<p>warning cannot be written.</p></div>

#### warning examples

<div class="field-examples" data-field-example="field-warning">

Response field example:

```json
{
  "_ref": "discoverytask/<object-reference>",
  "warning": "<warning>"
}
```

</div>

</section>

<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>

<section id="function-calls">
<h2>Function Calls</h2>
<section id="network-discovery-control">
<a id="discoverytask-network-discovery-control"></a><h3>network_discovery_control</h3>
<p>Use this method to apply a specific action to a network discovery
process.</p>
<p>This function does not support multiple object matches when called as part of an atomic insertion operation.</p>
<p><strong>Input fields</strong></p>
<p><strong>action</strong> ( String. Valid values are: “START”, “PAUSE”, “RESUME”, “END” ). This parameter is mandatory.
The network discovery action.</p>
<p><strong>Output fields</strong></p>
<p><strong>None</strong></p>
</section>
</section>

## Examples

<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>

### Read or search example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-120-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-120-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-120-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-120-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-120-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-120-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-120-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-120-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-120-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-120-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-120-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-120-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-120-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-120-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discoverytask?_return_fields=discovery_task_oid%2Cmember_name&_max_results=25"
```

</div>
<div id="tabs-120-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-120-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/discoverytask?_return_fields=discovery_task_oid%2Cmember_name&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-120-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-120-python-tab" data-language="python">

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
    "discoverytask",
    params={"_return_fields": "discovery_task_oid,member_name", "_max_results": 25},
)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-120-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-120-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/discoverytask?_return_fields=discovery_task_oid%2Cmember_name&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
<div id="tabs-120-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-120-go-tab" data-language="go">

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

    object := newWAPIObject("discoverytask", []string{"discovery_task_oid", "member_name"}, nil)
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
<div id="tabs-120-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-120-rust-tab" data-language="rust">

```rust
use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}/wapi/v2.13.7/discoverytask", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "discovery_task_oid,member_name"), ("_max_results", "25")])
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
<button id="tabs-121-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-121-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-121-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-121-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-121-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-121-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-121-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-121-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
<button id="tabs-121-go-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-121-go" data-language="go" tabindex="-1">Go</button>
<button id="tabs-121-rust-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-121-rust" data-language="rust" tabindex="-1">Rust</button>
</div>
<div id="tabs-121-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-121-curl-tab" data-language="curl">

```bash
# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data '{   "disable_ip_scanning": true,   "disable_vmware_scanning": true }'   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-121-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-121-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='{   "disable_ip_scanning": true,   "disable_vmware_scanning": true }'

curl --fail-with-body --show-error --silent   --user "${WAPI_USERNAME}:${WAPI_PASSWORD}"   --header "Content-Type: application/json"   --request PUT   --data "$payload"   "https://${WAPI_HOST}/wapi/v2.13.7/<object-reference>"
```

</div>
<div id="tabs-121-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-121-python-tab" data-language="python">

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
  "disable_ip_scanning": True,
  "disable_vmware_scanning": True
}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-121-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-121-powershell-tab" data-language="powershell">

```powershell
# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
{
  "disable_ip_scanning": true,
  "disable_vmware_scanning": true
}
'@

$Uri = "https://$env:WAPI_HOST/wapi/v2.13.7/<object-reference>"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop
```

</div>
<div id="tabs-121-go" class="tab-panel" role="tabpanel" aria-labelledby="tabs-121-go-tab" data-language="go">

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
  "disable_ip_scanning": true,
  "disable_vmware_scanning": true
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
<div id="tabs-121-rust" class="tab-panel" role="tabpanel" aria-labelledby="tabs-121-rust-tab" data-language="rust">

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
  "disable_ip_scanning": true,
  "disable_vmware_scanning": true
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
    "_ref": "discoverytask/<object-reference>",
    "csv_file_name": "<csv_file_name>"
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
<tr class="row-even"><td><p>csv_file_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>disable_ip_scanning</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>disable_vmware_scanning</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>discovery_task_oid</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-even"><td><p>member_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>merge_data</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>mode</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>networks</p></td>
<td><p>[obj]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ping_retries</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ping_timeout</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>scheduled_run</p></td>
<td><p>struct</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>state_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>status</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>status_time</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>tcp_ports</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>tcp_scan_technique</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>v_network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>vservers</p></td>
<td><p>[struct]</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>warning</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
</section>
