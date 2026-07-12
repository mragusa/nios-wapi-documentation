---
layout: "layouts/page.njk"
title: "Errors and Status Codes"
description: "Representative WAPI success and failure responses."
section: "Guide"
---
<h2 id="error-handling">Error Handling</h2>

WAPI returns HTTP status codes for success and failure. All errors return a status code of 400 or higher. Error response bodies are JSON even if a different return format was requested.

| Status | Meaning | Typical Cause |
|---|---|---|
| 200 | Success | GET, PUT, DELETE succeeded. |
| 201 | Created | POST created an object. |
| 400 | Bad Request | Invalid field, malformed body, unsupported option, or data conflict. |
| 401 | Unauthorized | Missing or invalid credentials. |
| 403 | Forbidden | Authenticated user lacks permission. |
| 404 | Not Found | Object reference does not exist. |
| 500 | Server Error | Appliance-side failure. |

4xx codes refer to errors caused by the request or request data. 5xx codes refer to server or internal errors that are not normally caused by valid client requests.

The returned message conforms to JSON. The first line of the body contains the text `Error`, an error type, and an error message. A client that only displays a short error description can show the first returned line.

| Field | Meaning |
|---|---|
| `Error` | Error type followed by an explanation after `:`. |
| `code` | Symbolic error code. |
| `text` | Explanation of the error. |
| `trace` | Debug trace from the server, present only when debug is enabled. |

~~~json
{
  "Error": "AdmConProtoError: Unknown argument/field: netwdork",
  "code": "Client.Ibap.Proto",
  "text": "Unknown argument/field: netwdork",
  "trace": "..."
}
~~~
