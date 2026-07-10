---
layout: "layouts/page.njk"
title: "Object References"
description: "How WAPI object references are returned and reused."
section: "Guide"
---
Most write operations use an object reference returned by an earlier WAPI call. References are installation-specific and must not be hardcoded across environments.

~~~json
{
  "_ref": "record:a/ZG5zLmJpbmRfYSQuMTAuMC4wLjE:host.example.com/default",
  "name": "host.example.com",
  "ipv4addr": "10.0.0.1"
}
~~~

Use the returned `_ref` value as the path suffix for PUT or DELETE requests.
