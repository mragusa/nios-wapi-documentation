---
layout: "layouts/page.njk"
title: "Object References"
description: "How WAPI object references are returned and reused."
section: "Guide"
---
<h2 id="object-reference">Object Reference</h2>

Most write operations use an object reference returned by an earlier WAPI call. References are installation-specific and must not be hardcoded across environments.

WAPI returns an object reference when an object is created, modified, deleted, or read. The reference identifies the object for later read, update, and delete operations.

Object references use this format, without spaces:

~~~text
wapitype/refdata[:name1[/nameN...]]
~~~

| Component | Description |
|---|---|
| `wapitype` | Object type being referenced, such as `network`. |
| `refdata` | Opaque internal object identifier using letters, digits, dash, and underscore. |
| `nameN` | Optional object-type-dependent name component that describes the object. |

Name components are returned only for objects with a defined name format. They are always optional on input and are never used by the server to identify the object. The object-specific reference page describes any name components.

Name components are separated by `/` and use URL percent encoding when needed. If a name is defined, clients can use it to display basic information, but names are not guaranteed to uniquely identify objects unless the object documentation says so.

The server disregards any supplied name portion, including the leading colon. Non-ASCII values in names are returned with percent notation and should be interpreted as hex-encoded UTF-8.

~~~json
{
  "_ref": "record:a/ZG5zLmJpbmRfYSQuMTAuMC4wLjE:host.example.com/default",
  "name": "host.example.com",
  "ipv4addr": "10.0.0.1"
}
~~~

Use the returned `_ref` value as the path suffix for PUT or DELETE requests.
