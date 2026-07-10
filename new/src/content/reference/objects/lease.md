---
layout: "layouts/object.njk"
title: "lease : DHCP Lease object."
objectName: "lease"
objectTitle: "DHCP Lease object"
description: "A DHCP lease is an IP address that the Infoblox appliance assigns to a DHCP client for a certain amount of time. When the appliance assigns a lease, it also assignes other information, such as the time when the appliance issued or freed an IP address, the MAC address and host name of the client that received the IP address, and the Grid member that supplied the lease. The DHCP Lease object allows the appliance to store and correlate DHCP lease information over the lifetime of a lease."
sourcePath: "current/10.113.21.71/wapidoc/objects/lease.html"
permalink: "/reference/objects/lease/index.html"
---

## Purpose

A DHCP lease is an IP address that the Infoblox appliance assigns to a DHCP client for a certain amount of time. When the appliance assigns a lease, it also assignes other information, such as the time when the appliance issued or freed an IP address, the MAC address and host name of the client that received the IP address, and the Grid member that supplied the lease. The DHCP Lease object allows the appliance to store and correlate DHCP lease information over the lifetime of a lease.

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | `/wapi/v2.13.7/lease` | Search or list objects of this type. |
| GET | `/wapi/v2.13.7/{object-reference}` | Read one object returned by a previous search. |
| POST | `/wapi/v2.13.7/lease` | Not supported for this object. |
| PUT | `/wapi/v2.13.7/{object-reference}` | Not supported for this object. |
| DELETE | `/wapi/v2.13.7/{object-reference}` | Delete an existing object reference. |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

This object has no required create fields documented in the source reference, or creation is not supported.

## Read Or Search Example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-206-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-206-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-206-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-206-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-206-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-206-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-206-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-206-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-206-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/lease?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-206-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/lease"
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
<div id="tabs-206-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/lease?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-206-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-206-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/lease?_return_fields%2B=comment&_max_results=25"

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
    "_ref": "lease/<object-reference>",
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

<section id="lease-dhcp-lease-object">

<p>A DHCP lease is an IP address that the Infoblox appliance assigns to a DHCP
client for a certain amount of time. When the appliance assigns a lease, it
also assignes other information, such as the time when the appliance issued
or freed an IP address, the MAC address and host name of the client that
received the IP address, and the Grid member that supplied the lease.  The
DHCP Lease object allows the appliance to store and correlate DHCP lease
information over the lifetime of a lease.</p>
<p>Note that deleting a lease object only clears the lease, it does not
remove the actual object.</p>
<section id="object-reference">
<h2>Object Reference</h2>
<p>References to lease are <a href="/getting-started/overview/">object references</a>.</p>
<p>The <em>name</em> part of a DHCP Lease object reference has the following
components:</p>
<blockquote><ul>
<li><p>IP address of the lease</p></li>
<li><p>Name of the view</p></li>
</ul>
</blockquote>
<p>Example: lease/ZG5zLmJpbmRfY25h:12.0.10.1/external</p>
</section>
<section id="restrictions">
<h2>Restrictions</h2>
<p>The object does not support the following operations:</p>
<ul>
<li><p>Create (insert)</p></li>
<li><p>Modify (update)</p></li>
<li><p>Permissions</p></li>
<li><p>Scheduling</p></li>
</ul>
<p>The object cannot be managed on Cloud Platform members.</p>
</section>
<section id="fields">
<h2>Fields</h2>
<p>These fields are actual members of the object;
thus, they can be requested by using _return_fields,
if the fields are readable.</p>
<p>The basic version of the object contains the field(s): <strong>address, network_view</strong>.</p>
<section id="address">
<h3>address</h3>
<dl class="wapi attribute">
<dt id="lease.address">
address</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> or <a href="/reference/glossary/">IPv6 Address</a> of the lease.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘&lt;=’ (less than search)</p></li>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The address is part of the base object.</p>
<p>The address cannot be updated.</p>
<p>address cannot be written.</p>
</section>
<section id="billing-class">
<h3>billing_class</h3>
<dl class="wapi attribute">
<dt id="lease.billing_class">
billing_class</dt>
<dd></dd></dl>

<p>The billing_class value of a DHCP Lease object. This field specifies
the class to which this lease is currently billed. This field is for
IPv4 leases only.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The billing_class cannot be updated.</p>
<p>billing_class cannot be written.</p>
</section>
<section id="binding-state">
<h3>binding_state</h3>
<dl class="wapi attribute">
<dt id="lease.binding_state">
binding_state</dt>
<dd></dd></dl>

<p>The binding state for the current lease. Following are some of
the values this field can be set to:</p>
<ul>
<li><p>ABANDONED: The Infoblox appliance cannot lease this IP address
because the appliance received a response when it pinged the
address.</p></li>
<li><p>ACTIVE: The lease is currently in use by a DHCP client.</p></li>
<li><p>EXPIRED: The lease was in use, but the DHCP client never
renewed it, so it is no longer valid.</p></li>
<li><p>FREE: The lease is available for clients to use.</p></li>
<li><p>RELEASED: The DHCP client returned the lease to the appliance.</p></li>
</ul>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ABANDONED</p></li>
<li><p>ACTIVE</p></li>
<li><p>BACKUP</p></li>
<li><p>DECLINED</p></li>
<li><p>EXPIRED</p></li>
<li><p>FREE</p></li>
<li><p>OFFERED</p></li>
<li><p>RELEASED</p></li>
<li><p>RESET</p></li>
<li><p>STATIC</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The binding_state cannot be updated.</p>
<p>binding_state cannot be written.</p>
</section>
<section id="client-hostname">
<h3>client_hostname</h3>
<dl class="wapi attribute">
<dt id="lease.client_hostname">
client_hostname</dt>
<dd></dd></dl>

<p>The client_hostname of a DHCP Lease object. This field specifies the
host name that the DHCP client sends to the Infoblox appliance using
DHCP option 12.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The client_hostname cannot be updated.</p>
<p>client_hostname cannot be written.</p>
</section>
<section id="cltt">
<h3>cltt</h3>
<dl class="wapi attribute">
<dt id="lease.cltt">
cltt</dt>
<dd></dd></dl>

<p>The CLTT (Client Last Transaction Time) value of a DHCP
Lease object. This field specifies the time of the last
transaction with the DHCP client for this lease.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The cltt cannot be updated.</p>
<p>cltt cannot be written.</p>
</section>
<section id="discovered-data">
<h3>discovered_data</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data">
discovered_data</dt>
<dd></dd></dl>

<p>The discovered data for this lease.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Discovered data</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The discovered_data cannot be updated.</p>
<p>discovered_data cannot be written.</p>
</section>
<section id="ends">
<h3>ends</h3>
<dl class="wapi attribute">
<dt id="lease.ends">
ends</dt>
<dd></dd></dl>

<p>The end time value of a DHCP Lease object. This field
specifies the time when a lease ended.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ends cannot be updated.</p>
<p>ends cannot be written.</p>
</section>
<section id="fingerprint">
<h3>fingerprint</h3>
<dl class="wapi attribute">
<dt id="lease.fingerprint">
fingerprint</dt>
<dd></dd></dl>

