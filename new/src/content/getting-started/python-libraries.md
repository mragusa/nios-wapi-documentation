---
layout: "layouts/page.njk"
title: "Python libraries"
description: "Common Python libraries and SDKs for NIOS WAPI automation."
section: "Guide"
---
Python automation can call WAPI directly with an HTTP client or through a Python library that wraps common connection and object workflows. The libraries below are commonly visible in public Infoblox-related repositories, but this page does not classify either project as officially supported unless the linked repository explicitly states that status.

Use the WAPI reference pages in this documentation set as the source of truth for object names, fields, method support, and function-call behavior. Use each library's repository for library-specific installation, compatibility, and maintenance details.

## Overview

| Library | Evidence-based description | Primary API surface | Source |
|---|---|---|---|
| `infoblox-client` | Infoblox open-source NIOS WAPI client. The repository describes it as a "Client for interacting with Infoblox NIOS over WAPI." | Low-level connector methods and higher-level object classes. | [infoblox-client](https://github.com/infobloxopen/infoblox-client) |
| `ibx-sdk` | Infoblox Professional Services SDK/utility. The repository is under `Infoblox-PS`, includes Professional Services branding, and describes a Python wrapper for Infoblox NIOS WAPI plus tools and scripts. | `Gift` session object, WAPI helper methods, and NIOS command-line tools. | [ibx-sdk](https://github.com/Infoblox-PS/ibx-sdk) |

## infoblox-client

`infoblox-client` provides a lower-level `Connector` interface and higher-level object classes for NIOS WAPI. The repository README shows object retrieval with `get_object`, object creation through classes such as `objects.Network.create`, and CRUD-style object methods such as `create`, `search`, `search_all`, `update`, and `delete`.

The project is distributed on PyPI as `infoblox-client`. The repository shows release `v0.6.2` and setup metadata classifies the development status as alpha. Confirm current version and compatibility in the repository before starting a new integration.

### infoblox-client installation

```bash
python -m pip install infoblox-client
```

### infoblox-client authentication

The connector accepts Basic authentication with `username` and `password`, or certificate authentication with `cert` and `key`. Use environment variables or a secret manager for credentials.

```python
import os

from infoblox_client import connector

# Replace these environment values with your NIOS Grid Manager host,
# WAPI version, credentials, and optional CA bundle path.
options = {
    "host": os.environ["WAPI_HOST"],
    "wapi_version": os.environ.get("WAPI_VERSION", "2.13.7"),
    "username": os.environ["WAPI_USERNAME"],
    "password": os.environ["WAPI_PASSWORD"],
    "ssl_verify": os.environ.get("WAPI_CA_BUNDLE", True),
    "http_request_timeout": 30,
}

conn = connector.Connector(options)
```

### infoblox-client basic usage

Use `get_object` with a WAPI object type and optional search arguments. WAPI collection searches return a list of matching objects.

```python
import os

from infoblox_client import connector

conn = connector.Connector({
    "host": os.environ["WAPI_HOST"],
    "wapi_version": os.environ.get("WAPI_VERSION", "2.13.7"),
    "username": os.environ["WAPI_USERNAME"],
    "password": os.environ["WAPI_PASSWORD"],
    "ssl_verify": os.environ.get("WAPI_CA_BUNDLE", True),
    "http_request_timeout": 30,
})

# Search the object collection endpoint and ask WAPI to return only fields
# needed by the script. Replace WAPI_NETWORK_CIDR with a disposable network
# when testing create, update, or delete workflows.
networks = conn.get_object(
    "network",
    {
        "network": os.environ.get("WAPI_NETWORK_CIDR", "192.0.2.0/24"),
        "network_view": os.environ.get("WAPI_NETWORK_VIEW", "default"),
    },
    return_fields=["_ref", "network", "network_view", "comment"],
)
print(networks)
```

### infoblox-client common operations

Create operations target an object collection. Update and delete operations target the object reference returned by a previous search or create call.

```python
import os

from infoblox_client import connector

conn = connector.Connector({
    "host": os.environ["WAPI_HOST"],
    "wapi_version": os.environ.get("WAPI_VERSION", "2.13.7"),
    "username": os.environ["WAPI_USERNAME"],
    "password": os.environ["WAPI_PASSWORD"],
    "ssl_verify": os.environ.get("WAPI_CA_BUNDLE", True),
    "http_request_timeout": 30,
})

network_cidr = os.environ.get("WAPI_NETWORK_CIDR", "192.0.2.0/24")
network_view = os.environ.get("WAPI_NETWORK_VIEW", "default")

# Create a network object. WAPI commonly returns the new object reference.
network_ref = conn.create_object(
    "network",
    {
        "network": network_cidr,
        "network_view": network_view,
        "comment": "Temporary WAPI example network",
    },
)

try:
    # Update by object reference, not by collection URL.
    updated = conn.update_object(
        network_ref,
        {"comment": "Temporary WAPI example network - verified"},
        return_fields=["network", "network_view", "comment"],
    )
    print(updated)
finally:
    # Delete only the reference created by this example.
    conn.delete_object(network_ref)
```

### infoblox-client error handling

The connector raises library exceptions for common WAPI failures and wraps request timeout/connection errors. Catch the specific library exceptions you can handle, then let unexpected errors fail visibly.

```python
from infoblox_client import exceptions as ib_ex

try:
    conn.get_object("network", {"network": "192.0.2.0/24"})
except ib_ex.InfobloxBadWAPICredential as exc:
    raise SystemExit("Check WAPI username, password, and permissions") from exc
except ib_ex.InfobloxTimeoutError as exc:
    raise SystemExit("WAPI request timed out; check network reachability") from exc
except ib_ex.InfobloxConnectionError as exc:
    raise SystemExit("WAPI connection failed; check host and TLS settings") from exc
except ib_ex.InfobloxException as exc:
    raise SystemExit(f"WAPI returned an error: {exc}") from exc
```

### infoblox-client TLS guidance

The connector supports `ssl_verify`, which may be a Boolean or CA bundle path depending on the runtime configuration. Prefer a trusted CA bundle or operating-system trust store. Disable certificate verification only for short-lived troubleshooting in a controlled environment.

The connector also includes `silent_ssl_warnings`; avoid suppressing TLS warnings unless you have a separate control that confirms certificate trust.

### infoblox-client limitations

- The setup metadata reviewed for `infoblox-client` classifies the project as alpha.
- The README states broad NIOS object support for release `0.6.2`, but object behavior is still governed by the WAPI version and the appliance configuration.
- Regular-expression search is documented as supported only by the low-level API in the README.
- Confirm current maintenance, supported Python versions, and open issues in the repository before committing to a production integration.

## ibx-sdk

`ibx-sdk` provides the `Gift` class for NIOS WAPI connections, request helpers, file/service utilities, logging helpers, and command-line tools. The repository documentation shows `get`, `getone`, `post`, `put`, and `delete` workflows. The project metadata requires Python 3.10 or later and uses `httpx`.

### ibx-sdk installation

```bash
python -m pip install ibx-sdk
```

### ibx-sdk authentication

Instantiate `Gift` with a Grid Manager host, WAPI version, TLS setting, and timeout. Then call `connect` with Basic authentication credentials or a client certificate.

```python
import os

from ibx_sdk.nios.gift import Gift

# ssl_verify can be True, False, or a CA bundle path. Prefer a CA bundle
# or trusted system certificates for production automation.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])
```

### ibx-sdk basic usage

`get` returns an `httpx.Response`. Use `raise_for_status` to treat non-2xx responses as failures, then parse JSON from the response.

```python
import os

from ibx_sdk.nios.gift import Gift

wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# Query the network collection and request only fields used by this script.
response = wapi.get(
    "network",
    params={
        "network": os.environ.get("WAPI_NETWORK_CIDR", "192.0.2.0/24"),
        "network_view": os.environ.get("WAPI_NETWORK_VIEW", "default"),
        "_return_fields": "_ref,network,network_view,comment",
    },
)
response.raise_for_status()
print(response.json())
```

### ibx-sdk common operations

Use `post` to create objects on a collection endpoint. Use `getone` when an update or delete workflow needs exactly one object reference.

```python
import os

from ibx_sdk.nios.gift import Gift

wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

network_cidr = os.environ.get("WAPI_NETWORK_CIDR", "192.0.2.0/24")
network_view = os.environ.get("WAPI_NETWORK_VIEW", "default")

create_response = wapi.post(
    "network",
    json={
        "network": network_cidr,
        "network_view": network_view,
        "comment": "Temporary WAPI example network",
    },
)
create_response.raise_for_status()
network_ref = create_response.json()

try:
    update_response = wapi.put(
        network_ref,
        json={"comment": "Temporary WAPI example network - verified"},
    )
    update_response.raise_for_status()
finally:
    delete_response = wapi.delete(network_ref)
    delete_response.raise_for_status()
```

### ibx-sdk error handling

`Gift` wraps connection and request setup failures in `WapiRequestException`. Because common methods return `httpx.Response`, code that calls `raise_for_status` should also handle `httpx.HTTPStatusError`.

```python
import httpx

from ibx_sdk.nios.exceptions import WapiRequestException

try:
    response = wapi.get("network", params={"network": "192.0.2.0/24"})
    response.raise_for_status()
except WapiRequestException as exc:
    raise SystemExit(f"WAPI request setup failed: {exc}") from exc
except httpx.HTTPStatusError as exc:
    raise SystemExit(f"WAPI returned HTTP {exc.response.status_code}: {exc.response.text}") from exc
except httpx.TimeoutException as exc:
    raise SystemExit("WAPI request timed out") from exc
```

### ibx-sdk TLS guidance

`Gift` accepts `ssl_verify` as a Boolean or CA bundle path and builds an `httpx` TLS context from that value. Prefer certificate verification with a trusted CA bundle. Use `ssl_verify=False` only for short-lived troubleshooting in a controlled environment.

### ibx-sdk limitations

- The reviewed documentation focuses on NIOS WAPI and related utilities; verify coverage for any non-NIOS Infoblox API before using it.
- Common request helpers return `httpx.Response`, so callers are responsible for calling `raise_for_status` or checking `status_code` where needed.
- The project requires Python 3.10 or later according to its project metadata.
- Confirm current maintenance, releases, and open issues in the repository before adopting it for production automation.

## Library comparison

| Area | `infoblox-client` | `ibx-sdk` |
|---|---|---|
| Intended use | NIOS WAPI client with connector and object abstractions. | Professional Services SDK/utility with WAPI helpers and operational tools. |
| API coverage | README states NIOS object support in release `0.6.2`; verify object behavior against WAPI docs and appliance version. | Documentation focuses on NIOS WAPI requests, file operations, service operations, and tools. |
| Abstraction level | Offers both low-level connector methods and higher-level object classes. | Exposes a session-like `Gift` object around `httpx` plus utility mixins and scripts. |
| Authentication | Basic auth or certificate auth through connector options. | Basic auth or certificate auth through `Gift.connect`. |
| Error behavior | Raises custom Infoblox exceptions for WAPI, auth, timeout, create, update, delete, and function failures. | Raises `WapiRequestException` for wrapped request failures; returned `httpx.Response` objects may also raise `httpx` exceptions. |
| TLS behavior | `ssl_verify` and `silent_ssl_warnings` options. | `ssl_verify` Boolean or CA bundle path. |
| Logging/debugging | Uses Python logging and has `log_api_calls_as_info`. | Documents `ibx_logger` helpers and uses Python logging internally. |
| Maintenance evidence | GitHub release `v0.6.2` shown in Dec 2024; setup metadata says alpha. | GitHub release `v0.8.1` shown in Apr 2026; repository contains MkDocs documentation and tools. |
| Best fit | Choose when you want a NIOS WAPI-focused client with object abstractions. | Choose when you want the Professional Services SDK utilities, `httpx` response handling, or included NIOS tools. |

If a requirement cannot be verified in the repository documentation or implementation, treat it as unconfirmed and test it against a non-production Grid before relying on it.
