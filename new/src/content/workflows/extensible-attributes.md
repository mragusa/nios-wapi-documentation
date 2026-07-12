---
layout: "layouts/page.njk"
title: "Extensible Attributes"
description: "Search and update extensible attributes."
section: "Guide"
---
<a id="extensible-attributes"></a>

Extensible attributes are name/value metadata attached to objects through the `extattrs` field. Object types that support extensible attributes can return them by including `extattrs` in `_return_fields`.

Extensible attribute values can be lists when the attribute definition allows multiple values. Search extensible attributes by prefixing the attribute name with `*`; supported search suffixes depend on the attribute value type.

~~~text
GET /wapi/v2.13.7/network?*Building:=Data%20Center
~~~

Use JSON field suffixes such as `extattrs+` and `extattrs-` to add/update or remove values when supported. The appliance returns an error when the specified extensible attribute definition does not exist. Extensible attribute add/remove suffixes are supported only when using JSON.

See [Extensible Attribute Reference](/reference/extensible-attribute-reference/) for value formats, inheritance behavior, and update examples.
