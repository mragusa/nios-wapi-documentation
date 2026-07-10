---
layout: "layouts/page.njk"
title: "Errors and Status Codes"
description: "Representative WAPI success and failure responses."
section: "Guide"
---
WAPI returns HTTP status codes for success and failure. Error response bodies are JSON even if a different return format was requested.

| Status | Meaning | Typical Cause |
|---|---|---|
| 200 | Success | GET, PUT, DELETE succeeded. |
| 201 | Created | POST created an object. |
| 400 | Bad Request | Invalid field, malformed body, unsupported option, or data conflict. |
| 401 | Unauthorized | Missing or invalid credentials. |
| 403 | Forbidden | Authenticated user lacks permission. |
| 404 | Not Found | Object reference does not exist. |
| 500 | Server Error | Appliance-side failure. |

~~~json
{
  "Error": "AdmConProtoError: Unknown argument/field: netwdork",
  "code": "Client.Ibap.Proto",
  "text": "Unknown argument/field: netwdork",
  "trace": "..."
}
~~~
