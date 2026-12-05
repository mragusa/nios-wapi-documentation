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

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.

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

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
| [`address`](#field-address) | String. | Search-only | No | No | Yes |
| [`duid`](#field-duid) | String. | Search-only | No | No | Yes |
| [`fqdn`](#field-fqdn) | String. | Search-only | No | No | Yes |
| [`mac_address`](#field-mac-address) | String. | Search-only | No | No | Yes |
| [`objtype`](#field-objtype) | String. Valid values are: All AllNetwork AllZone IPAMObjects ad_auth_service admingroup adminrole adminuser allendpoints allnsgroup approvalworkflow awsrte53taskgroup awsuser azurednstaskgroup azureuser bulkhost certificate:authservice ciscoise:notificationrule datacollectioncluster dhcpfailover dhcpoptionspace discovery:device discovery:deviceinterface discovery:memberproperties dns64group dtc:lbdn dtc:monitor:http dtc:monitor:icmp dtc:monitor:pdp dtc:monitor:sip dtc:monitor:snmp dtc:monitor:tcp dtc:pool dtc:server dtc:topology filterfingerprint filtermac filternac filteroption filterrelayagent fingerprint fixedaddress fixedaddresstemplate ftpuser gcpdnstaskgroup gcpuser gmcschedule grid:dhcpproperties grid:dns grid:filedistribution grid:servicerestart:group grid:threatinsight ipv6dhcpoptionspace ipv6filteroption ipv6fixedaddress ipv6fixedaddresstemplate ipv6network ipv6networkcontainer ipv6networktemplate ipv6range ipv6rangetemplate ipv6sharednetwork kerberoskey ldap_auth_service lease macfilteraddress mastergrid member member:dhcpproperties member:dns member:filedistribution member:threatprotection mgm:allrecords mgm:dhcpobjects mgm:discovery_data mgm:dnsview mgm:exclude mgm:grid mgm:host mgm:lease mgm:member mgm:network mgm:networkview mgm:zone msserver msserver:adsites:domain msserver:adsites:site msserver:dhcp msserver:dns mssuperscope multiregions namedacl natgroup network networkcontainer networktemplate networkuser networkview notification:rule nsgroup nsgroup:delegation nsgroup:forwardingmember nsgroup:forwardstubserver nsgroup:stubmember parentalcontrol:avp parentalcontrol:subscribersite radius:authservice range rangetemplate record:a record:aaaa record:alias record:caa record:cname record:dhcid record:dname record:dnskey record:ds record:host record:host_ipv4addr record:host_ipv6addr record:https record:mx record:naptr record:ns record:nsec record:nsec3param record:ptr record:rpz:a record:rpz:a:ipaddress record:rpz:aaaa record:rpz:aaaa:ipaddress record:rpz:cname record:rpz:cname:clientipaddress record:rpz:cname:clientipaddressdn record:rpz:cname:ipaddress record:rpz:cname:ipaddressdn record:rpz:https record:rpz:mx record:rpz:naptr record:rpz:ptr record:rpz:srv record:rpz:svcb record:rpz:txt record:rrsig record:srv record:svcb record:tlsa record:txt record:unknown rir:organization roaminghost ruleset saml:authservice sharednetwork sharedrecord:a sharedrecord:aaaa sharedrecord:cname sharedrecord:mx sharedrecord:srv sharedrecord:txt sharedrecordgroup snmpuser superhost tacacsplus:authservice tftpfiledir threatinsight:insight_allowlist threatinsight:moduleset threatprotection:profile upgradegroup vdiscoverytask view vlan vlanrange vlanview | Search-only | No | No | Yes |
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
| Writable on update | No |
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
| Writable on update | No |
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
| Writable on update | No |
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
| Writable on update | No |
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
| Type | String. Valid values are: All AllNetwork AllZone IPAMObjects ad_auth_service admingroup adminrole adminuser allendpoints allnsgroup approvalworkflow awsrte53taskgroup awsuser azurednstaskgroup azureuser bulkhost certificate:authservice ciscoise:notificationrule datacollectioncluster dhcpfailover dhcpoptionspace discovery:device discovery:deviceinterface discovery:memberproperties dns64group dtc:lbdn dtc:monitor:http dtc:monitor:icmp dtc:monitor:pdp dtc:monitor:sip dtc:monitor:snmp dtc:monitor:tcp dtc:pool dtc:server dtc:topology filterfingerprint filtermac filternac filteroption filterrelayagent fingerprint fixedaddress fixedaddresstemplate ftpuser gcpdnstaskgroup gcpuser gmcschedule grid:dhcpproperties grid:dns grid:filedistribution grid:servicerestart:group grid:threatinsight ipv6dhcpoptionspace ipv6filteroption ipv6fixedaddress ipv6fixedaddresstemplate ipv6network ipv6networkcontainer ipv6networktemplate ipv6range ipv6rangetemplate ipv6sharednetwork kerberoskey ldap_auth_service lease macfilteraddress mastergrid member member:dhcpproperties member:dns member:filedistribution member:threatprotection mgm:allrecords mgm:dhcpobjects mgm:discovery_data mgm:dnsview mgm:exclude mgm:grid mgm:host mgm:lease mgm:member mgm:network mgm:networkview mgm:zone msserver msserver:adsites:domain msserver:adsites:site msserver:dhcp msserver:dns mssuperscope multiregions namedacl natgroup network networkcontainer networktemplate networkuser networkview notification:rule nsgroup nsgroup:delegation nsgroup:forwardingmember nsgroup:forwardstubserver nsgroup:stubmember parentalcontrol:avp parentalcontrol:subscribersite radius:authservice range rangetemplate record:a record:aaaa record:alias record:caa record:cname record:dhcid record:dname record:dnskey record:ds record:host record:host_ipv4addr record:host_ipv6addr record:https record:mx record:naptr record:ns record:nsec record:nsec3param record:ptr record:rpz:a record:rpz:a:ipaddress record:rpz:aaaa record:rpz:aaaa:ipaddress record:rpz:cname record:rpz:cname:clientipaddress record:rpz:cname:clientipaddressdn record:rpz:cname:ipaddress record:rpz:cname:ipaddressdn record:rpz:https record:rpz:mx record:rpz:naptr record:rpz:ptr record:rpz:srv record:rpz:svcb record:rpz:txt record:rrsig record:srv record:svcb record:tlsa record:txt record:unknown rir:organization roaminghost ruleset saml:authservice sharednetwork sharedrecord:a sharedrecord:aaaa sharedrecord:cname sharedrecord:mx sharedrecord:srv sharedrecord:txt sharedrecordgroup snmpuser superhost tacacsplus:authservice tftpfiledir threatinsight:insight_allowlist threatinsight:moduleset threatprotection:profile upgradegroup vdiscoverytask view vlan vlanrange vlanview |
| Create status | Optional or conditional when writable |
| Readable | No |
| Writable on update | No |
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
| Writable on update | No |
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

    object := newWAPIObject("search", nil, nil)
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

### Regular-expression search

Field capability evidence here is from the **WAPI 2.13.7 legacy source snapshot**; migration to 2.14 has not yet been validated. Per-field documented search modifiers are authoritative.

See [Search and inheritance](/getting-started/search-and-inheritance/) for shared guidance. A search may return multiple instances of this object type; it is not a cross-object-type search.

Never use regex as an unchecked mutation target. Review all results, verify each intended object's identity and permissions, and use its explicit `_ref` only for separately approved changes.

The Search section for `fqdn` documents regex support. The pattern `^(example1|example2)$` selects either complete value, not a literal list: replace these illustrative values with appropriate data. Matches depend on actual Grid data and may be empty.

Read-only GET URL template (replace the host; the WAPI version matches the legacy capability evidence):

```text
https://GRID_HOST/wapi/v2.13.7/search?fqdn%7E=%5E%28example1%7Cexample2%29%24&_max_results=20
```

The field's `~` operator and pattern are URL-encoded. `_max_results=20` bounds the response; narrow the search if the server reports too many results rather than assuming a complete inventory.

Patterns before URL encoding: `^example` means prefix, `example` means unanchored substring, and `^example\.com$` matches a complete value with a literal dot. Parentheses and `|` group alternatives; anchors bound the entire value. Do not assume advanced lookarounds, inline flags, or backreferences are supported: they are not established by this guide.

### Create example

This object is documented as not supporting create operations in the current WAPI reference.

### Update example

This object is documented as not supporting update operations in the current WAPI reference.

### Delete example

This object is documented as not supporting delete operations in the current WAPI reference.



## Usage guidance

### Success response

Successful collection GET requests return matching objects.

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
