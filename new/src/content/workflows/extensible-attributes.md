---
layout: "layouts/page.njk"
title: "Extensible Attributes"
description: "Search and update extensible attributes."
section: "Guide"
---
Extensible attributes are name/value metadata attached to objects through the `extattrs` field. Search extensible attributes by prefixing the attribute name with `*`.

~~~text
GET /wapi/v2.13.7/network?*Building:=Data%20Center
~~~

Use JSON field suffixes such as `extattrs+` and `extattrs-` to add/update or remove values when supported.
