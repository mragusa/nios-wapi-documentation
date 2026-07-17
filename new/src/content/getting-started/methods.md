---
layout: "layouts/page.njk"
title: "Methods"
description: "GET, POST, PUT, DELETE, and function-call behavior."
section: "Guide"
---
<a id="methods"></a>

WAPI uses HTTP methods to read, search, create, update, delete, and execute object-specific functions. General options can be used with all requests unless a method section states otherwise.

## GET

GET reads one object by reference or searches objects by type.

~~~text
GET WAPI/objref[?option...]
GET WAPI/objtype[?{option|condition}...]
~~~

The object-reference form returns one object. The object-type form returns a list, even when zero or one object matches. Without search conditions, WAPI searches all objects of the requested type.

By default, searches are limited to 1000 objects. If `_max_results` is omitted, the effective value is `-1000`, which returns an error if the result set would exceed the limit. A negative `_max_results` returns an error if the limit would be exceeded. A positive `_max_results` truncates results when necessary.

### GET Options

| Option | Description |
|---|---|
| `_max_results` | Maximum number of objects to return. Negative values request an error if exceeded; positive values truncate. |
| `_return_fields` | Comma-separated list of fields to return. Repeating the option is equivalent to one comma-separated list. |
| `_return_fields+` | Return listed fields in addition to the object's basic fields. |
| `_return_as_object` | If set to 1, return a results object instead of a raw list. |
| `_paging` | If set to 1, enables paging. `_max_results` must also be set. |
| `_page_id` | Fetch a specific page returned by a previous paged request. |
| `_proxy_search` | On vConnector grid members, `GM` redirects to Grid Master and `LOCAL` processes locally. Default is `LOCAL`. |
| `_schema` | Fetch WAPI schema information instead of object data. Other object-data options are ignored. |
| `_schema_version` | Schema format version. Defaults to 1 when omitted. |
| `_get_doc` | Include documentation in schema version 2 responses. |
| `_schema_searchable` | Include search-only fields in schema version 2 responses. |
| `_inheritance` | When true, return inheritance metadata for requested fields that support it. |

### Search Conditions

Search conditions use this form:

~~~text
{field|*attribute[ ]}[modifiers]=value
~~~

Fields are documented object fields. Extensible attributes are prefixed with `*` and can optionally be followed by one space. Multiple conditions are combined with AND. For list fields or multi-value extensible attributes, a condition is true if any value matches. Without modifiers, matching is exact.

| Modifier | Behavior |
|---|---|
| `!` | Negates the condition. |
| `:` | Case-insensitive string match. |
| `~` | Unanchored regular expression search. |
| `<` | Less than or equal. |
| `>` | Greater than or equal. |

Only one of greater-than, less-than, and regular-expression search can be specified at the same time. Object field documentation lists supported modifiers; unsupported combinations return an error. Integer and date extensible attributes support `!`, `<`, and `>`. Other extensible attribute types behave like strings and support `!`, `~`, and `:`.

<a id="subreturnfields"></a>

### Nested Return Fields

Some fields contain subobjects and support nested return fields. Request subobject fields by joining the parent and child field names with a period, such as `ipv4addrs.bootserver`. Nested fields can also be used with `_return_fields+`.

If an empty subobject field is passed and the subobject is reference-only, WAPI returns the standard fields of that subobject. If a field can contain multiple object types, only fields common to all possible object types should be requested; otherwise a result containing an incompatible subobject can return an error.

### Results Object And Paging

When `_return_as_object=1` is set, WAPI returns an object with these fields:

| Field | Present | Description |
|---|---|---|
| `result` | Always | Actual search result list. |
| `next_page_id` | Optional | ID for the next page when more paged results exist. |

To start paging, set `_paging=1`, `_return_as_object=1`, and `_max_results` to the desired page size. Use the returned `next_page_id` as `_page_id` on the original object path to fetch the next page. The last page omits `next_page_id`. Paging requests are independent, so results can change between requests if objects are added or removed.

### Schema Fetching

When `_schema` is specified, WAPI returns schema information rather than object data. At the API root, schema responses include the requested version, supported objects, and supported versions. With `_schema_version=2`, responses also include schema version fields and can include documentation with `_get_doc=1`.

For an object type, schema responses include object restrictions, cloud restrictions, fields, type, and version. Schema version 2 also identifies whether a primitive is an object, structure, or function call, and includes additional function and structure metadata.

Other object-data options, such as `_max_results` and `_return_fields`, are ignored during a schema fetch. WAPI schema output is WAPI metadata; it is not a JSON Schema or XML Schema document.

