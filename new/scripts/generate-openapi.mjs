import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { applyApprovedActiveEnums } from "./approved-active-enums.mjs";
import { applyApprovedSnmpVersionEnums } from "./approved-snmp-version-enums.mjs";
import { applyApprovedSipTransportEnums } from "./approved-sip-transport-enums.mjs";
import { applyApprovedTopologyRuleEnums } from "./approved-topology-rule-enums.mjs";
import { applyApprovedRirStatusEnums } from "./approved-rir-status-enums.mjs";
import { applyApprovedRirActionEnums } from "./approved-rir-action-enums.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../..");
const newRoot = path.join(repoRoot, "new");
const srcRoot = path.join(newRoot, "src");
const objects = JSON.parse(fs.readFileSync(path.join(srcRoot, "data/objects.json"), "utf8"));

function findCurrentRoot() {
  if (process.env.LEGACY_WAPI_DOCS_DIR) return path.resolve(process.env.LEGACY_WAPI_DOCS_DIR);
  const currentDir = path.join(repoRoot, "current");
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const candidate = path.join(currentDir, entry.name, "wapidoc");
    if (fs.existsSync(path.join(candidate, "objects"))) return candidate;
  }
  throw new Error("Unable to find legacy WAPI docs.");
}

const legacyRoot = findCurrentRoot();