<p>DHCP fingerprint for the lease.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The fingerprint cannot be updated.</p>
<p>fingerprint cannot be written.</p>
</section>
<section id="hardware">
<h3>hardware</h3>
<dl class="wapi attribute">
<dt id="lease.hardware">
hardware</dt>
<dd></dd></dl>

<p>The hardware type of a DHCP Lease object. This field specifies the
MAC address of the network interface on which the lease will be
used. This field is supported for IPv4 leases, and
from NIOS-9.0.6 onwards, also supported for IPv6 leases.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The hardware cannot be updated.</p>
<p>hardware cannot be written.</p>
</section>
<section id="ipv6-duid">
<h3>ipv6_duid</h3>
<dl class="wapi attribute">
<dt id="lease.ipv6_duid">
ipv6_duid</dt>
<dd></dd></dl>

<p>The DUID value for this lease. This field is only applicable for IPv6
leases.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The ipv6_duid cannot be updated.</p>
<p>ipv6_duid cannot be written.</p>
</section>
<section id="ipv6-iaid">
<h3>ipv6_iaid</h3>
<dl class="wapi attribute">
<dt id="lease.ipv6_iaid">
ipv6_iaid</dt>
<dd></dd></dl>

<p>The interface ID of an IPv6 address that the Infoblox appliance
leased to the DHCP client. This field is for IPv6 leases only.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ipv6_iaid cannot be updated.</p>
<p>ipv6_iaid cannot be written.</p>
</section>
<section id="ipv6-preferred-lifetime">
<h3>ipv6_preferred_lifetime</h3>
<dl class="wapi attribute">
<dt id="lease.ipv6_preferred_lifetime">
ipv6_preferred_lifetime</dt>
<dd></dd></dl>

<p>The preferred lifetime value of an IPv6 address that the Infoblox
appliance leased to the DHCP client. This field is for IPv6
leases only.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ipv6_preferred_lifetime cannot be updated.</p>
<p>ipv6_preferred_lifetime cannot be written.</p>
</section>
<section id="ipv6-prefix-bits">
<h3>ipv6_prefix_bits</h3>
<dl class="wapi attribute">
<dt id="lease.ipv6_prefix_bits">
ipv6_prefix_bits</dt>
<dd></dd></dl>

<p>Prefix bits for this lease. This field is for IPv6 leases only.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The ipv6_prefix_bits cannot be updated.</p>
<p>ipv6_prefix_bits cannot be written.</p>
</section>
<section id="is-invalid-mac">
<h3>is_invalid_mac</h3>
<dl class="wapi attribute">
<dt id="lease.is_invalid_mac">
is_invalid_mac</dt>
<dd></dd></dl>

<p>This flag reflects whether the MAC address for this lease is invalid.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The is_invalid_mac cannot be updated.</p>
<p>is_invalid_mac cannot be written.</p>
</section>
<section id="ms-ad-user-data">
<h3>ms_ad_user_data</h3>
<dl class="wapi attribute">
<dt id="lease.ms_ad_user_data">
ms_ad_user_data</dt>
<dd></dd></dl>

<p>The Microsoft Active Directory user related information.</p>
<p><strong>Type</strong></p>
<p>A/An <a href="/reference/structs/">Active Directory User Data</a> struct.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The ms_ad_user_data cannot be updated.</p>
<p>ms_ad_user_data cannot be written.</p>
</section>
<section id="network">
<h3>network</h3>
<dl class="wapi attribute">
<dt id="lease.network">
network</dt>
<dd></dd></dl>

<p>The network, in “network/netmask” format, with which
this lease is associated.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network cannot be updated.</p>
<p>network cannot be written.</p>
</section>
<section id="network-view">
<h3>network_view</h3>
<dl class="wapi attribute">
<dt id="lease.network_view">
network_view</dt>
<dd></dd></dl>

<p>The name of the network view in which this lease
resides.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The network_view is part of the base object.</p>
<p>The network_view cannot be updated.</p>
<p>network_view cannot be written.</p>
</section>
<section id="never-ends">
<h3>never_ends</h3>
<dl class="wapi attribute">
<dt id="lease.never_ends">
never_ends</dt>
<dd></dd></dl>

<p>If this field is set to True, the lease does not have an end
time.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The never_ends cannot be updated.</p>
<p>never_ends cannot be written.</p>
</section>
<section id="never-starts">
<h3>never_starts</h3>
<dl class="wapi attribute">
<dt id="lease.never_starts">
never_starts</dt>
<dd></dd></dl>

<p>If this field is set to True, the lease does not have a start
time.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The never_starts cannot be updated.</p>
<p>never_starts cannot be written.</p>
</section>
<section id="next-binding-state">
<h3>next_binding_state</h3>
<dl class="wapi attribute">
<dt id="lease.next_binding_state">
next_binding_state</dt>
<dd></dd></dl>

<p>The subsequent binding state when the current lease expires. This
field is for IPv4 leases only. Following are some of the values
this field can be set to:</p>
<ul>
<li><p>ABANDONED: The Infoblox appliance cannot lease this IP address
because the appliance received a response when it pinged the
address.</p></li>
<li><p>ACTIVE: The lease is currently in use by a DHCP client.</p></li>
<li><p>EXPIRED: The lease was in use, but the DHCP client never
renewed it, so it is no longer valid.</p></li>
<li><p>FREE: The lease is available for clients to use.</p></li>
<li><p>RELEASED: The DHCP client returned the lease to the appliance.</p></li>
</ul>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>ABANDONED</p></li>
<li><p>ACTIVE</p></li>
<li><p>BACKUP</p></li>
<li><p>DECLINED</p></li>
<li><p>EXPIRED</p></li>
<li><p>FREE</p></li>
<li><p>OFFERED</p></li>
<li><p>RELEASED</p></li>
<li><p>RESET</p></li>
<li><p>STATIC</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The next_binding_state cannot be updated.</p>
<p>next_binding_state cannot be written.</p>
</section>
<section id="on-commit">
<h3>on_commit</h3>
<dl class="wapi attribute">
<dt id="lease.on_commit">
on_commit</dt>
<dd></dd></dl>

<p>The list of commands to be executed when the lease is granted.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The on_commit cannot be updated.</p>
<p>on_commit cannot be written.</p>
</section>
<section id="on-expiry">
<h3>on_expiry</h3>
<dl class="wapi attribute">
<dt id="lease.on_expiry">
on_expiry</dt>
<dd></dd></dl>

<p>The list of commands to be executed when the lease expires.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The on_expiry cannot be updated.</p>
<p>on_expiry cannot be written.</p>
</section>
<section id="on-release">
<h3>on_release</h3>
<dl class="wapi attribute">
<dt id="lease.on_release">
on_release</dt>
<dd></dd></dl>

<p>The list of commands to be executed when the lease is released.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The on_release cannot be updated.</p>
<p>on_release cannot be written.</p>
</section>
<section id="option">
<h3>option</h3>
<dl class="wapi attribute">
<dt id="lease.option">
option</dt>
<dd></dd></dl>