API-root schema responses include these fields:

| Field | Description |
|---|---|
| `requested_version` | Actual requested WAPI schema version. |
| `supported_objects` | Object types supported by the requested version. |
| `supported_versions` | WAPI versions supported by the server. |
| `schema_version` | Schema-description version when `_schema_version=2` is requested. |
| `supported_schema_versions` | Supported schema-description versions. |

Object schema responses include these fields:

| Field | Description |
|---|---|
| `cloud_additional_restrictions` | Additional unsupported operations for Cloud Network Automation. |
| `fields` | Field metadata for the object. |
| `restrictions` | Unsupported or restricted operations for the object, such as create, delete, read, update, function call, permissions, global search, scheduling, or CSV. |
| `type` | Requested object type. |
| `version` | Actual requested WAPI object schema version. |
| `wapi_primitive` | In schema version 2, identifies whether the primitive is an object, structure, or function call. |

Each field metadata object can include `is_array`, `name`, `searchable_by`, `standard_field`, `supports`, `type`, and `wapi_primitive`. In schema version 2, field metadata can also include `supports_inline_funccall` and `doc` when `_get_doc=1` is used. Documentation strings returned by `doc` can contain reStructuredText directives. Schema version 2 also changes `enum_values` to a list rather than a dictionary and carries the complete structure and function-call metadata.

~~~text
GET /wapi/v2.13.7/?_schema=1&_schema_version=2
GET /wapi/v2.13.7/grid?_schema=1&_schema_version=2&_get_doc=1
~~~

### Inheritance Fetching

When `_inheritance=True` is specified, WAPI returns inheritance metadata for requested fields that support it. Basic inheritance returns fields such as `inherited`, `multisource`, `source`, and `value`. Multiple inheritance returns grouped values and their sources. Inheritance support starts with WAPI 2.10.2.

Inheritance data appears only for fields that were requested and that support inheritance. If data belongs directly to the queried object, `source` can be an empty string. For multiple inheritance, WAPI can return a `values` list, where each item identifies the inherited `source` and the inherited `value`. If the inherited object is a list of structs, WAPI groups list items by source; the same item can appear more than once if it is inherited from multiple sources.

~~~text
GET /wapi/v2.10.3/network?_inheritance=True&_return_fields=ipam_threshold_settings
GET /wapi/v2.10.3/network?_inheritance=True&_return_fields=pxe_lease_time
GET /wapi/v2.10.3/network?_inheritance=True&_return_fields=options
~~~

### GET Status

| Status | Description |
|---|---|
| 200 | Referenced object or search result returned. Empty searches return an empty list with 200. |
| 400 | Negative `_max_results` limit would be exceeded or the request is invalid. |
| 404 | Referenced object was not found in object-reference form. |

## POST

POST creates a new object. It can also be used for other operations through the `request` object.

~~~text
POST WAPI/objtype[?{option|field=value}...]
~~~

Required fields for the object must be supplied. Data can be sent as URL/form arguments or as the request body, but not both. Options can be provided only as query arguments and cannot be included in the body.

POST supports `_return_fields`, `_return_fields+`, and `_inheritance`. By default, a successful create returns the object reference string with status 201. With return-field options, WAPI can return the newly inserted object instead. Passing an empty `_return_fields` returns an object containing only `_ref`; passing an empty `_return_fields+` returns standard fields.

## Function Calls

Functions are associated with particular objects. Use POST with the method-specific `_function` option to call a function. Function arguments can be supplied as CGI query key/value pairs or in the request body, but not both.

~~~text
POST WAPI/objref?_function=function_name&argument=value
POST WAPI/objref?_function=function_name
~~~

For example, a network object can call `next_available_ip` with `num=3` in the query string or with a JSON body containing `{"num": 3}`.

## PUT

PUT updates an existing object by object reference.

~~~text
PUT WAPI/objref[?{option|field=value}...]
~~~

Only supplied fields are updated, except for use-flag behavior. Update data can be supplied as URL/form arguments or as the request body, but not both. Options can be provided only as query arguments and cannot be included in the body.

PUT supports `_return_fields`, `_return_fields+`, and `_inheritance`. By default, a successful update returns the object reference string with status 200. The object reference can change as a result of the operation. With return-field options, WAPI can return the updated object instead; empty return-field option values behave like POST.

## DELETE

DELETE removes an existing object by object reference.

~~~text
DELETE WAPI/objref[?option...]
~~~

There are no general DELETE arguments and no DELETE-specific options. Some objects document object-specific delete arguments in their object reference pages. A successful DELETE returns status 200 and the object reference of the deleted object as a string.