function decodeEntities(value) {
  return String(value || "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#8216;|&lsquo;/g, "'")
    .replace(/&#8217;|&rsquo;/g, "'")
    .replace(/&#8220;|&ldquo;/g, '"')
    .replace(/&#8221;|&rdquo;/g, '"');
}

function stripTags(html) {
  return decodeEntities(html)
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function body(html) {
  const match = html.match(/<div class="body" role="main">([\s\S]*?)<div class="clearer"><\/div>/);
  return match ? match[1].trim() : html;
}

function sectionById(html, id) {
  const match = new RegExp(`<section id="${id}"[^>]*>`, "i").exec(html);
  if (!match) return "";
  const sectionTag = /<\/?section\b[^>]*>/gi;
  sectionTag.lastIndex = match.index;
  let depth = 0;
  let tag;
  while ((tag = sectionTag.exec(html))) {
    if (tag[0].startsWith("</")) depth -= 1;
    else depth += 1;
    if (depth === 0) return html.slice(match.index, sectionTag.lastIndex);
  }
  return html.slice(match.index);
}

function strongSection(html, label) {
  const marker = new RegExp(`<p><strong>${label}<\\/strong><\\/p>`, "i");
  const match = marker.exec(html);
  if (!match) return "";
  const start = match.index + match[0].length;
  const rest = html.slice(start);
  const next = rest.search(/<p><strong>(?:Type|Create|Search|Notes)<\/strong><\/p>/i);
  return (next >= 0 ? rest.slice(0, next) : rest).trim();
}

function slugFromObjectName(value) {
  return value.replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase();
}

function schemaName(value) {
  const base = slugFromObjectName(value).split("-").filter(Boolean).map((part) => part[0].toUpperCase() + part.slice(1)).join("");
  return base || "WapiObject";
}

function operationId(...parts) {
  return parts.map((part, index) => {
    const words = slugFromObjectName(String(part)).split("-").filter(Boolean);
    const value = words.map((word) => word[0].toUpperCase() + word.slice(1)).join("");
    return index === 0 ? value[0].toLowerCase() + value.slice(1) : value;
  }).join("");
}

function extractDescription(html) {
  const paragraph = html.match(/<h1[\s\S]*?<\/h1>\s*<p>([\s\S]*?)<\/p>/i);
  return paragraph ? stripTags(paragraph[1]) : "WAPI object.";
}

function requiredFields(html) {
  const required = html.match(/The following fields are required to create this object:[\s\S]*?<table[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/i);
  if (!required) return [];
  return [...required[1].matchAll(/<tr[\s\S]*?<td><p>([\s\S]*?)<\/p><\/td>/gi)].map((row) => stripTags(row[1])).filter(Boolean);
}

function operationSupport(html, objectName) {
  const restrictions = stripTags(sectionById(html, "restrictions")).toLowerCase();
  const objectReference = stripTags(sectionById(html, "object-reference")).toLowerCase();
  const noReferences = /does not support references|can not be referenced|cannot be referenced|do not support references/.test(objectReference);
  const requestObject = objectName === "request";
  return {
    collectionGet: !/read \(retrieve\)/.test(restrictions),
    referenceGet: !requestObject && !noReferences && !/read by object reference/.test(restrictions),
    create: !/create \(insert\)/.test(restrictions) && !requestObject,
    requestPost: requestObject,
    update: !/modify \(update\)/.test(restrictions) && !requestObject,
    delete: !/delete/.test(restrictions) && !requestObject,
    functionCalls: !/function calls/.test(restrictions)
  };
}

function enumValues(text) {
  const match = text.match(/Valid values are:\s*([^\.]+)/i);
  if (!match) return undefined;
  const values = [...match[1].matchAll(/["“”']?([A-Z][A-Z0-9_-]+)["“”']?/g)].map((value) => value[1]);
  return values.length ? [...new Set(values)] : undefined;
}

function schemaForType(typeText, description = "") {
  const text = `${typeText} ${description}`.toLowerCase();
  const schema = {};
  if (/bool/.test(text)) schema.type = "boolean";
  else if (/unsigned integer|integer|uint|long/.test(text)) schema.type = "integer";
  else if (/float|double|decimal/.test(text)) schema.type = "number";
  else if (/timestamp|date|time/.test(text)) {
    schema.type = "string";
    schema.format = "date-time";
  } else if (/list|array/.test(text)) {
    schema.type = "array";
    schema.items = { type: "object", additionalProperties: true };
  } else if (/struct|object|extensible attributes/.test(text)) {
    schema.type = "object";
    schema.additionalProperties = true;
  } else {
    schema.type = "string";
  }
  const enums = enumValues(`${typeText} ${description}`);
  if (enums && schema.type === "string") schema.enum = enums;
  // Normal fields declare "String"; function arguments use "( String. ... )".
  // Literal string enums are not timestamps merely because their prose or
  // values contain words such as UPDATE, TIME, or SIMULTANEOUSLY.
  if (schema.enum && /^(?:String\b|\(\s*String\s*\.)/i.test(typeText.trim())) {
    delete schema.format;
  }
  return schema;
}

function parseFieldSection(sectionHtml, required, mode) {
  const heading = sectionHtml.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
  const dt = sectionHtml.match(/<dt class="sig sig-object wapi" id="([^"]+)"/i);
  const name = stripTags(heading ? heading[1] : dt ? dt[1].split(".").pop() : "field").replace(/¶$/, "").trim();
  const withoutHeading = sectionHtml
    .replace(/^\s*<section id="[^"]+">\s*/i, "")
    .replace(/<h3[^>]*>[\s\S]*?<\/h3>/i, "")
    .replace(/<span class="target"[^>]*><\/span>/gi, "")
    .replace(/<dl class="wapi attribute">[\s\S]*?<\/dl>/i, "")
    .replace(/\s*<\/section>\s*$/i, "")
    .trim();
  const type = stripTags(strongSection(withoutHeading, "Type")) || "Not specified.";
  const create = stripTags(strongSection(withoutHeading, "Create"));
  const search = stripTags(strongSection(withoutHeading, "Search"));
  const notes = stripTags(strongSection(withoutHeading, "Notes"));
  const firstMeta = withoutHeading.search(/<p><strong>(?:Type|Create|Search|Notes)<\/strong><\/p>/i);
  const description = stripTags(firstMeta >= 0 ? withoutHeading.slice(0, firstMeta) : withoutHeading) || type;
  const allText = `${description} ${type} ${create} ${search} ${notes}`;
  return {
    name,
    mode,
    required: required.includes(name),
    description,
    type,
    readable: !/(not readable|is not readable|cannot be read)/i.test(allText) && mode === "field",
    writable: !/(cannot be written|not writable|cannot be modified|read-only)/i.test(allText) && mode === "field",
    updateable: !/(cannot be updated|cannot be modified|read-only)/i.test(allText) && mode === "field",
    searchable: Boolean(search) && !/not available for search/i.test(search),
    schema: schemaForType(type, description)
  };
}

function parseFields(html, required) {
  const fields = [];
  for (const [sectionId, mode] of [["fields", "field"], ["search-only-fields", "search-only"], ["delete-arguments", "delete-argument"]]) {
    const fieldsHtml = sectionById(html, sectionId);
    if (!fieldsHtml) continue;
    const matches = [...fieldsHtml.matchAll(/<section id="[^"]+">\s*<h3[^>]*>[\s\S]*?<\/h3>/gi)];
    for (let index = 0; index < matches.length; index += 1) {
      const start = matches[index].index;
      const end = index + 1 < matches.length ? matches[index + 1].index : fieldsHtml.lastIndexOf("</section>");
      const field = parseFieldSection(fieldsHtml.slice(start, end), required, mode);
      if (field.name && !fields.some((existing) => existing.name === field.name)) fields.push(field);
    }
  }
  return fields;
}

function functionFieldNames(section, label) {
  const marker = new RegExp(`<p><strong>${label}<\\/strong><\\/p>`, "i");
  const match = marker.exec(section);
  if (!match) return [];
  const rest = section.slice(match.index + match[0].length);
  const next = rest.search(/<p><strong>(?:Input fields|Output fields)<\/strong><\/p>|<\/section>|<section\b/i);
  const block = next >= 0 ? rest.slice(0, next) : rest;
  return [...block.matchAll(/<p><strong>([^<]+)<\/strong>\s*([\s\S]*?)<\/p>/gi)]
    .map((field) => ({ name: stripTags(field[1]), text: stripTags(field[2]) }))
    .filter((field) => field.name && !/^none$/i.test(field.name));
}

function parseFunctions(html) {
  const functionCalls = sectionById(html, "function-calls");
  if (!functionCalls) return [];
  const matches = [...functionCalls.matchAll(/<section id="([^"]+)"[^>]*>\s*(?:<(?:a|span)[^>]*><\/(?:a|span)>\s*)*<h3[^>]*>([\s\S]*?)<\/h3>/gi)];
  return matches.map((match, index) => {
    const end = index + 1 < matches.length ? matches[index + 1].index : functionCalls.length;
    const section = functionCalls.slice(match.index, end);
    const withoutHeading = section.replace(/^\s*<section id="[^"]+"[^>]*>\s*/i, "").replace(/<h3[^>]*>[\s\S]*?<\/h3>/i, "");
    const inputIndex = withoutHeading.search(/<p><strong>Input fields<\/strong><\/p>/i);
    const descriptionHtml = inputIndex >= 0 ? withoutHeading.slice(0, inputIndex) : withoutHeading;
    const name = stripTags(match[2]).replace(/¶$/, "").trim().replace(/^\([^)]*\)\s*/, "");
    return {
      id: match[1],
      name,
      displayName: stripTags(match[2]).replace(/¶$/, "").trim(),
      description: stripTags(descriptionHtml) || `Call the ${name} function.`,
      input: functionFieldNames(section, "Input fields"),
      output: functionFieldNames(section, "Output fields")
    };
  });
}

function propertyMap(fields, predicate) {
  const properties = {
    _ref: {
      type: "string",
      description: "WAPI object reference returned by the appliance.",
      readOnly: true,
      examples: ["network/ZG5zLm5ldHdvcmskMTAuMC4wLjAvMjQ:192.0.2.0/24/default"]
    }
  };
  for (const field of fields.filter(predicate)) {
    properties[field.name] = {
      ...field.schema,
      description: field.description.slice(0, 1200)
    };
    if (!field.writable && !field.updateable) properties[field.name].readOnly = true;
  }
  return properties;
}

function objectSchemas(object, parsed) {
  const base = schemaName(object.slug);
  const readableFields = parsed.fields.filter((field) => field.mode === "field" && field.readable);
  const writableFields = parsed.fields.filter((field) => field.mode === "field" && field.writable);
  const updateFields = parsed.fields.filter((field) => field.mode === "field" && (field.updateable || field.writable));
  const schemas = {
    [`${base}Response`]: {
      type: "object",
      description: `${object.objectName} response object. ${object.description}`,
      properties: propertyMap(readableFields, () => true),
      additionalProperties: true
    }
  };
  if (parsed.support.create) {
    schemas[`${base}Create`] = {
      type: "object",
      description: `${object.objectName} create request body.`,
      required: parsed.requiredFields.filter((field) => writableFields.some((candidate) => candidate.name === field)),
      properties: Object.fromEntries(writableFields.map((field) => [field.name, { ...field.schema, description: field.description.slice(0, 1200) }])),
      additionalProperties: true
    };
  }
  if (parsed.support.update) {
    schemas[`${base}Update`] = {
      type: "object",
      description: `${object.objectName} update request body. Only supplied fields are updated.`,
      properties: Object.fromEntries(updateFields.map((field) => [field.name, { ...field.schema, description: field.description.slice(0, 1200) }])),
      additionalProperties: true
    };
  }
  return schemas;
}

function functionSchemas(object, func) {
  const base = `${schemaName(object.slug)}${schemaName(func.name)}`;
  const inputProperties = Object.fromEntries(func.input.map((field) => [field.name, { ...schemaForType(field.text, field.text), description: field.text.slice(0, 1000) }]));
  const outputProperties = Object.fromEntries(func.output.map((field) => [field.name, { ...schemaForType(field.text, field.text), description: field.text.slice(0, 1000) }]));
  return {
    [`${base}Input`]: {
      type: "object",
      description: `Input fields for ${object.objectName}.${func.name}. ${func.description}`,
      required: func.input.filter((field) => /mandatory/i.test(field.text)).map((field) => field.name),
      properties: inputProperties,
      additionalProperties: true
    },
    [`${base}Output`]: {
      type: "object",
      description: `Output fields for ${object.objectName}.${func.name}.`,
      properties: outputProperties,
      additionalProperties: true
    }
  };
}

function ref(name) {
  return { $ref: `#/components/schemas/${name}` };
}

function responseRef(name) {
  return { $ref: `#/components/responses/${name}` };
}

function parameterRef(name) {
  return { $ref: `#/components/parameters/${name}` };
}

function jsonContent(schema, examples) {
  return {
    "application/json": {
      schema,
      ...(examples ? { examples } : {})
    }
  };
}

function commonErrorResponses() {
  return {
    400: responseRef("BadRequest"),
    401: responseRef("Unauthorized"),
    403: responseRef("Forbidden"),
    404: responseRef("NotFound"),
    500: responseRef("ServerError")
  };
}

const parsedObjects = objects.map((object) => {
  const html = body(fs.readFileSync(path.join(legacyRoot, object.sourcePath), "utf8"));
  const required = requiredFields(html);
  return {
    ...object,
    legacyDescription: extractDescription(html),
    requiredFields: required,
    fields: parseFields(html, required),
    functions: parseFunctions(html),
    support: operationSupport(html, object.objectName)
  };
});

const components = {
  securitySchemes: {
    basicAuth: {
      type: "http",
      scheme: "basic",
      description: "HTTP Basic authentication with a NIOS account that has WAPI permissions."
    },
    clientCertificate: {
      type: "mutualTLS",
      description: "Certificate-based authentication when configured on the appliance."
    }
  },
  parameters: {
    Accept: { name: "Accept", in: "header", required: false, description: "Preferred response content type. JSON is recommended.", schema: { type: "string", enum: ["application/json", "application/xml", "text/xml"], default: "application/json" } },
    ContentType: { name: "Content-Type", in: "header", required: false, description: "Request body content type for POST and PUT requests.", schema: { type: "string", enum: ["application/json", "application/xml", "text/xml", "application/x-www-form-urlencoded"], default: "application/json" } },
    ReturnType: { name: "_return_type", in: "query", required: false, description: "Returned data format. Overrides the Accept header.", schema: { type: "string", enum: ["json", "json-pretty", "xml", "xml-pretty"], default: "json" } },
    ReturnFields: { name: "_return_fields", in: "query", required: false, description: "Comma-separated list of fields to return.", schema: { type: "string" } },
    ReturnFieldsPlus: { name: "_return_fields+", in: "query", required: false, description: "Comma-separated list of fields to return in addition to the object's basic fields.", schema: { type: "string" } },
    MaxResults: { name: "_max_results", in: "query", required: false, description: "Maximum number of objects to return. Negative values request an error if exceeded; positive values truncate.", schema: { type: "integer", default: -1000 } },
    Paging: { name: "_paging", in: "query", required: false, description: "Enable paged results. `_max_results` must also be set.", schema: { type: "integer", enum: [0, 1] } },
    PageId: { name: "_page_id", in: "query", required: false, description: "Fetch a page returned by a previous paged request.", schema: { type: "string" } },
    Schema: { name: "_schema", in: "query", required: false, description: "Fetch WAPI schema information instead of object data.", schema: { type: "integer", enum: [0, 1] } },
    SchemaVersion: { name: "_schema_version", in: "query", required: false, description: "WAPI schema-description version.", schema: { type: "integer", enum: [1, 2] } },
    GetDoc: { name: "_get_doc", in: "query", required: false, description: "Include documentation strings in schema version 2 responses.", schema: { type: "integer", enum: [0, 1] } },
    SchemaSearchable: { name: "_schema_searchable", in: "query", required: false, description: "Include search-only fields in schema version 2 responses.", schema: { type: "integer", enum: [0, 1] } },
    Inheritance: { name: "_inheritance", in: "query", required: false, description: "Return inheritance metadata for requested fields that support inheritance.", schema: { type: "boolean" } },
    ObjectReference: { name: "object_reference", in: "path", required: true, description: "Opaque WAPI object reference returned by an earlier call. References can contain slash-separated components and reserved characters; percent-encode values as required by the client and browser.", allowReserved: true, schema: { type: "string" }, example: "network/ZG5zLm5ldHdvcmskMTAuMC4wLjAvMjQ:192.0.2.0/24/default" },
    FunctionName: { name: "_function", in: "query", required: true, description: "Object-specific WAPI function name. See `x-wapi-functions` for function-specific input and output schemas.", schema: { type: "string" } }
  },
  responses: {
    ObjectReferenceString: { description: "Object reference string returned by WAPI.", content: jsonContent({ type: "string", description: "WAPI object reference." }, { example: { value: "network/ZG5zLm5ldHdvcmskMTAuMC4wLjAvMjQ:192.0.2.0/24/default" } }) },
    EmptyOrReference: { description: "Successful operation. WAPI commonly returns the object reference string unless return-field options request an object body.", content: jsonContent({ oneOf: [{ type: "string" }, { type: "object", additionalProperties: true }] }) },
    BadRequest: { description: "Invalid request, unsupported argument, malformed body, validation failure, or data conflict.", content: jsonContent(ref("WapiError")) },
    Unauthorized: { description: "Missing or invalid credentials.", content: jsonContent(ref("WapiError")) },
    Forbidden: { description: "Authenticated user lacks permission for the requested operation.", content: jsonContent(ref("WapiError")) },
    NotFound: { description: "Object reference was not found.", content: jsonContent(ref("WapiError")) },
    ServerError: { description: "Appliance-side server error.", content: jsonContent(ref("WapiError")) }
  },
  schemas: {
    WapiError: {
      type: "object",
      description: "Documented WAPI error response. Error response bodies are JSON when HTTP status is 400 or higher.",
      properties: {
        Error: { type: "string", description: "Error type followed by explanatory text." },
        code: { type: "string", description: "Symbolic error code." },
        text: { type: "string", description: "Human-readable error explanation." },
        trace: { type: "string", description: "Debug trace, present only when debug is enabled." }
      },
      additionalProperties: true,
      examples: [{ Error: "AdmConProtoError: Unknown argument/field: netwdork", code: "Client.Ibap.Proto", text: "Unknown argument/field: netwdork" }]
    },
    WapiSchemaRoot: {
      type: "object",
      description: "API-root schema response returned when `_schema=1` is requested.",
      properties: {
        requested_version: { type: "string" },
        supported_objects: { type: "array", items: { type: "string" } },
        supported_versions: { type: "array", items: { type: "string" } },
        schema_version: { type: "integer" },
        supported_schema_versions: { type: "array", items: { type: "integer" } }
      },
      additionalProperties: true
    },
    WapiSearchResult: {
      type: "object",
      description: "Paged WAPI search result wrapper returned when `_return_as_object=1` is used.",
      properties: {
        result: { type: "array", items: { type: "object", additionalProperties: true } },
        next_page_id: { type: "string" }
      },
      required: ["result"],
      additionalProperties: true
    },
    ObjectReference: {
      type: "string",
      description: "Opaque WAPI object reference returned in `_ref` and used as a path suffix for reference operations.",
      examples: ["record:a/ZG5zLmJpbmRfYSQuMTAuMC4wLjE:host.example.com/default"]
    },
    RequestBodyItem: {
      type: "object",
      description: "Request-object item used by POST /request batch/body workflows.",
      properties: {
        method: { type: "string", description: "WAPI method or request-body workflow action.", examples: ["GET", "POST", "PUT", "DELETE", "STATE:ASSIGN", "STATE:DISPLAY"] },
        object: { type: "string", description: "Object type or object reference for the item." },
        data: { type: "object", additionalProperties: true },
        args: { type: "object", additionalProperties: true },
        assign_state: { type: "object", additionalProperties: true },
        enable_substitution: { type: "boolean" },
        discard: { type: "boolean" }
      },
      additionalProperties: true
    }
  }
};

for (const object of parsedObjects) {
  Object.assign(components.schemas, objectSchemas(object, object));
  for (const func of object.functions) Object.assign(components.schemas, functionSchemas(object, func));
}

const tags = [
  { name: "Schema", description: "WAPI schema discovery." },
  { name: "Object References", description: "Operations that use opaque object references returned by WAPI." },
  { name: "Request Body", description: "POST /request request-body workflows." },
  ...parsedObjects.map((object) => ({ name: object.objectName, description: object.objectTitle || object.description }))
];

const paths = {
  "/": {
    get: {
      tags: ["Schema"],
      operationId: "getWapiSchemaRoot",
      summary: "Fetch API-root schema metadata",
      description: "Fetch WAPI schema information from the API root. Other object-data options are ignored during schema fetches.",
      parameters: [parameterRef("Accept"), parameterRef("Schema"), parameterRef("SchemaVersion"), parameterRef("GetDoc"), parameterRef("SchemaSearchable")],
      responses: { 200: { description: "Schema metadata returned.", content: jsonContent(ref("WapiSchemaRoot")) }, ...commonErrorResponses() }
    }
  },
  "/{object_reference}": {
    get: {
      tags: ["Object References"],
      operationId: "getObjectReference",
      summary: "Read an object by object reference",
      description: "Read one object by opaque WAPI object reference. The reference is returned by a previous search, create, update, or read operation. Swagger UI and browsers may require percent-encoding for references that contain slashes or reserved characters.",
      parameters: [parameterRef("ObjectReference"), parameterRef("Accept"), parameterRef("ReturnType"), parameterRef("ReturnFields"), parameterRef("ReturnFieldsPlus"), parameterRef("Inheritance")],
      responses: { 200: { description: "Referenced object returned.", content: jsonContent({ type: "object", additionalProperties: true }) }, ...commonErrorResponses() },
      "x-wapi-supported-objects": parsedObjects.filter((object) => object.support.referenceGet).map((object) => object.objectName)
    },
    put: {
      tags: ["Object References"],
      operationId: "updateObjectReference",
      summary: "Update an object by object reference",
      description: "Update one existing object by object reference. Only supplied fields are updated, except for documented use-flag behavior. The object reference can change as a result of the operation.",
      parameters: [parameterRef("ObjectReference"), parameterRef("Accept"), parameterRef("ContentType"), parameterRef("ReturnType"), parameterRef("ReturnFields"), parameterRef("ReturnFieldsPlus"), parameterRef("Inheritance")],
      requestBody: { required: true, content: jsonContent({ oneOf: parsedObjects.filter((object) => object.support.update).map((object) => ref(`${schemaName(object.slug)}Update`)) }) },
      responses: { 200: responseRef("EmptyOrReference"), ...commonErrorResponses() },
      "x-wapi-supported-objects": parsedObjects.filter((object) => object.support.update).map((object) => object.objectName)
    },
    delete: {
      tags: ["Object References"],
      operationId: "deleteObjectReference",
      summary: "Delete an object by object reference",
      description: "Delete one object by object reference. Some objects document object-specific delete arguments in their object reference pages.",
      parameters: [parameterRef("ObjectReference"), parameterRef("Accept"), parameterRef("ReturnType")],
      responses: { 200: responseRef("ObjectReferenceString"), ...commonErrorResponses() },
      "x-wapi-supported-objects": parsedObjects.filter((object) => object.support.delete).map((object) => object.objectName)
    },
    post: {
      tags: ["Object References"],
      operationId: "callObjectReferenceFunction",
      summary: "Call an object-reference function",
      description: "Call a function on an object reference when the object-specific function documentation supports a reference target. Function arguments can be supplied as query arguments or in the request body, but not both.",
      parameters: [parameterRef("ObjectReference"), parameterRef("FunctionName"), parameterRef("Accept"), parameterRef("ContentType"), parameterRef("ReturnType")],
      requestBody: { required: false, content: jsonContent({ type: "object", additionalProperties: true }) },
      responses: { 200: { description: "Function result returned.", content: jsonContent({ type: "object", additionalProperties: true }) }, ...commonErrorResponses() },
      "x-wapi-functions": parsedObjects.flatMap((object) => object.functions.map((func) => ({ object: object.objectName, function: func.name, description: func.description })))
    }
  }
};

function getParametersForObject(object) {
  return [parameterRef("Accept"), parameterRef("ReturnType"), parameterRef("ReturnFields"), parameterRef("ReturnFieldsPlus"), parameterRef("MaxResults"), parameterRef("Paging"), parameterRef("PageId"), parameterRef("Schema"), parameterRef("SchemaVersion"), parameterRef("GetDoc"), parameterRef("SchemaSearchable"), parameterRef("Inheritance")];
}

for (const object of parsedObjects) {
  const base = schemaName(object.slug);
  const pathKey = `/${object.objectName}`;
  const item = {};
  if (object.support.collectionGet) {
    item.get = {
      tags: [object.objectName],
      operationId: operationId("search", object.slug),
      summary: `Search ${object.objectName}`,
      description: `Search or list ${object.objectName} objects. ${object.description} Object-specific searchable fields are documented on the object page; WAPI also accepts supported field names as query conditions.`,
      parameters: getParametersForObject(object),
      responses: { 200: { description: `${object.objectName} search results returned.`, content: jsonContent({ oneOf: [{ type: "array", items: ref(`${base}Response`) }, ref("WapiSearchResult") ] }) }, ...commonErrorResponses() },
      "x-wapi-searchable-fields": object.fields.filter((field) => field.searchable).map((field) => field.name)
    };
  }

  if (object.support.create || object.support.requestPost || object.functions.length) {
    const oneOf = [];
    if (object.support.create) oneOf.push(ref(`${base}Create`));
    if (object.support.requestPost) oneOf.push({ oneOf: [ref("RequestBodyItem"), { type: "array", items: ref("RequestBodyItem") }] });
    for (const func of object.functions) oneOf.push(ref(`${base}${schemaName(func.name)}Input`));
    const functionOutputSchemas = object.functions.map((func) => ref(`${base}${schemaName(func.name)}Output`));
    const responses = { ...commonErrorResponses() };
    if (object.support.create) responses[201] = responseRef("ObjectReferenceString");
    if (object.functions.length || object.support.requestPost) {
      responses[200] = { description: "Operation result returned.", content: jsonContent(functionOutputSchemas.length ? { oneOf: functionOutputSchemas } : { type: "object", additionalProperties: true }) };
    }
    item.post = {
      tags: [object.objectName === "request" ? "Request Body" : object.objectName],
      operationId: operationId(object.functions.length && !object.support.create ? "call" : "post", object.slug),
      summary: object.support.requestPost ? "Execute request-body workflow" : object.functions.length ? `Create ${object.objectName} or call a function` : `Create ${object.objectName}`,
      description: object.support.requestPost
        ? "Execute one or more WAPI operations through the request object body workflow."
        : `Create ${object.objectName}${object.functions.length ? " or call one of its documented functions with the `_function` query parameter" : ""}. Function arguments can be supplied as query arguments or in the request body, but not both.`,
      parameters: [parameterRef("Accept"), parameterRef("ContentType"), parameterRef("ReturnType"), parameterRef("ReturnFields"), parameterRef("ReturnFieldsPlus"), parameterRef("Inheritance"), ...(object.functions.length ? [{ name: "_function", in: "query", required: false, description: `Function to call on ${object.objectName}. Omit for create operations where create is supported.`, schema: { type: "string", enum: object.functions.map((func) => func.name) } }] : [])],
      requestBody: { required: object.support.create || object.support.requestPost || object.functions.some((func) => func.input.length), content: jsonContent(oneOf.length === 1 ? oneOf[0] : { oneOf }) },
      responses
    };
    if (object.functions.length) {
      item.post["x-wapi-functions"] = object.functions.map((func) => ({
        name: func.name,
        displayName: func.displayName,
        description: func.description,
        inputSchema: `#/components/schemas/${base}${schemaName(func.name)}Input`,
        outputSchema: `#/components/schemas/${base}${schemaName(func.name)}Output`,
        inputFields: func.input.map((field) => field.name),
        outputFields: func.output.map((field) => field.name)
      }));
    }
  }

  if (Object.keys(item).length) paths[pathKey] = item;
}

const openapi = {
  openapi: "3.1.0",
  info: {
    title: "Infoblox NIOS WAPI",
    version: "2.13.7",
    description: "OpenAPI description generated from the modernized Infoblox WAPI documentation set. The specification preserves documented WAPI endpoint semantics and uses vendor metadata where OpenAPI cannot precisely represent query-dispatched function calls.",
  },
  servers: [{
    url: "https://{host}/wapi/{version}",
    description: "NIOS WAPI server",
    variables: {
      host: { default: "example.infoblox.local", description: "Hostname or IP address of the API server." },
      version: { default: "v2.13.7", description: "WAPI version path component." }
    }
  }],
  externalDocs: { description: "Modernized WAPI documentation", url: "./" },
  tags,
  security: [{ basicAuth: [] }, { clientCertificate: [] }],
  paths,
  components,
  "x-wapi-source": {
    legacyDocs: "current/wapidoc/",
    objectCount: parsedObjects.length,
    functionObjectCount: parsedObjects.filter((object) => object.functions.length).length,
    functionCount: parsedObjects.reduce((sum, object) => sum + object.functions.length, 0),
    collectionGetCount: parsedObjects.filter((object) => object.support.collectionGet).length,
    referenceGetCount: parsedObjects.filter((object) => object.support.referenceGet).length,
    createPostCount: parsedObjects.filter((object) => object.support.create || object.support.requestPost).length,
    referencePutCount: parsedObjects.filter((object) => object.support.update).length,
    referenceDeleteCount: parsedObjects.filter((object) => object.support.delete).length
  }
};

applyApprovedActiveEnums(openapi, { legacyRoot, objects, parsedObjects });
applyApprovedSnmpVersionEnums(openapi, { legacyRoot, objects, parsedObjects });
applyApprovedSipTransportEnums(openapi, { legacyRoot, objects, parsedObjects });
applyApprovedTopologyRuleEnums(openapi, { legacyRoot, objects, parsedObjects });
applyApprovedRirStatusEnums(openapi, { legacyRoot, objects, parsedObjects });
applyApprovedRirActionEnums(openapi, { legacyRoot, objects, parsedObjects });
fs.writeFileSync(path.join(srcRoot, "openapi.json"), `${JSON.stringify(openapi, null, 2)}\n`, "utf8");
console.log(`Generated openapi.json for ${parsedObjects.length} objects and ${openapi["x-wapi-source"].functionCount} functions.`);