<p>The option value of a DHCP Lease object. This field specifies the
agent circuit ID and remote ID sent by a DHCP relay agent in DHCP
option 82. This field is for IPv4 leases only.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The option cannot be updated.</p>
<p>option cannot be written.</p>
</section>
<section id="protocol">
<h3>protocol</h3>
<dl class="wapi attribute">
<dt id="lease.protocol">
protocol</dt>
<dd></dd></dl>

<p>This field determines whether the lease is an IPv4 or IPv6
address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>BOTH</p></li>
<li><p>IPV4</p></li>
<li><p>IPV6</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The protocol cannot be updated.</p>
<p>protocol cannot be written.</p>
</section>
<section id="remote-id">
<h3>remote_id</h3>
<dl class="wapi attribute">
<dt id="lease.remote_id">
remote_id</dt>
<dd></dd></dl>

<p>This field represents the “Remote ID” sub-option of DHCP option 82.</p>
<p>Remote ID can be in ASCII form (e.g. <code class="docutils literal notranslate">&quot;abcd&quot;</code>) or in colon-separated HEX
form (e.g. <code class="docutils literal notranslate">1:2:ab:cd</code>). HEX representation is used only when the
sub-option value contains unprintable characters. If a remote ID sub-option
value is in ASCII form, it is always enclosed in quotes to prevent
ambiguous values (e.g. <code class="docutils literal notranslate">&quot;10:20&quot;</code> - ASCII 5-byte string; <code class="docutils literal notranslate">10:20</code> - HEX
2-byte value).</p>
<ul>
<li><p>ASCII representation is used if the remote ID sub-option contains only
printable ASCII characters (ASCII characters in range <code class="docutils literal notranslate">x20-0x7E</code>).</p></li>
</ul>
<blockquote><ul>
<li><p>The backslash symbol (<code class="docutils literal notranslate">\</code>) is used as an escape symbol to escape the
quote symbol (<code class="docutils literal notranslate">&quot;</code>) in an ASCII string.</p></li>
<li><p>Double backslashes (<code class="docutils literal notranslate">\\</code>) are used to represent the backslash symbol
(<code class="docutils literal notranslate">\</code>) in an ASCII string.</p></li>
</ul>
</blockquote>
<ul>
<li><p>HEX representation is used only when the remote ID sub-option value
contains unprintable characters and is normalized as follows:</p></li>
</ul>
<blockquote><ul>
<li><p>starting zero is removed from digits: <code class="docutils literal notranslate">1</code>, <code class="docutils literal notranslate">a</code> - Valid; <code class="docutils literal notranslate">01</code>,
<code class="docutils literal notranslate">0a</code> - Invalid;</p></li>
<li><p>lowercase characters are used for symbols: <code class="docutils literal notranslate">fa</code> - Valid; <code class="docutils literal notranslate">FA</code> -
Invalid.</p></li>
</ul>
</blockquote>
<p>NIOS does not support the convertion between HEX and ASCII formats.
Searches are performed using the exact same format and value as the
sub-option is represented.</p>
<p>Query examples assume the following leases are stored in the database:</p>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Number</p></th>
<th class="head"><p>Option field</p></th>
<th class="head"><p>Extracted remote ID field</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>Lease01</p></td>
<td><p>agent.remote-id=
“00152654358700”
agent.circuit-id=
“BX1-PORT-003”</p></td>
<td><p>“00152654358700”</p></td>
</tr>
<tr class="row-odd"><td><p>Lease02</p></td>
<td><p>agent.remote-id=”Dhcp
Relay 10”
agent.circuit-id=”Port008”</p></td>
<td><p>“Dhcp Relay 10”</p></td>
</tr>
<tr class="row-even"><td><p>Lease03</p></td>
<td><p>agent.remote-id=”00:01:02”</p></td>
<td><p>“00:01:02”</p></td>
</tr>
<tr class="row-odd"><td><p>Lease04</p></td>
<td><p>agent.remote-id=0:1:2</p></td>
<td><p>0:1:2</p></td>
</tr>
<tr class="row-even"><td><p>Lease05</p></td>
<td><p>agent.remote-id=02:03</p></td>
<td><p>2:3</p></td>
</tr>
<tr class="row-odd"><td><p>Lease06</p></td>
<td><p>agent.remote-id=10:20</p></td>
<td><p>10:20</p></td>
</tr>
<tr class="row-even"><td><p>Lease07</p></td>
<td><p>agent.circuit-id=
“no-remote-id”</p></td>
<td></td>
</tr>
</tbody>
</table>
<p>Expected results:</p>
<table class="docutils align-default">
<colgroup>
<col />
<col />
<col />
</colgroup>
<thead>
<tr class="row-odd"><th class="head"><p>Query</p></th>
<th class="head"><p>Returned leases</p></th>
<th class="head"><p>Comments</p></th>
</tr>
</thead>
<tbody>
<tr class="row-even"><td><p>remote_id=01:02</p></td>
<td><p>None</p></td>
<td><p>EXACT query. No results are
expected.</p></td>
</tr>
<tr class="row-odd"><td><p>remote_id=”Dhcp Relay 10”</p></td>
<td><p>Lease02</p></td>
<td><p>EXACT query for an ASCII
value.</p></td>
</tr>
<tr class="row-even"><td><p>remote_id=0:1:2</p></td>
<td><p>Lease04</p></td>
<td><p>EXACT query for a HEX value.</p></td>
</tr>
<tr class="row-odd"><td><p>remote_id=00:01:02</p></td>
<td><p>None</p></td>
<td><p>EXACT query for a HEX value.
No results are expected as
the search value is not
normalized to the same
format used in the database.</p></td>
</tr>
<tr class="row-even"><td><p>remote_id~=10</p></td>
<td><p>Lease02, Lease06</p></td>
<td><p>REGEX query.</p></td>
</tr>
<tr class="row-odd"><td><p>remote_id~=^”.*1</p></td>
<td><p>Lease01, Lease02,
Lease03</p></td>
<td><p>REGEX query. Only ASCII
values are expected due to
the starting quote (<code class="docutils literal notranslate">&quot;</code>) in
the search value.</p></td>
</tr>
<tr class="row-even"><td><p>remote_id~=^[^”]*2</p></td>
<td><p>Lease04, Lease05,
Lease06</p></td>
<td><p>REGEX query. Only HEX values
are expected as the starting
quote (<code class="docutils literal notranslate">&quot;</code>) is excluded
from the search value.</p></td>
</tr>
<tr class="row-odd"><td><p>remote_id=””</p></td>
<td><p>None</p></td>
<td><p>EXACT query. No results are
expected as no leases that
contain an empty remote ID
value exist in the database.
ID value in the database.</p></td>
</tr>
<tr class="row-even"><td><p>remote_id~=””</p></td>
<td><p>Lease01, Lease02,
Lease03, Lease04,
Lease05, Lease06</p></td>
<td><p>REGEX query. This query is
expected to match any
lease that contain remote ID
set to any value.</p></td>
</tr>
</tbody>
</table>
<p><strong>NOTE:</strong> Lease07 is not expected to be returned when searching for the
remote ID sub-option.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The remote_id cannot be updated.</p>
<p>remote_id cannot be written.</p>
</section>
<section id="requested-options">
<h3>requested_options</h3>
<dl class="wapi attribute">
<dt id="lease.requested_options">
requested_options</dt>
<dd></dd></dl>

