---
layout: "layouts/page.njk"
title: "NIOS Go client"
description: "Generated Go client guidance for NIOS WAPI automation."
section: "Guide"
---
Go automation examples in this documentation use [infoblox-go-client/v2](https://github.com/infobloxopen/infoblox-go-client), the maintained Go client module for NIOS WAPI automation. The examples below show the generic connector pattern used across generated object pages.

Use the WAPI reference pages in this documentation set as the source of truth for WAPI object names, fields, method support, and function-call behavior. Use the Go client repository for client-specific installation, compatibility, release, and issue tracking.

## Overview

| Area | Verified repository evidence |
|---|---|
| Module | `github.com/infobloxopen/infoblox-go-client/v2` |
| Reviewed release | `v2.12.0` |
| Current Go requirement | `Go >=1.25.8` from the reviewed module `go.mod`. |
| Authentication | Basic authentication through `ibclient.AuthConfig`. |
| Configuration | `ibclient.HostConfig`, `ibclient.AuthConfig`, `ibclient.NewTransportConfig`, `ibclient.WapiRequestBuilder`, and `ibclient.WapiHttpRequestor`. |
| API shape | Typed `ObjectManager` helpers for common NIOS objects plus generic `Connector` CRUD methods for `IBObject` implementations. |

## Version compatibility

This documentation set targets WAPI `v2.13.7`. The reviewed `infoblox-go-client/v2` module release is `v2.12.0`; verify the selected client release against your appliance and WAPI version before production use.

## Installation

~~~bash
go get github.com/infobloxopen/infoblox-go-client/v2@v2.12.0
~~~

## Authentication and configuration

Read credentials from environment variables or a secret manager instead of hard-coding them. Generated examples use `WAPI_HOST`, `WAPI_USERNAME`, `WAPI_PASSWORD`, optional `WAPI_VERSION`, optional `WAPI_PORT`, optional `WAPI_SCHEME`, and optional `WAPI_SSL_VERIFY`.

~~~go
package main

import (
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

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
~~~

## Generic object example

The generic connector methods accept values that implement `ibclient.IBObject`. Generated examples use a small local implementation so object names and payloads stay aligned with the WAPI reference pages.

~~~go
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

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" { return value }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{Scheme: envDefault("WAPI_SCHEME", "https"), Host: os.Getenv("WAPI_HOST"), Version: envDefault("WAPI_VERSION", "2.13.7"), Port: envDefault("WAPI_PORT", "443")}
    authConfig := ibclient.AuthConfig{Username: os.Getenv("WAPI_USERNAME"), Password: os.Getenv("WAPI_PASSWORD")}
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil { panic(err) }
    defer conn.Logout()

    object := &wapiObject{objectType: "record:a", returnFields: []string{"_ref", "name", "ipv4addr", "view"}}
    query := ibclient.NewQueryParams(false, map[string]string{"_max_results": "25"})

    var result []map[string]interface{}
    if err := conn.GetObject(object, "", query, &result); err != nil { panic(err) }
    fmt.Printf("%+v\n", result)
}
~~~

## Limitations

- This page is based on repository evidence and compile checks, not a live compatibility certification.
- The generic connector covers object CRUD paths; function calls that require `?_function=...`, multipart uploads, and some workflow-specific operations remain documented in other executable languages unless a verified v2-client helper exists.
- Confirm the current release, WAPI compatibility, TLS behavior, and open issues before using the client in production.

Related references: [Methods](/getting-started/methods/), [DNS Record Workflow](/workflows/dns-records/), [record:a](/reference/objects/record-a/), and [OpenAPI Explorer](/openapi/).
