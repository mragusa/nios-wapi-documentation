---
layout: "layouts/page.njk"
title: "DNS Record Workflow"
description: "Common DNS record operations with object references."
section: "Guide"
---
DNS record objects such as `record:a`, `record:aaaa`, `record:cname`, and `record:host` are managed as WAPI objects. Search first, create only in a test zone, then reuse the returned `_ref` for updates or deletion.

## Goal

Create a temporary `record:a` object in an existing DNS zone, verify the object reference, update TTL/comment fields, and remove the record.

## Before you start

The target DNS zone and view must already exist. Use a disposable host name in that zone so cleanup is safe.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| `WAPI_HOST` | Appliance host name or address. |
| `WAPI_USERNAME` | WAPI user name. |
| `WAPI_PASSWORD` | WAPI password. |
| `WAPI_DNS_NAME` | Required host name in an existing authoritative zone. |
| `WAPI_DNS_VIEW` | Optional DNS view. Defaults to `default`. |
| `WAPI_RECORD_IPV4` | Optional IPv4 address. Defaults to `192.0.2.10`. |

## Step 1: Confirm The Record Is Disposable

Search for the target `name` and `view`. If an existing production record is returned, do not continue with the create/update/delete sequence.

## Step 2: Create The A Record

Create `record:a` with a short TTL and a comment identifying the record as workflow test data.

## Step 3: Update By Object Reference

Use the returned `_ref` for `PUT` and request `name,ipv4addr,ttl,comment` in the response to verify the update.

## Step 4: Delete The A Record

Delete only the object reference created by this workflow. Do not delete by collection URL.

## Complete example

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-4-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-4-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-4-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-4-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-4-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-4-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-4-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-4-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-4-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-4-curl-tab" data-language="curl">

```bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_DNS_NAME"

WAPI_DNS_VIEW="${WAPI_DNS_VIEW:-default}"
WAPI_RECORD_IPV4="${WAPI_RECORD_IPV4:-192.0.2.10}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "name=$WAPI_DNS_NAME"   --data-urlencode "view=$WAPI_DNS_VIEW"   --data-urlencode "_return_fields=_ref,name,ipv4addr,view,comment"   "$base_url/record:a"

create_body=$(printf '{"name":"%s","ipv4addr":"%s","view":"%s","ttl":300,"use_ttl":true,"comment":"WAPI workflow temporary A record"}' "$WAPI_DNS_NAME" "$WAPI_RECORD_IPV4" "$WAPI_DNS_VIEW")
created_response=$(curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request POST   --data "$create_body"   "$base_url/record:a")
record_ref=$(printf '%s' "$created_response" | python3 -c 'import json,sys; value=json.load(sys.stdin); print(value if isinstance(value, str) else value["_ref"])')

update_body='{"ttl":600,"use_ttl":true,"comment":"WAPI workflow temporary A record - verified"}'
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --header "Accept: application/json"   --request PUT   --data "$update_body"   "$base_url/$record_ref?_return_fields=name,ipv4addr,ttl,comment"

curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --request DELETE   "$base_url/$record_ref"
```

</div>
<div id="tabs-4-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-4-python-tab" data-language="python">

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]
dns_name = os.environ["WAPI_DNS_NAME"]
dns_view = os.environ.get("WAPI_DNS_VIEW", "default")
ipv4addr = os.environ.get("WAPI_RECORD_IPV4", "192.0.2.10")
base_url = f"https://{host}/wapi/v2.13.7"

session = requests.Session()
session.auth = (username, password)
session.headers.update({"Accept": "application/json"})

search = session.get(
    f"{base_url}/record:a",
    params={"name": dns_name, "view": dns_view, "_return_fields": "_ref,name,ipv4addr,view,comment"},
    timeout=30,
)
search.raise_for_status()
print("Existing matches:", search.json())

create = session.post(
    f"{base_url}/record:a",
    json={"name": dns_name, "ipv4addr": ipv4addr, "view": dns_view, "ttl": 300, "use_ttl": True, "comment": "WAPI workflow temporary A record"},
    timeout=30,
)
create.raise_for_status()
created = create.json()
record_ref = created if isinstance(created, str) else created["_ref"]

try:
    update = session.put(
        f"{base_url}/{record_ref}",
        params={"_return_fields": "name,ipv4addr,ttl,comment"},
        json={"ttl": 600, "use_ttl": True, "comment": "WAPI workflow temporary A record - verified"},
        timeout=30,
    )
    update.raise_for_status()
    print("Updated object:", update.json())