<p>This field contains the option request list received from the client.
For DHCPv4, it includes “Parameter Request List” data and for DHCPv6,
it includes “Option Request Option” data.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The requested_options cannot be updated.</p>
<p>requested_options cannot be written.</p>
</section>
<section id="served-by">
<h3>served_by</h3>
<dl class="wapi attribute">
<dt id="lease.served_by">
served_by</dt>
<dd></dd></dl>

<p>The IP address of the server that sends an active lease
to a client.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The served_by cannot be updated.</p>
<p>served_by cannot be written.</p>
</section>
<section id="server-host-name">
<h3>server_host_name</h3>
<dl class="wapi attribute">
<dt id="lease.server_host_name">
server_host_name</dt>
<dd></dd></dl>

<p>The host name of the Grid member or Microsoft DHCP server that
issues the lease.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The server_host_name cannot be updated.</p>
<p>server_host_name cannot be written.</p>
</section>
<section id="starts">
<h3>starts</h3>
<dl class="wapi attribute">
<dt id="lease.starts">
starts</dt>
<dd></dd></dl>

<p>The start time of a DHCP Lease object. This field specifies
the time when the lease starts.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The starts cannot be updated.</p>
<p>starts cannot be written.</p>
</section>
<section id="tsfp">
<h3>tsfp</h3>
<dl class="wapi attribute">
<dt id="lease.tsfp">
tsfp</dt>
<dd></dd></dl>

<p>The TSFP (Time Sent From Partner) value of a DHCP Lease
object. This field specifies the time that the current lease
state ends, from the point of view of a remote DHCP failover
peer. This field is for IPv4 leases only.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The tsfp cannot be updated.</p>
<p>tsfp cannot be written.</p>
</section>
<section id="tstp">
<h3>tstp</h3>
<dl class="wapi attribute">
<dt id="lease.tstp">
tstp</dt>
<dd></dd></dl>

<p>The TSTP (Time Sent To Partner) value of a DHCP Lease
object. This field specifies the time that the current lease
state ends, from the point of view of a local DHCP failover
peer. This field is for IPv4 leases only.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The tstp cannot be updated.</p>
<p>tstp cannot be written.</p>
</section>
<section id="uid">
<h3>uid</h3>
<dl class="wapi attribute">
<dt id="lease.uid">
uid</dt>
<dd></dd></dl>

<p>The UID (User ID) value of a DHCP Lease object. This field specifies
the client identifier that the DHCP client sends the Infoblox
appliance (in DHCP option 61) when it acquires the lease. Not all
DHCP clients send a UID. This field is for IPv4 leases only.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The uid cannot be updated.</p>
<p>uid cannot be written.</p>
</section>
<section id="username">
<h3>username</h3>
<dl class="wapi attribute">
<dt id="lease.username">
username</dt>
<dd></dd></dl>

<p>The user name that the server has associated with a DHCP Lease
object.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>The username cannot be updated.</p>
<p>username cannot be written.</p>
</section>
<section id="variable">
<h3>variable</h3>
<dl class="wapi attribute">
<dt id="lease.variable">
variable</dt>
<dd></dd></dl>

<p>The variable value of a DHCP Lease object. This field keeps all
variables related to the DDNS update of the DHCP lease. The variables
related to the DDNS updates of the DHCP lease. The variables can be
one of the following:</p>
<p>ddns-text: The ddns-text variable is used to record the value of the
client’s TXT identification record when the interim DDNS update style
has been used to update the DNS service for a particular lease.</p>
<p>ddns-fwd-name: When a DDNS update was successfully completed, the
ddns-fwd-name variable records the value of the name used when the
client’s A record was updated. The server may have used this name
when it updated the client’s PTR record.</p>
<p>ddns-client-fqdn: If the server is configured to use the interim DDNS
update style and is also configured to allow clients to update their
own FQDNs, the ddns-client-fqdn variable records the name that the
client used when it updated its own FQDN. This is also the name that
the server used to update the client’s PTR record.</p>
<p>ddns-rev-name: If the server successfully updates the client’s PTR
record, this variable will record the name that the DHCP server used
for the PTR record. The name to which the PTR record points will be
either the ddns-fwd-name or the ddns-client-fqdn.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p>Values with leading or trailing white space are not valid for this field.</p>
<p><strong>Search</strong></p>
<p>The field is not available for search.</p>
<p><strong>Notes</strong></p>
<p>The variable cannot be updated.</p>
<p>variable cannot be written.</p>
</section>
</section>
<section id="search-only-fields">
<h2>Search-only Fields</h2>
<p>These fields are used only for searching. They are not actual members of the object and therefore the server does not return these fields with this name unless they are nested return fields.</p>
<section id="discovered-data-ap-ip-address">
<h3>discovered_data.ap_ip_address</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.ap_ip_address">
discovered_data.ap_ip_address</dt>
<dd></dd></dl>

<p>Discovered IP address of Wireless Access Point.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.ap_ip_address is a search-only field.</p>
</section>
<section id="discovered-data-ap-name">
<h3>discovered_data.ap_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.ap_name">
discovered_data.ap_name</dt>
<dd></dd></dl>

<p>Discovered name of Wireless Access Point.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.ap_name is a search-only field.</p>
</section>
<section id="discovered-data-ap-ssid">
<h3>discovered_data.ap_ssid</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.ap_ssid">
discovered_data.ap_ssid</dt>
<dd></dd></dl>

<p>Service set identifier (SSID) associated with Wireless Access Point.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.ap_ssid is a search-only field.</p>
</section>
<section id="discovered-data-bgp-as">
<h3>discovered_data.bgp_as</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.bgp_as">
discovered_data.bgp_as</dt>
<dd></dd></dl>

<p>The BGP autonomous system number.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.bgp_as is a search-only field.</p>
</section>
<section id="discovered-data-bridge-domain">
<h3>discovered_data.bridge_domain</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.bridge_domain">
discovered_data.bridge_domain</dt>
<dd></dd></dl>

<p>Discovered bridge domain.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.bridge_domain is a search-only field.</p>
</section>
<section id="discovered-data-cisco-ise-endpoint-profile">
<h3>discovered_data.cisco_ise_endpoint_profile</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.cisco_ise_endpoint_profile">
discovered_data.cisco_ise_endpoint_profile</dt>
<dd></dd></dl>

<p>The Cisco ISE Endpoint Profile.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.cisco_ise_endpoint_profile is a search-only field.</p>
</section>
<section id="discovered-data-cisco-ise-security-group">
<h3>discovered_data.cisco_ise_security_group</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.cisco_ise_security_group">
discovered_data.cisco_ise_security_group</dt>
<dd></dd></dl>

<p>The Cisco ISE security group name.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.cisco_ise_security_group is a search-only field.</p>
</section>
<section id="discovered-data-cisco-ise-session-state">
<h3>discovered_data.cisco_ise_session_state</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.cisco_ise_session_state">
discovered_data.cisco_ise_session_state</dt>
<dd></dd></dl>

