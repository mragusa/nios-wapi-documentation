---
layout: "layouts/page.njk"
title: "NIOS Go client"
description: "Generated Go client guidance for NIOS WAPI automation."
section: "Guide"
---
Go automation can call WAPI directly with the standard library HTTP client or through the generated Infoblox NIOS Go client. This page summarizes the public repository evidence for [infoblox-nios-go-client](https://github.com/infobloxopen/infoblox-nios-go-client) and shows conservative usage patterns.

Use the WAPI reference pages in this documentation set as the source of truth for WAPI object names, fields, method support, and function-call behavior. Use the Go client repository for client-specific installation, compatibility, generated package coverage, releases, and issue tracking.

## Overview

| Area | Verified repository evidence |
|---|---|
| Module | `github.com/infobloxopen/infoblox-nios-go-client` |
| Generation model | Generated with OpenAPI Generator. |
| Current Go requirement | `Go >=1.25.1` in the repository README and `go 1.25.1` in `go.mod`. |
| Authentication | Basic authentication through `option.WithNIOSUsername` and `option.WithNIOSPassword`; certificate paths are also read from environment variables in the internal client. |
| Configuration | Variadic `option.ClientOption` values such as `WithNIOSHostUrl`, `WithNIOSUsername`, `WithNIOSPassword`, `WithHTTPClient`, `WithClientName`, `WithDebug`, and `WithProxyURL`. |
| API shape | Aggregated `client.NewAPIClient` plus package-specific clients such as `dns.NewAPIClient` and `ipam.NewAPIClient`. |

## Version compatibility

The repository README currently lists this compatibility matrix:

| Client version | Go version | NIOS version | WAPI version |
|---|---|---|---|
| `0.2.1`, `0.2.0` | `>= 1.25.1` | 9.1.0 or higher | `v2.14` |
| `0.1.2`, `0.1.1`, `0.1.0`, `0.0.1` | `>= 1.25.1` | 9.0.6 or higher | `v2.13.6` |

This documentation set targets WAPI `v2.13.7`. The current Go client source reviewed for this page includes generated package base paths for WAPI `v2.13.6`, while newer client releases in the README target WAPI `v2.14`. Treat the older Go 1.18 guidance as stale and verify the client version against your appliance before adopting it.

## Installation

~~~bash
go get github.com/infobloxopen/infoblox-nios-go-client
~~~

## Authentication and configuration

Read credentials from environment variables or a secret manager instead of hard-coding them. The public option package is at `github.com/infobloxopen/infoblox-nios-go-client/option`.

~~~go
package main

import (
    "os"

    niosclient "github.com/infobloxopen/infoblox-nios-go-client/client"
    "github.com/infobloxopen/infoblox-nios-go-client/option"
)

func newClient() *niosclient.APIClient {
    return niosclient.NewAPIClient(
        option.WithNIOSHostUrl(os.Getenv("NIOS_HOST_URL")),
        option.WithNIOSUsername(os.Getenv("NIOS_USERNAME")),
        option.WithNIOSPassword(os.Getenv("NIOS_PASSWORD")),
        option.WithClientName("wapi-docs-example"),
    )
}
~~~

## Aggregated client

The aggregated client exposes grouped API clients as fields. Use this when one program needs multiple WAPI object groups.

~~~go
package main

import (
    "context"
    "fmt"
    "os"

    niosclient "github.com/infobloxopen/infoblox-nios-go-client/client"
    "github.com/infobloxopen/infoblox-nios-go-client/option"
)

func main() {
    api := niosclient.NewAPIClient(
        option.WithNIOSHostUrl(os.Getenv("NIOS_HOST_URL")),
        option.WithNIOSUsername(os.Getenv("NIOS_USERNAME")),
        option.WithNIOSPassword(os.Getenv("NIOS_PASSWORD")),
    )

    records, _, err := api.DNSAPI.RecordAAPI.List(context.Background()).MaxResults(25).ReturnFields("_ref,name,ipv4addr,view").Execute()
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\n", records)
}
~~~

## Package-specific client

Use a package-specific client when a program only needs one WAPI area. The example below follows the verified `dns.RecordAAPI` request-builder shape in the generated source.

~~~go
package main

import (
    "context"
    "fmt"
    "os"

    "github.com/infobloxopen/infoblox-nios-go-client/dns"
    "github.com/infobloxopen/infoblox-nios-go-client/option"
)

func main() {
    api := dns.NewAPIClient(
        option.WithNIOSHostUrl(os.Getenv("NIOS_HOST_URL")),
        option.WithNIOSUsername(os.Getenv("NIOS_USERNAME")),
        option.WithNIOSPassword(os.Getenv("NIOS_PASSWORD")),
    )

    record := dns.RecordA{
        Name: dns.PtrString(os.Getenv("WAPI_DNS_NAME")),
        View: dns.PtrString("default"),
        Ipv4addr: &dns.RecordAIpv4addr{
            String: dns.PtrString("192.0.2.10"),
        },
        Ttl:     dns.PtrInt64(300),
        UseTtl:  dns.PtrBool(true),
        Comment: dns.PtrString("Temporary WAPI Go client example"),
    }

    created, _, err := api.RecordAAPI.Create(context.Background()).RecordA(record).ReturnFieldsPlus("name,ipv4addr,ttl,use_ttl,comment").Execute()
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\n", created)
}
~~~

## Error handling

Generated request builders return the decoded response model, the raw `*http.Response`, and an `error` for read/create/update operations. Delete operations return the raw `*http.Response` and an `error`. Treat non-nil errors as failed WAPI requests and log sanitized response details only.

~~~go
package main

import (
    "context"
    "fmt"
    "os"

    niosclient "github.com/infobloxopen/infoblox-nios-go-client/client"
    "github.com/infobloxopen/infoblox-nios-go-client/option"
)

func listRecords() error {
    api := niosclient.NewAPIClient(
        option.WithNIOSHostUrl(os.Getenv("NIOS_HOST_URL")),
        option.WithNIOSUsername(os.Getenv("NIOS_USERNAME")),
        option.WithNIOSPassword(os.Getenv("NIOS_PASSWORD")),
    )

    resp, httpResp, err := api.DNSAPI.RecordAAPI.List(context.Background()).MaxResults(25).Execute()
    if err != nil {
        if httpResp != nil {
            return fmt.Errorf("WAPI returned %s: %w", httpResp.Status, err)
        }
        return err
    }
    fmt.Printf("%+v\n", resp)
    return nil
}

func main() {
    if err := listRecords(); err != nil {
        panic(err)
    }
}
~~~

## TLS and production guidance

The reviewed internal client source initializes its own HTTP client and TLS transport. Prefer a browser, operating system, or Go runtime trust configuration that validates the NIOS appliance certificate. If you need custom transport behavior, inspect the current client source and test it in a non-production Grid before relying on it.

Use `option.WithDebug(true)` only for short-lived troubleshooting. Debug logging can include request and response details; do not enable it in normal automation where credentials or object data could be written to logs.

## Limitations

- This page is based on public repository evidence reviewed during documentation generation, not a live compatibility certification.
- Current docs target WAPI `v2.13.7`; the reviewed Go client source uses generated WAPI `v2.13.6` package base paths and newer listed client versions target WAPI `v2.14`.
- Generated package and model names follow OpenAPI Generator conventions and can differ from raw WAPI object names.
- Confirm the current release, generated package coverage, TLS behavior, and open issues before using the client in production.

Related references: [Methods](/getting-started/methods/), [DNS Record Workflow](/workflows/dns-records/), [record:a](/reference/objects/record-a/), and [OpenAPI Explorer](/openapi/).
