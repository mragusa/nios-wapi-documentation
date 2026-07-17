---
layout: "layouts/page.njk"
title: "Data Formats"
description: "JSON, XML, content types, and return formats."
section: "Guide"
---
<h2 id="data-formats">Data Formats</h2>

WAPI request and response bodies default to JSON. PUT and POST request bodies can use JSON, XML, or form-encoded data. Response format is selected with the `Accept` header or the `_return_type` query option; `_return_type` overrides `Accept`.

## Input Formats

| Content Type | Description |
|---|---|
| `application/json` | JSON request body. |
| `application/xml` | XML request body using WAPI XML constructs. |
| `text/xml` | Alternative way to specify XML. |
| `application/x-www-form-urlencoded` | Method arguments encoded in the body. This is equivalent to query arguments after `?`, supports longer sequences, and is supported by HTML forms. If arguments are encoded in the body, CGI query arguments are not allowed. |

## Output Formats

Responses default to JSON. Valid `_return_type` values are `json`, `json-pretty`, `xml`, and `xml-pretty`. Pretty variants use the same data format but are formatted for readability.

Error response bodies are always JSON when the HTTP status is 400 or higher, regardless of `Accept` or `_return_type`.

## XML Format

WAPI XML uses these constructs:

| Element | Description |
|---|---|
| `<list>` | Array. Child nodes are list items; child element names are not significant and can repeat. |
| `<X type="object">` | Object. Child nodes are object members. `X` can be any value outside an object context. |
| `<X type="T">` | Field value. Valid scalar types are `int`, `float`, `boolean`, and `string`. String is the default and is not explicitly specified on output. |
| `<X null="true"/>` | Field with null/None value. |

Field syntax is used for bare list values and single values. The field name is not significant there and is returned as `value` on output. WAPI XML does not use namespaces.

~~~xml
<?xml version="1.0"?>
<list>
  <value type="object">
    <comment null="true"/>
    <_ref>network/ZG5zLm5ldHdvcmskMTAuMC4wLjAvOC8w:20.0.0.0/8/default</_ref>
    <disable type="boolean">false</disable>
    <network>20.0.0.0/8</network>
    <network_view>default</network_view>
  </value>
</list>
~~~

If a field name would be an illegal XML tag name, or if it begins with `tag` followed by a number, WAPI renames it to `tag0`, `tag1`, and so on. It adds a `name` property on output and expects that property on input. This commonly matters for extensible attribute names that contain spaces or other characters not allowed in XML tag names.