<p>The Cisco ISE session state.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>AUTHENTICATED</p></li>
<li><p>AUTHENTICATING</p></li>
<li><p>DISCONNECTED</p></li>
<li><p>POSTURED</p></li>
<li><p>STARTED</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.cisco_ise_session_state is a search-only field.</p>
</section>
<section id="discovered-data-cisco-ise-ssid">
<h3>discovered_data.cisco_ise_ssid</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.cisco_ise_ssid">
discovered_data.cisco_ise_ssid</dt>
<dd></dd></dl>

<p>The Cisco ISE SSID.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.cisco_ise_ssid is a search-only field.</p>
</section>
<section id="discovered-data-cmp-type">
<h3>discovered_data.cmp_type</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.cmp_type">
discovered_data.cmp_type</dt>
<dd></dd></dl>

<dl>
<dt>If the IP is coming from a Cloud environment, the Cloud Management</dt><dd><p>Platform type.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.cmp_type is a search-only field.</p>
</section>
<section id="discovered-data-device-contact">
<h3>discovered_data.device_contact</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.device_contact">
discovered_data.device_contact</dt>
<dd></dd></dl>

<p>Contact information from device on which the IP address was discovered.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_contact is a search-only field.</p>
</section>
<section id="discovered-data-device-location">
<h3>discovered_data.device_location</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.device_location">
discovered_data.device_location</dt>
<dd></dd></dl>

<p>Location of device on which the IP address was discovered.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_location is a search-only field.</p>
</section>
<section id="discovered-data-device-model">
<h3>discovered_data.device_model</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.device_model">
discovered_data.device_model</dt>
<dd></dd></dl>

<p>The model name of the end device in the vendor terminology.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_model is a search-only field.</p>
</section>
<section id="discovered-data-device-port-name">
<h3>discovered_data.device_port_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.device_port_name">
discovered_data.device_port_name</dt>
<dd></dd></dl>

<p>The system name of the interface associated with the discovered IP
address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_port_name is a search-only field.</p>
</section>
<section id="discovered-data-device-port-type">
<h3>discovered_data.device_port_type</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.device_port_type">
discovered_data.device_port_type</dt>
<dd></dd></dl>

<p>The hardware type of the interface associated with the discovered IP
address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_port_type is a search-only field.</p>
</section>
<section id="discovered-data-device-type">
<h3>discovered_data.device_type</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.device_type">
discovered_data.device_type</dt>
<dd></dd></dl>

<p>The type of end host in vendor terminology.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_type is a search-only field.</p>
</section>
<section id="discovered-data-device-vendor">
<h3>discovered_data.device_vendor</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.device_vendor">
discovered_data.device_vendor</dt>
<dd></dd></dl>

<p>The vendor name of the end host.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.device_vendor is a search-only field.</p>
</section>
<section id="discovered-data-discovered-name">
<h3>discovered_data.discovered_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.discovered_name">
discovered_data.discovered_name</dt>
<dd></dd></dl>

<p>The name of the network device associated with the discovered IP address.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.discovered_name is a search-only field.</p>
</section>
<section id="discovered-data-discoverer">
<h3>discovered_data.discoverer</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.discoverer">
discovered_data.discoverer</dt>
<dd></dd></dl>

<p>Specifies whether the IP address was discovered by a NetMRI or NIOS
discovery process.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.discoverer is a search-only field.</p>
</section>
<section id="discovered-data-endpoint-groups">
<h3>discovered_data.endpoint_groups</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.endpoint_groups">
discovered_data.endpoint_groups</dt>
<dd></dd></dl>

<p>A comma-separated list of discovered endpoint groups.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.endpoint_groups is a search-only field.</p>
</section>
<section id="discovered-data-first-discovered">
<h3>discovered_data.first_discovered</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.first_discovered">
discovered_data.first_discovered</dt>
<dd></dd></dl>

<p>The date and time the IP address was first discovered in <a href="/reference/glossary/">Epoch seconds</a>
format.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.first_discovered is a search-only field.</p>
</section>
<section id="discovered-data-iprg-no">
<h3>discovered_data.iprg_no</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.iprg_no">
discovered_data.iprg_no</dt>
<dd></dd></dl>

<p>The port redundant group number.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.iprg_no is a search-only field.</p>
</section>
<section id="discovered-data-iprg-state">
<h3>discovered_data.iprg_state</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.iprg_state">
discovered_data.iprg_state</dt>
<dd></dd></dl>

<p>The status for the IP address within port redundant group.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.iprg_state is a search-only field.</p>
</section>
<section id="discovered-data-iprg-type">
<h3>discovered_data.iprg_type</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.iprg_type">
discovered_data.iprg_type</dt>
<dd></dd></dl>

<p>The port redundant group type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.iprg_type is a search-only field.</p>
</section>
<section id="discovered-data-last-discovered">
<h3>discovered_data.last_discovered</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.last_discovered">
discovered_data.last_discovered</dt>
<dd></dd></dl>

<p>The date and time the IP address was last discovered in <a href="/reference/glossary/">Epoch seconds</a>
format.</p>
<p><strong>Type</strong></p>
<p>Timestamp.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.last_discovered is a search-only field.</p>
</section>
<section id="discovered-data-mac-address">
<h3>discovered_data.mac_address</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.mac_address">
discovered_data.mac_address</dt>
<dd></dd></dl>

<p>The discovered MAC address for the host. This is the unique identifier of a
network device. The discovery acquires the MAC address for hosts that are
located on the same network as the Grid member that is running the
discovery. This can also be the MAC address of a virtual entity on a specified
vSphere server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.mac_address is a search-only field.</p>
</section>
<section id="discovered-data-mgmt-ip-address">
<h3>discovered_data.mgmt_ip_address</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.mgmt_ip_address">
discovered_data.mgmt_ip_address</dt>
<dd></dd></dl>

<p>The management IP address of the end host that has more than one IP.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.mgmt_ip_address is a search-only field.</p>
</section>
<section id="discovered-data-netbios-name">
<h3>discovered_data.netbios_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.netbios_name">
discovered_data.netbios_name</dt>
<dd></dd></dl>

<p>The name returned in the NetBIOS reply or the name you manually register for the
discovered host.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.netbios_name is a search-only field.</p>
</section>
<section id="discovered-data-network-component-contact">
<h3>discovered_data.network_component_contact</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.network_component_contact">
discovered_data.network_component_contact</dt>
<dd></dd></dl>

<p>Contact information from network component on which
the IP address was discovered.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_contact is a search-only field.</p>
</section>
<section id="discovered-data-network-component-description">
<h3>discovered_data.network_component_description</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.network_component_description">
discovered_data.network_component_description</dt>
<dd></dd></dl>

<p>A textual description of the switch that is connected to the end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_description is a search-only field.</p>
</section>
<section id="discovered-data-network-component-ip">
<h3>discovered_data.network_component_ip</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.network_component_ip">
discovered_data.network_component_ip</dt>
<dd></dd></dl>

<p>The <a href="/reference/glossary/">IPv4 Address</a> or <a href="/reference/glossary/">IPv6 Address</a> of the switch that is connected
to the end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_ip is a search-only field.</p>
</section>
<section id="discovered-data-network-component-location">
<h3>discovered_data.network_component_location</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.network_component_location">
discovered_data.network_component_location</dt>
<dd></dd></dl>

