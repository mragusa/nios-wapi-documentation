---
layout: "layouts/page.njk"
title: "WAPI Overview"
description: "How WAPI requests are structured and versioned."
section: "Guide"
---
WAPI is a REST-style API exposed over HTTPS. The versioned base path for this documentation set is `/wapi/v2.13.7`.

Typical requests combine an HTTP method, an object type or object reference, optional query parameters, and optionally a JSON request body.

## Introduction

WAPI uses HTTP methods for operations and supports input and output in JSON and XML. Requests identify the WAPI version in the URL, identify a target resource, and then provide general options, method-specific options, search conditions, or request data.

## Introduction Topics

| Legacy topic | Current location |
|---|---|
| Backward Compatibility | [Backward Compatibility](#backward-compatibility) |
| General Syntax and Options | [General Syntax and Options](#general-syntax-and-options) |
| Naming and Values | [Naming and Values](#naming-and-values) |
| Object Reference | [Object Reference](#object-reference) |
| Function Calls | [Function Calls](/getting-started/methods/#function-calls) |
| Use Flags | [Use Flags](#use-flags) |
| Data Formats | [Data Formats](/getting-started/data-formats/#data-formats) |
| XML Format | [XML Format](/getting-started/data-formats/#xml-format) |
| Error Handling | [Error Handling](/getting-started/errors/#error-handling) |

## Notation

| Term | Meaning |
|---|---|
| `objref` | Object reference returned by an earlier call. Use it when a method requires one specific object. |
| `WAPI` | Generic placeholder for the versioned API path, such as `/wapi/v2.13.7`. |
| `objtype` | Object type name, such as `network` or `record:a`. |
| `field` | Field name, such as `comment`. |
| `value` | Field or argument value, quoted for the context where it is used. |
| `[thing]` | Optional value. |
| <code>a &#124; b</code> | Either value can be used. |
| `thing...` | Value can be repeated. Repeated URL arguments are separated with `&`. |
| `{ }` | Groups information in syntax descriptions. |

## Backward Compatibility

WAPI versioning is independent of NIOS versioning. A current WAPI version is backward compatible with releases that have the same major WAPI version or with designated earlier major versions. The server emulates older behavior when required by a supported requested WAPI version.

Clients should rely on HTTP error status codes rather than error text, ignore additional fields returned by later versions, and avoid depending on errors for newly supported syntax or values. Use the WAPI version that matches the behavior expected by the client, and do not mix requests for different WAPI versions in the same session or connection.

## General Syntax And Options

All WAPI requests consist of a URL, optional query arguments, and optional body data.

The URL starts with the WAPI version path, such as `/wapi/v2.13.7`, followed by an object type or object reference. Query arguments after `?` can supply general options, method-specific options, search conditions, or atomic data values. General options start with an underscore.

| Option | Description |
|---|---|
| `_return_type` | Returned data format. Defaults to `json`. Valid values are `json`, `json-pretty`, `xml`, and `xml-pretty`. This option overrides the `Accept` header. |
| `_method` | Overrides the actual HTTP method. Valid values are `GET`, `PUT`, `DELETE`, and `POST`. POST with `_method=GET` can be used when a search needs body data. |

Argument key/value pairs must be separated with `&`. Values in URL or `application/x-www-form-urlencoded` contexts must use percent encoding for reserved characters, including `=`, `&`, `+`, `%`, and spaces.

Only atomic values such as booleans, integers, and strings can be sent as URL arguments. Use a request body when lists or structures are required. PUT and POST can have input bodies; all methods can return output bodies.

### Scheduling And Approval Options

Scheduling and approval options apply only to PUT, POST, and DELETE requests.

| Option | Description |
|---|---|
| `_schedinfo.scheduled_time` | Schedule the operation for a later time, specified in epoch seconds. Returns a scheduled task reference. Mutually exclusive with `_schedinfo.schedule_now`. |
| `_schedinfo.schedule_now` | Schedule the operation for immediate execution. Mutually exclusive with `_schedinfo.scheduled_time`. |
| `_schedinfo.predecessor_task` | Optional reference to a scheduled task that must execute first. |
| `_schedinfo.warnlevel` | Optional warning level. Valid values are `WARN` and `NONE`; default is `NONE`. |
| `_approvalinfo.comment` | Comment for the approval operation. May be required depending on approval workflow settings. |
| `_approvalinfo.query_mode` | If true and the request would require approval, return an error instead of submitting the request. Default is false. |
| `_approvalinfo.ticket_number` | Ticket number for the approval operation. May be required depending on approval workflow settings. |

## Naming And Values

WAPI reserves leading underscore names for arguments, fields, and items such as `_return_type` and `_ref`. Object field names start with a lowercase letter and then use letters, digits, and underscores.

Quote values according to the context: percent encoding for URL/query/form data, JSON quoting for JSON bodies, and XML escaping for XML bodies. Values set in object fields can differ from the effective values used by NIOS when inheritance or use flags apply.

## Use Flags

Some fields have a corresponding boolean `use_*` flag. For example, `ttl` is associated with `use_ttl`. The field value takes effect only when its use flag is true; otherwise the effective value is inherited from a higher-level setting.

Use flags can be returned with `_return_fields` and written by PUT or POST. If a request writes a field that has a use flag, WAPI automatically sets the use flag to true unless the same request also sets that use flag to false.

## Object Reference

<a id="glossary-references"></a>

Object references are returned in the `_ref` field and are used as the path suffix for reference-specific GET, PUT, and DELETE requests.

## Common Methods

| Method | Purpose |
|---|---|
| GET | Read one object by reference or search an object type. |
| POST | Create an object or execute a function call. |
| PUT | Update an object by reference. |
| DELETE | Delete an object by reference. |

## General Headers

| Header | Recommended Value |
|---|---|
| Accept | `application/json` |
| Content-Type | `application/json` for requests with a body |

<a id="subreturnfields"></a>

Nested return fields use dotted field paths with `_return_fields` or `_return_fields+` when a field documents support for sub-return fields.