finally:
    delete = session.delete(f"{base_url}/{record_ref}", timeout=30)
    delete.raise_for_status()
```

</div>
<div id="tabs-4-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-4-bash-tab" data-language="bash">

```bash
#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_DNS_NAME"

WAPI_DNS_VIEW="${WAPI_DNS_VIEW:-default}"
WAPI_RECORD_IPV4="${WAPI_RECORD_IPV4:-192.0.2.10}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

parse_ref() {
  python3 -c 'import json,sys; value=json.load(sys.stdin); print(value if isinstance(value, str) else value["_ref"])'
}

search_response=$(curl --fail-with-body --show-error --silent --get   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Accept: application/json"   --data-urlencode "name=$WAPI_DNS_NAME"   --data-urlencode "view=$WAPI_DNS_VIEW"   --data-urlencode "_return_fields=_ref,name,ipv4addr,view,comment"   "$base_url/record:a")
printf 'Existing matches: %s
' "$search_response"

create_body=$(printf '{"name":"%s","ipv4addr":"%s","view":"%s","ttl":300,"use_ttl":true,"comment":"WAPI workflow temporary A record"}' "$WAPI_DNS_NAME" "$WAPI_RECORD_IPV4" "$WAPI_DNS_VIEW")
created_response=$(curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request POST   --data "$create_body"   "$base_url/record:a")
record_ref=$(printf '%s' "$created_response" | parse_ref)

cleanup() {
  curl --fail-with-body --show-error --silent     --user "$WAPI_USERNAME:$WAPI_PASSWORD"     --request DELETE     "$base_url/$record_ref" >/dev/null || true
}
trap cleanup EXIT

update_body='{"ttl":600,"use_ttl":true,"comment":"WAPI workflow temporary A record - verified"}'
curl --fail-with-body --show-error --silent   --user "$WAPI_USERNAME:$WAPI_PASSWORD"   --header "Content-Type: application/json"   --request PUT   --data "$update_body"   "$base_url/$record_ref?_return_fields=name,ipv4addr,ttl,comment"
```

</div>
<div id="tabs-4-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-4-powershell-tab" data-language="powershell">

```powershell
$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$DnsName = $env:WAPI_DNS_NAME
$DnsView = if ($env:WAPI_DNS_VIEW) { $env:WAPI_DNS_VIEW } else { 'default' }
$Ipv4Addr = if ($env:WAPI_RECORD_IPV4) { $env:WAPI_RECORD_IPV4 } else { '192.0.2.10' }
$BaseUri = "https://$HostName/wapi/v2.13.7"

$SearchUri = "$BaseUri/record:a?name=$([uri]::EscapeDataString($DnsName))&view=$([uri]::EscapeDataString($DnsView))&_return_fields=_ref,name,ipv4addr,view,comment"
Invoke-RestMethod -Method Get -Uri $SearchUri -Credential $Credential -Headers @{ Accept = 'application/json' }

$CreateBody = @{ name = $DnsName; ipv4addr = $Ipv4Addr; view = $DnsView; ttl = 300; use_ttl = $true; comment = 'WAPI workflow temporary A record' } | ConvertTo-Json
$Created = Invoke-RestMethod -Method Post -Uri "$BaseUri/record:a" -Credential $Credential -ContentType 'application/json' -Body $CreateBody
$RecordRef = if ($Created -is [string]) { $Created } else { $Created._ref }

try {
    $UpdateBody = @{ ttl = 600; use_ttl = $true; comment = 'WAPI workflow temporary A record - verified' } | ConvertTo-Json
    Invoke-RestMethod -Method Put -Uri "$BaseUri/$RecordRef?_return_fields=name,ipv4addr,ttl,comment" -Credential $Credential -ContentType 'application/json' -Body $UpdateBody
}
finally {
    Invoke-RestMethod -Method Delete -Uri "$BaseUri/$RecordRef" -Credential $Credential | Out-Null
}
```

</div>
</div>

## Expected result

The create step returns an object reference for the new `record:a`. The update step returns the requested fields, including the changed TTL/comment. The cleanup step deletes the temporary record.

## Troubleshooting

If create fails because the zone does not exist, set `WAPI_DNS_NAME` to a host name under an authoritative zone already configured in the Grid. If the record already exists, choose a disposable name or stop before Step 2.

Related references: [record:a](/reference/objects/record-a/), [record:aaaa](/reference/objects/record-aaaa/), [record:cname](/reference/objects/record-cname/), and [record:host](/reference/objects/record-host/).