<p>Location of network component on which the IP address was discovered.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_location is a search-only field.</p>
</section>
<section id="discovered-data-network-component-model">
<h3>discovered_data.network_component_model</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.network_component_model">
discovered_data.network_component_model</dt>
<dd></dd></dl>

<p>Model name of the switch port connected to the end device in the
vendor terminology.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_model is a search-only field.</p>
</section>
<section id="discovered-data-network-component-name">
<h3>discovered_data.network_component_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.network_component_name">
discovered_data.network_component_name</dt>
<dd></dd></dl>

<p>If a reverse lookup was successful for the IP address associated with this
switch, the host name is displayed here.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_name is a search-only field.</p>
</section>
<section id="discovered-data-network-component-port-description">
<h3>discovered_data.network_component_port_description</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.network_component_port_description">
discovered_data.network_component_port_description</dt>
<dd></dd></dl>

<p>A textual description of the switch port that is connected to the end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_port_description is a search-only field.</p>
</section>
<section id="discovered-data-network-component-port-name">
<h3>discovered_data.network_component_port_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.network_component_port_name">
discovered_data.network_component_port_name</dt>
<dd></dd></dl>

<p>The name of the switch port connected to the end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_port_name is a search-only field.</p>
</section>
<section id="discovered-data-network-component-port-number">
<h3>discovered_data.network_component_port_number</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.network_component_port_number">
discovered_data.network_component_port_number</dt>
<dd></dd></dl>

<p>The number of the switch port connected to the end device.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_port_number is a search-only field.</p>
</section>
<section id="discovered-data-network-component-type">
<h3>discovered_data.network_component_type</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.network_component_type">
discovered_data.network_component_type</dt>
<dd></dd></dl>

<p>Identifies the switch that is connected to the end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_type is a search-only field.</p>
</section>
<section id="discovered-data-network-component-vendor">
<h3>discovered_data.network_component_vendor</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.network_component_vendor">
discovered_data.network_component_vendor</dt>
<dd></dd></dl>

<p>The vendor name of the switch port connected to the end host.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.network_component_vendor is a search-only field.</p>
</section>
<section id="discovered-data-open-ports">
<h3>discovered_data.open_ports</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.open_ports">
discovered_data.open_ports</dt>
<dd></dd></dl>

<p>The list of opened ports on the IP address, represented as:
“TCP: 21,22,23 UDP: 137,139”. Limited to max total 1000 ports.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.open_ports is a search-only field.</p>
</section>
<section id="discovered-data-os">
<h3>discovered_data.os</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.os">
discovered_data.os</dt>
<dd></dd></dl>

<p>The operating system of the detected host or virtual entity. The OS can be one
of the following:</p>
<blockquote><ul>
<li><p>Microsoft for all discovered hosts that have a non-null value in the MAC
addresses using the NetBIOS discovery method.</p></li>
<li><p>A value that a TCP discovery returns.</p></li>
<li><p>The OS of a virtual entity on a vSphere server.</p></li>
</ul>
</blockquote>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.os is a search-only field.</p>
</section>
<section id="discovered-data-port-duplex">
<h3>discovered_data.port_duplex</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.port_duplex">
discovered_data.port_duplex</dt>
<dd></dd></dl>

<p>The negotiated or operational duplex setting of the switch port connected to
the end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_duplex is a search-only field.</p>
</section>
<section id="discovered-data-port-link-status">
<h3>discovered_data.port_link_status</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.port_link_status">
discovered_data.port_link_status</dt>
<dd></dd></dl>

<p>The link status of the switch port connected to the end device. Indicates
whether it is connected.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_link_status is a search-only field.</p>
</section>
<section id="discovered-data-port-speed">
<h3>discovered_data.port_speed</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.port_speed">
discovered_data.port_speed</dt>
<dd></dd></dl>

<p>The interface speed, in Mbps, of the switch port.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_speed is a search-only field.</p>
</section>
<section id="discovered-data-port-status">
<h3>discovered_data.port_status</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.port_status">
discovered_data.port_status</dt>
<dd></dd></dl>

<p>The operational status of the switch port. Indicates whether the port is up or
down.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_status is a search-only field.</p>
</section>
<section id="discovered-data-port-type">
<h3>discovered_data.port_type</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.port_type">
discovered_data.port_type</dt>
<dd></dd></dl>

<p>The type of switch port.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_type is a search-only field.</p>
</section>
<section id="discovered-data-port-vlan-description">
<h3>discovered_data.port_vlan_description</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.port_vlan_description">
discovered_data.port_vlan_description</dt>
<dd></dd></dl>

<p>The description of the VLAN of the switch port that is connected to the
end device.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_vlan_description is a search-only field.</p>
</section>
<section id="discovered-data-port-vlan-name">
<h3>discovered_data.port_vlan_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.port_vlan_name">
discovered_data.port_vlan_name</dt>
<dd></dd></dl>

<p>The name of the VLAN of the switch port.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_vlan_name is a search-only field.</p>
</section>
<section id="discovered-data-port-vlan-number">
<h3>discovered_data.port_vlan_number</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.port_vlan_number">
discovered_data.port_vlan_number</dt>
<dd></dd></dl>

<p>The ID of the VLAN of the switch port.</p>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.port_vlan_number is a search-only field.</p>
</section>
<section id="discovered-data-task-name">
<h3>discovered_data.task_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.task_name">
discovered_data.task_name</dt>
<dd></dd></dl>

<p>The name of the discovery task.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.task_name is a search-only field.</p>
</section>
<section id="discovered-data-tenant">
<h3>discovered_data.tenant</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.tenant">
discovered_data.tenant</dt>
<dd></dd></dl>

<p>Discovered tenant.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.tenant is a search-only field.</p>
</section>
<section id="discovered-data-v-adapter">
<h3>discovered_data.v_adapter</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.v_adapter">
discovered_data.v_adapter</dt>
<dd></dd></dl>

<p>The name of the physical network adapter through which the virtual entity is
connected to the appliance.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_adapter is a search-only field.</p>
</section>
<section id="discovered-data-v-cluster">
<h3>discovered_data.v_cluster</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.v_cluster">
discovered_data.v_cluster</dt>
<dd></dd></dl>

<p>The name of the VMware cluster to which the virtual entity belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_cluster is a search-only field.</p>
</section>
<section id="discovered-data-v-datacenter">
<h3>discovered_data.v_datacenter</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.v_datacenter">
discovered_data.v_datacenter</dt>
<dd></dd></dl>

<p>The name of the vSphere datacenter or container to which the virtual entity
belongs.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_datacenter is a search-only field.</p>
</section>
<section id="discovered-data-v-entity-name">
<h3>discovered_data.v_entity_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.v_entity_name">
discovered_data.v_entity_name</dt>
<dd></dd></dl>

<p>The name of the virtual entity.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_entity_name is a search-only field.</p>
</section>
<section id="discovered-data-v-entity-type">
<h3>discovered_data.v_entity_type</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.v_entity_type">
discovered_data.v_entity_type</dt>
<dd></dd></dl>

