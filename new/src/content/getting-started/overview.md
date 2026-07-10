---
layout: "layouts/page.njk"
title: "WAPI Overview"
description: "How WAPI requests are structured and versioned."
section: "Guide"
---
WAPI is a REST-style API exposed over HTTPS. The versioned base path for this documentation set is `/wapi/v2.13.7`.

Typical requests combine an HTTP method, an object type or object reference, optional query parameters, and optionally a JSON request body.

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
