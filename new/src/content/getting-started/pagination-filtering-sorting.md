---
layout: "layouts/page.njk"
title: "Pagination, Filtering, and Sorting"
description: "How to control large WAPI result sets."
section: "Guide"
---
Use search parameters and return-field controls to limit response size. For complete GET semantics, see [Methods](/getting-started/methods/#get).

| Option | Purpose |
|---|---|
| `_return_fields` | Return only specific fields. |
| `_return_fields+` | Return additional fields beyond the default set. |
| `_max_results` | Limit returned objects. Negative values request an error if exceeded. |
| `_paging=1` | Enable paged results. |
| `_return_as_object=1` | Return an object containing `result` and optional `next_page_id`. |
| `_page_id` | Fetch the next page using the previous `next_page_id`. |

Repeated `_return_fields` options are equivalent to one comma-separated list. Search conditions are combined with AND. Search modifiers are documented on [Methods](/getting-started/methods/#search-conditions).

<div class="code-tabs">
<div class="tab-list" role="tablist" aria-label="Language examples">
<button id="tabs-2-curl-tab" role="tab" type="button" aria-selected="true" aria-controls="tabs-2-curl" data-language="curl" tabindex="0">cURL</button>
<button id="tabs-2-python-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-2-python" data-language="python" tabindex="-1">Python</button>
<button id="tabs-2-bash-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-2-bash" data-language="bash" tabindex="-1">Bash</button>
<button id="tabs-2-powershell-tab" role="tab" type="button" aria-selected="false" aria-controls="tabs-2-powershell" data-language="powershell" tabindex="-1">PowerShell</button>
</div>
<div id="tabs-2-curl" class="tab-panel" role="tabpanel" aria-labelledby="tabs-2-curl-tab" data-language="curl">

```bash
# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${WAPI_HOST:?Set WAPI_HOST}"
: "${WAPI_USERNAME:?Set WAPI_USERNAME}"
: "${WAPI_PASSWORD:?Set WAPI_PASSWORD}"

curl --fail-with-body --show-error --silent \
  --user "${WAPI_USERNAME}:${WAPI_PASSWORD}" \
  --header "Accept: application/json" \
  "https://${WAPI_HOST}/wapi/v2.13.7/record:a?_return_fields=_ref&_max_results=25"
```

</div>
<div id="tabs-2-python" class="tab-panel" role="tabpanel" aria-labelledby="tabs-2-python-tab" data-language="python">

```python
import os
import requests

# Read connection settings from the environment so credentials are not stored
# in the script. WAPI_HOST should be the Grid Manager hostname or IP address.
host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

# Use the object collection endpoint for searches and request only fields the
# example needs. Replace the WAPI version in the path if your Grid requires it.
url = f"https://{host}/wapi/v2.13.7/record:a"
params = {"_return_fields": "_ref", "_max_results": 25}

response = requests.get(
    url,
    params=params,
    auth=(username, password),
    headers={"Accept": "application/json"},
    timeout=30,
)
# Raise an exception for HTTP errors before parsing the JSON response.
response.raise_for_status()
print(response.json())
```

</div>
<div id="tabs-2-bash" class="tab-panel" role="tabpanel" aria-labelledby="tabs-2-bash-tab" data-language="bash">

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
  "https://${WAPI_HOST}/wapi/v2.13.7/record:a?_return_fields=_ref&_max_results=25")

printf '%s\n' "$response"
```

</div>
<div id="tabs-2-powershell" class="tab-panel" role="tabpanel" aria-labelledby="tabs-2-powershell-tab" data-language="powershell">

```powershell
# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName/wapi/v2.13.7/record:a?_return_fields=_ref&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}
```

</div>
</div>