<p>The virtual entity type. This can be blank or one of the following:
Virtual Machine, Virtual Host, or Virtual Center.
Virtual Center represents a VMware vCenter server.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_entity_type is a search-only field.</p>
</section>
<section id="discovered-data-v-host">
<h3>discovered_data.v_host</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.v_host">
discovered_data.v_host</dt>
<dd></dd></dl>

<p>The name of the VMware server on which the virtual entity was discovered.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_host is a search-only field.</p>
</section>
<section id="discovered-data-v-switch">
<h3>discovered_data.v_switch</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.v_switch">
discovered_data.v_switch</dt>
<dd></dd></dl>

<p>The name of the switch to which the virtual entity is connected.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.v_switch is a search-only field.</p>
</section>
<section id="discovered-data-vlan-port-group">
<h3>discovered_data.vlan_port_group</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vlan_port_group">
discovered_data.vlan_port_group</dt>
<dd></dd></dl>

<p>Port group which the virtual machine belongs to.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vlan_port_group is a search-only field.</p>
</section>
<section id="discovered-data-vmhost-ip-address">
<h3>discovered_data.vmhost_ip_address</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vmhost_ip_address">
discovered_data.vmhost_ip_address</dt>
<dd></dd></dl>

<dl>
<dt>IP address of the physical node on which the virtual machine is</dt><dd><p>hosted.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmhost_ip_address is a search-only field.</p>
</section>
<section id="discovered-data-vmhost-mac-address">
<h3>discovered_data.vmhost_mac_address</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vmhost_mac_address">
discovered_data.vmhost_mac_address</dt>
<dd></dd></dl>

<dl>
<dt>MAC address of the physical node on which the virtual machine is</dt><dd><p>hosted.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmhost_mac_address is a search-only field.</p>
</section>
<section id="discovered-data-vmhost-name">
<h3>discovered_data.vmhost_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vmhost_name">
discovered_data.vmhost_name</dt>
<dd></dd></dl>

<dl>
<dt>Name of the physical node on which the virtual machine is</dt><dd><p>hosted.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmhost_name is a search-only field.</p>
</section>
<section id="discovered-data-vmhost-nic-names">
<h3>discovered_data.vmhost_nic_names</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vmhost_nic_names">
discovered_data.vmhost_nic_names</dt>
<dd></dd></dl>

<dl>
<dt>List of all physical port names used by the virtual switch on the</dt><dd><p>physical node on which the virtual machine is hosted. Represented
as: “eth1,eth2,eth3”.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmhost_nic_names is a search-only field.</p>
</section>
<section id="discovered-data-vmhost-subnet-cidr">
<h3>discovered_data.vmhost_subnet_cidr</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vmhost_subnet_cidr">
discovered_data.vmhost_subnet_cidr</dt>
<dd></dd></dl>

<dl>
<dt>CIDR subnet of the physical node on which the virtual machine</dt><dd><p>is hosted.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmhost_subnet_cidr is a search-only field.</p>
</section>
<section id="discovered-data-vmi-id">
<h3>discovered_data.vmi_id</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vmi_id">
discovered_data.vmi_id</dt>
<dd></dd></dl>

<p>ID of the virtual machine.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmi_id is a search-only field.</p>
</section>
<section id="discovered-data-vmi-ip-type">
<h3>discovered_data.vmi_ip_type</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vmi_ip_type">
discovered_data.vmi_ip_type</dt>
<dd></dd></dl>

<p>Discovered IP address type.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmi_ip_type is a search-only field.</p>
</section>
<section id="discovered-data-vmi-is-public-address">
<h3>discovered_data.vmi_is_public_address</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vmi_is_public_address">
discovered_data.vmi_is_public_address</dt>
<dd></dd></dl>

<p>Indicates whether the IP address is a public address.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmi_is_public_address is a search-only field.</p>
</section>
<section id="discovered-data-vmi-name">
<h3>discovered_data.vmi_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vmi_name">
discovered_data.vmi_name</dt>
<dd></dd></dl>

<p>Name of the virtual machine.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmi_name is a search-only field.</p>
</section>
<section id="discovered-data-vmi-private-address">
<h3>discovered_data.vmi_private_address</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vmi_private_address">
discovered_data.vmi_private_address</dt>
<dd></dd></dl>

<p>Private IP address of the virtual machine.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmi_private_address is a search-only field.</p>
</section>
<section id="discovered-data-vmi-tenant-id">
<h3>discovered_data.vmi_tenant_id</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vmi_tenant_id">
discovered_data.vmi_tenant_id</dt>
<dd></dd></dl>

<p>ID of the tenant which virtual machine belongs to.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vmi_tenant_id is a search-only field.</p>
</section>
<section id="discovered-data-vport-conf-mode">
<h3>discovered_data.vport_conf_mode</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vport_conf_mode">
discovered_data.vport_conf_mode</dt>
<dd></dd></dl>

<dl>
<dt>Configured mode of the network adapter on the virtual switch</dt><dd><p>where the virtual machine connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>Full-duplex</p></li>
<li><p>Half-duplex</p></li>
<li><p>Unknown</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_conf_mode is a search-only field.</p>
</section>
<section id="discovered-data-vport-conf-speed">
<h3>discovered_data.vport_conf_speed</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vport_conf_speed">
discovered_data.vport_conf_speed</dt>
<dd></dd></dl>

<dl>
<dt>Configured speed of the network adapter on the virtual switch</dt><dd><p>where the virtual machine connected to. Unit is kb.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_conf_speed is a search-only field.</p>
</section>
<section id="discovered-data-vport-link-status">
<h3>discovered_data.vport_link_status</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vport_link_status">
discovered_data.vport_link_status</dt>
<dd></dd></dl>

<dl>
<dt>Link status of the network adapter on the virtual switch where the</dt><dd><p>virtual machine connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_link_status is a search-only field.</p>
</section>
<section id="discovered-data-vport-mac-address">
<h3>discovered_data.vport_mac_address</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vport_mac_address">
discovered_data.vport_mac_address</dt>
<dd></dd></dl>

<dl>
<dt>MAC address of the network adapter on the virtual switch where the</dt><dd><p>virtual machine connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_mac_address is a search-only field.</p>
</section>
<section id="discovered-data-vport-mode">
<h3>discovered_data.vport_mode</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vport_mode">
discovered_data.vport_mode</dt>
<dd></dd></dl>

<dl>
<dt>Actual mode of the network adapter on the virtual switch where</dt><dd><p>the virtual machine connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>Full-duplex</p></li>
<li><p>Half-duplex</p></li>
<li><p>Unknown</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_mode is a search-only field.</p>
</section>
<section id="discovered-data-vport-name">
<h3>discovered_data.vport_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vport_name">
discovered_data.vport_name</dt>
<dd></dd></dl>

<dl>
<dt>Name of the network adapter on the virtual switch connected with</dt><dd><p>the virtual machine.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_name is a search-only field.</p>
</section>
<section id="discovered-data-vport-speed">
<h3>discovered_data.vport_speed</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vport_speed">
discovered_data.vport_speed</dt>
<dd></dd></dl>

