---
layout: "layouts/object.njk"
title: "discoverytask : The discovery task object."
objectName: "discoverytask"
objectTitle: "The discovery task object"
description: "Represents the configuration of network discovery jobs. Configuration parameters have control over the behavior of network discovery jobs."
sourcePath: "current/10.113.21.71/wapidoc/objects/discoverytask.html"
permalink: "/reference/objects/discoverytask/index.html"
---

## Purpose

Represents the configuration of network discovery jobs. Configuration parameters have control over the behavior of network discovery jobs.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/discoverytask` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/discoverytask` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Update fields on an existing object reference. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-71-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-71-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-71-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-71-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-71-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-71-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-71-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-71-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-71-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-71-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discoverytask?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-71-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-71-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/discoverytask"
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
<div id="tabs-71-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-71-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/discoverytask?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-71-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-71-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/discoverytask?_return_fields%2B=comment&_max_results=25"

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

This object is documented as not supporting create operations in the current WAPI reference. Use the read/search example to inspect existing objects.

## Success Response

Successful GET searches return a JSON list. Successful POST, PUT, and DELETE operations commonly return an object reference string unless return-field options request an object.

```json
[
  {
    "_ref": "discoverytask/<object-reference>",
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

<section id="discoverytask-the-discovery-task-object">

<p>Represents the configuration of network discovery jobs. Configuration
parameters have control over the behavior of network discovery jobs.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to discoverytask are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of the discovery task object reference has the
following components:</p>
<blockquote><ul>
<li><p>discovery_task_oid</p></li>
</ul>
</blockquote>
<p>Example: discoverytask/ZG5zLm5ldHdvcmtfdmlldyQxMTk:current</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Delete</p></li>
<li><p>Global search (searches via <a href="#legacy-link-">the search object</a>)</p></li>
<li><p>Scheduling</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>discovery_task_oid, member_name</strong>.</p>
<section id="csv-file-name">
<h3>csv_file_name</h3>
<dl class="wapi attribute">
<dt id="discoverytask.csv_file_name">
csv_file_name</dt>
<dd></dd></dl>

<p>The network discovery CSV file name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The csv_file_name cannot be updated.</p>
<p>csv_file_name cannot be written.</p>
</section>
<section id="disable-ip-scanning">
<h3>disable_ip_scanning</h3>
<dl class="wapi attribute">
<dt id="discoverytask.disable_ip_scanning">
disable_ip_scanning</dt>
<dd></dd></dl>

<p>Determines whether IP scanning is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="disable-vmware-scanning">
<h3>disable_vmware_scanning</h3>
<dl class="wapi attribute">
<dt id="discoverytask.disable_vmware_scanning">
disable_vmware_scanning</dt>
<dd></dd></dl>

<p>Determines whether VMWare scanning is disabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>False</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="discovery-task-oid">
<h3>discovery_task_oid</h3>
<dl class="wapi attribute">
<dt id="discoverytask.discovery_task_oid">
discovery_task_oid</dt>
<dd></dd></dl>

<p>The discovery task identifier.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The discovery_task_oid is part of the base object.</p>
<p>The discovery_task_oid cannot be updated.</p>
<p>discovery_task_oid cannot be written.</p>
</section>
<section id="member-name">
<h3>member_name</h3>
<dl class="wapi attribute">
<dt id="discoverytask.member_name">
member_name</dt>
<dd></dd></dl>

<p>The Grid member that runs the discovery.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>undefined</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The member_name is part of the base object.</p>
</section>
<section id="merge-data">
<h3>merge_data</h3>
<dl class="wapi attribute">
<dt id="discoverytask.merge_data">
merge_data</dt>
<dd></dd></dl>

<p>Determines whether to replace or merge new data with existing data.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>True</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="mode">
<h3>mode</h3>
<dl class="wapi attribute">
<dt id="discoverytask.mode">
mode</dt>
<dd></dd></dl>

<p>Network discovery scanning mode.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CSV</p></li>
<li><p>FULL</p></li>
<li><p>ICMP</p></li>
<li><p>NETBIOS</p></li>
<li><p>TCP</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>FULL</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="discoverytask.network_view">
network_view</dt>
<dd></dd></dl>

<p>Name of the network view in which target networks for network
discovery reside.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="networks">
<h3>networks</h3>
<dl class="wapi attribute">
<dt id="discoverytask.networks">
networks</dt>
<dd></dd></dl>

<p>The list of the networks on which the network discovery will be
invoked.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="#legacy-link-">network</a> object array.</p>
<p>This field supports nested return fields as described <a href="/getting-started/overview/">here</a>.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ping-retries">
<h3>ping_retries</h3>
<dl class="wapi attribute">
<dt id="discoverytask.ping_retries">
ping_retries</dt>
<dd></dd></dl>

<p>The number of times to perfrom ping for ICMP and FULL modes.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>2</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="ping-timeout">
<h3>ping_timeout</h3>
<dl class="wapi attribute">
<dt id="discoverytask.ping_timeout">
ping_timeout</dt>
<dd></dd></dl>

<p>The ping timeout for ICMP and FULL modes.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>1000</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="scheduled-run">
<h3>scheduled_run</h3>
<dl class="wapi attribute">
<dt id="discoverytask.scheduled_run">
scheduled_run</dt>
<dd></dd></dl>

<p>The schedule setting for network discovery task.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Schedule Setting</a> struct.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>empty</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="state">
<h3>state</h3>
<dl class="wapi attribute">
<dt id="discoverytask.state">
state</dt>
<dd></dd></dl>

<p>The network discovery process state.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>COMPLETE</p></li>
<li><p>END_PENDING</p></li>
<li><p>ERROR</p></li>
<li><p>PAUSED</p></li>
<li><p>PAUSE_PENDING</p></li>
<li><p>RUNNING</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The state cannot be updated.</p>
<p>state cannot be written.</p>
</section>
<section id="state-time">
<h3>state_time</h3>
<dl class="wapi attribute">
<dt id="discoverytask.state_time">
state_time</dt>
<dd></dd></dl>

<p>Time when the network discovery process state was last updated.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The state_time cannot be updated.</p>
<p>state_time cannot be written.</p>
</section>
<section id="status">
<h3>status</h3>
<dl class="wapi attribute">
<dt id="discoverytask.status">
status</dt>
<dd></dd></dl>

<p>The network discovery process descriptive status.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The status cannot be updated.</p>
<p>status cannot be written.</p>
</section>
<section id="status-time">
<h3>status_time</h3>
<dl class="wapi attribute">
<dt id="discoverytask.status_time">
status_time</dt>
<dd></dd></dl>

<p>The time when the network discovery process status was last updated.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The status_time cannot be updated.</p>
<p>status_time cannot be written.</p>
</section>
<section id="tcp-ports">
<h3>tcp_ports</h3>
<dl class="wapi attribute">
<dt id="discoverytask.tcp_ports">
tcp_ports</dt>
<dd></dd></dl>

<p>The ports to scan for FULL and TCP modes.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">The network discovery TCP port</a> struct array.</p>
<p><strong>Create</strong></p>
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
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="tcp-scan-technique">
<h3>tcp_scan_technique</h3>
<dl class="wapi attribute">
<dt id="discoverytask.tcp_scan_technique">
tcp_scan_technique</dt>
<dd></dd></dl>

<p>The TCP scan techinque for FULL and TCP modes.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>CONNECT</p></li>
<li><p>SYN</p></li>
</ul>
</dd>
</dl>
<p><strong>Create</strong></p>
<p>The default value is <em>SYN</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="v-network-view">
<h3>v_network_view</h3>
<dl class="wapi attribute">
<dt id="discoverytask.v_network_view">
v_network_view</dt>
<dd></dd></dl>

<p>Name of the network view in which target networks for VMWare
scanning reside.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Create</strong></p>
<p>The default value is <em>The default network view</em>.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="vservers">
<h3>vservers</h3>
<dl class="wapi attribute">
<dt id="discoverytask.vservers">
vservers</dt>
<dd></dd></dl>

<p>The list of VMware vSphere servers for VM discovery.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">VMWare discovery server</a> struct array.</p>
<p><strong>Create</strong></p>
<p>The default value is:</p>
<pre class="code-block"><code>empty
</code></pre>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
</section>
<section id="warning">
<h3>warning</h3>
<dl class="wapi attribute">
<dt id="discoverytask.warning">
warning</dt>
<dd></dd></dl>

<p>The network discovery process warning.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The warning cannot be updated.</p>
<p>warning cannot be written.</p>
</section>
</section>
<section id="function-calls">
<h2>Function Calls</h2>
<section id="network-discovery-control">
<h3>network_discovery_control</h3>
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
</section>
