---
layout: "layouts/page.njk"
title: "Network Workflow"
description: "Create, search, update, and delete network objects safely."
section: "Guide"
---
Network workflows usually start by searching for an existing network, then creating or modifying only if needed. Use temporary test networks for validation.

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-3-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-3-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-3-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-3-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-3-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-3-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-3-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-3-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-3-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-3-curl-tab" data-language="curl">

```bash
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/network?_return_fields%2B=comment&_max_results=25"
```

</div>
<div id="tabs-3-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-3-python-tab" data-language="python" hidden>

```python
import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}/wapi/v2.13.7/network"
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
<div id="tabs-3-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-3-bash-tab" data-language="bash" hidden>

```bash
#!/usr/bin/env bash
set -euo pipefail

: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

response=$(curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/network?_return_fields%2B=comment&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-3-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-3-powershell-tab" data-language="powershell" hidden>

```powershell
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName/wapi/v2.13.7/network?_return_fields%2B=comment&_max_results=25"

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