<dl>
<dt>Actual speed of the network adapter on the virtual switch where</dt><dd><p>the virtual machine connected to. Unit is kb.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vport_speed is a search-only field.</p>
</section>
<section id="discovered-data-vrf-description">
<h3>discovered_data.vrf_description</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vrf_description">
discovered_data.vrf_description</dt>
<dd></dd></dl>

<p>Description of the VRF.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vrf_description is a search-only field.</p>
</section>
<section id="discovered-data-vrf-name">
<h3>discovered_data.vrf_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vrf_name">
discovered_data.vrf_name</dt>
<dd></dd></dl>

<p>The name of the VRF.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vrf_name is a search-only field.</p>
</section>
<section id="discovered-data-vrf-rd">
<h3>discovered_data.vrf_rd</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vrf_rd">
discovered_data.vrf_rd</dt>
<dd></dd></dl>

<p>Route distinguisher of the VRF.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vrf_rd is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-available-ports-count">
<h3>discovered_data.vswitch_available_ports_count</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_available_ports_count">
discovered_data.vswitch_available_ports_count</dt>
<dd></dd></dl>

<dl>
<dt>Numer of available ports reported by the virtual switch on</dt><dd><p>which the virtual machine/vport connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>Unsigned integer.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘!=’ (negative search)</p></li>
<li><p>‘&gt;=’ (greater than search)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘&lt;=’ (less than search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_available_ports_count is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-id">
<h3>discovered_data.vswitch_id</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_id">
discovered_data.vswitch_id</dt>
<dd></dd></dl>

<p>ID of the virtual switch.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_id is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-ipv6-enabled">
<h3>discovered_data.vswitch_ipv6_enabled</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_ipv6_enabled">
discovered_data.vswitch_ipv6_enabled</dt>
<dd></dd></dl>

<p>Indicates the virtual switch has IPV6 enabled.</p>
<p><strong>Type</strong></p>
<p>Bool.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_ipv6_enabled is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-name">
<h3>discovered_data.vswitch_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_name">
discovered_data.vswitch_name</dt>
<dd></dd></dl>

<p>Name of the virtual switch.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_name is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-segment-id">
<h3>discovered_data.vswitch_segment_id</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_segment_id">
discovered_data.vswitch_segment_id</dt>
<dd></dd></dl>

<dl>
<dt>ID of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_segment_id is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-segment-name">
<h3>discovered_data.vswitch_segment_name</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_segment_name">
discovered_data.vswitch_segment_name</dt>
<dd></dd></dl>

<dl>
<dt>Name of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_segment_name is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-segment-port-group">
<h3>discovered_data.vswitch_segment_port_group</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_segment_port_group">
discovered_data.vswitch_segment_port_group</dt>
<dd></dd></dl>

<dl>
<dt>Port group of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_segment_port_group is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-segment-type">
<h3>discovered_data.vswitch_segment_type</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_segment_type">
discovered_data.vswitch_segment_type</dt>
<dd></dd></dl>

<dl>
<dt>Type of the network segment on which the current virtual</dt><dd><p>machine/vport connected to.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_segment_type is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-tep-dhcp-server">
<h3>discovered_data.vswitch_tep_dhcp_server</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_tep_dhcp_server">
discovered_data.vswitch_tep_dhcp_server</dt>
<dd></dd></dl>

<dl>
<dt>DHCP server of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_tep_dhcp_server is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-tep-ip">
<h3>discovered_data.vswitch_tep_ip</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_tep_ip">
discovered_data.vswitch_tep_ip</dt>
<dd></dd></dl>

<dl>
<dt>IP address of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_tep_ip is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-tep-multicast">
<h3>discovered_data.vswitch_tep_multicast</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_tep_multicast">
discovered_data.vswitch_tep_multicast</dt>
<dd></dd></dl>

<dl>
<dt>Muticast address of the virtual tunnel endpoint (VTEP) in the</dt><dd><p>virtual swtich.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_tep_multicast is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-tep-port-group">
<h3>discovered_data.vswitch_tep_port_group</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_tep_port_group">
discovered_data.vswitch_tep_port_group</dt>
<dd></dd></dl>

<dl>
<dt>Port group of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_tep_port_group is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-tep-type">
<h3>discovered_data.vswitch_tep_type</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_tep_type">
discovered_data.vswitch_tep_type</dt>
<dd></dd></dl>

<p>Type of virtual tunnel endpoint (VTEP) in the virtual switch.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_tep_type is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-tep-vlan">
<h3>discovered_data.vswitch_tep_vlan</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_tep_vlan">
discovered_data.vswitch_tep_vlan</dt>
<dd></dd></dl>

<dl>
<dt>VLAN of the virtual tunnel endpoint (VTEP) in the virtual</dt><dd><p>switch.</p>
</dd>
</dl>
<p><strong>Type</strong></p>
<p>String.</p>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘~=’ (regular expression)</p></li>
<li><p>‘=’ (exact equality)</p></li>
<li><p>‘:=’ (case insensitive search)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_tep_vlan is a search-only field.</p>
</section>
<section id="discovered-data-vswitch-type">
<h3>discovered_data.vswitch_type</h3>
<dl class="wapi attribute">
<dt id="lease.discovered_data.vswitch_type">
discovered_data.vswitch_type</dt>
<dd></dd></dl>

<p>Type of the virtual switch: standard or distributed.</p>
<p><strong>Type</strong></p>
<p>String.</p>
<dl>
<dt>Valid values are:</dt><dd><ul>
<li><p>Distributed</p></li>
<li><p>Standard</p></li>
<li><p>Unknown</p></li>
</ul>
</dd>
</dl>
<p><strong>Search</strong></p>
<p>The field is available for search via</p>
<ul>
<li><p>‘=’ (exact equality)</p></li>
</ul>
<p><strong>Notes</strong></p>
<p>discovered_data.vswitch_type is a search-only field.</p>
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
<tr class="row-even"><td><p>address</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>! &lt; = &gt; ~</p></td>
</tr>
<tr class="row-odd"><td><p>billing_class</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>binding_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>client_hostname</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>cltt</p></td>
<td><p>Timestamp</p></td>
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
<tr class="row-even"><td><p>ends</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>fingerprint</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>: = ~</p></td>
</tr>
<tr class="row-even"><td><p>hardware</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_duid</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_iaid</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>ipv6_preferred_lifetime</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>ipv6_prefix_bits</p></td>
<td><p>Unsigned int</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>is_invalid_mac</p></td>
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
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>network_view</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>Y</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>never_ends</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>never_starts</p></td>
<td><p>Bool</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>next_binding_state</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>on_commit</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>on_expiry</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>on_release</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>option</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>protocol</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>remote_id</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>requested_options</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>=</p></td>
</tr>
<tr class="row-odd"><td><p>served_by</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>server_host_name</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>starts</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>tsfp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>tstp</p></td>
<td><p>Timestamp</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-even"><td><p>uid</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
<tr class="row-odd"><td><p>username</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>= ~</p></td>
</tr>
<tr class="row-even"><td><p>variable</p></td>
<td><p>String</p></td>
<td><p>N</p></td>
<td><p>Y</p></td>
<td><p>N</p></td>
<td><p>N/A</p></td>
</tr>
</tbody>
</table>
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
</section>
