import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const newRoot = path.resolve(__dirname, "..");
const specPath = path.join(newRoot, "src/openapi.json");
const distSpecPath = path.join(newRoot, "dist/openapi.json");
const distOpenApiPage = path.join(newRoot, "dist/openapi/index.html");
const proxyTool = path.join(newRoot, "tools/serve-docs.mjs");
const swaggerInit = path.join(newRoot, "src/assets/js/swagger-init.js");
const swaggerAssets = [
  "dist/assets/swagger-ui/swagger-ui.css",
  "dist/assets/swagger-ui/swagger-ui-bundle.js",
  "dist/assets/swagger-ui/swagger-ui-standalone-preset.js",
  "dist/assets/js/swagger-init.js",
  "dist/assets/css/swagger.css"
].map((file) => path.join(newRoot, file));
const failures = [];

function loadJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    failures.push(`${path.relative(newRoot, file)} is not valid JSON: ${error.message}`);
    return null;
  }
}

function loadJsonFromText(text, label) {
  try {
    return JSON.parse(text);
  } catch (error) {
    failures.push(`${label} is not valid JSON: ${error.message}`);
    return null;
  }
}

function visit(value, callback, trail = []) {
  callback(value, trail);
  if (Array.isArray(value)) value.forEach((item, index) => visit(item, callback, [...trail, index]));
  else if (value && typeof value === "object") Object.entries(value).forEach(([key, item]) => visit(item, callback, [...trail, key]));
}

function pointerExists(root, pointer) {
  if (!pointer.startsWith("#/")) return false;
  let current = root;
  for (const rawPart of pointer.slice(2).split("/")) {
    const part = rawPart.replace(/~1/g, "/").replace(/~0/g, "~");
    if (!current || typeof current !== "object" || !(part in current)) return false;
    current = current[part];
  }
  return true;
}

const spec = loadJson(specPath);
if (spec) {
  if (spec.openapi !== "3.1.0") failures.push(`expected OpenAPI 3.1.0, found ${spec.openapi || "missing"}`);
  for (const key of ["info", "servers", "tags", "paths", "components", "security", "externalDocs"]) {
    if (!(key in spec)) failures.push(`missing top-level ${key}`);
  }

  const operationIds = [];
  for (const [pathName, pathItem] of Object.entries(spec.paths || {})) {
    for (const method of ["get", "post", "put", "delete", "patch", "options", "head"]) {
      if (!pathItem[method]) continue;
      const operation = pathItem[method];
      if (!operation.operationId) failures.push(`${method.toUpperCase()} ${pathName} missing operationId`);
      else operationIds.push(operation.operationId);
      if (!operation.responses || !Object.keys(operation.responses).length) failures.push(`${method.toUpperCase()} ${pathName} missing responses`);
      if (!operation.description) failures.push(`${method.toUpperCase()} ${pathName} missing description`);
    }
  }
  const duplicateOperationIds = operationIds.filter((id, index) => operationIds.indexOf(id) !== index);
  if (duplicateOperationIds.length) failures.push(`duplicate operationIds: ${[...new Set(duplicateOperationIds)].join(", ")}`);

  visit(spec, (value, trail) => {
    if (value && typeof value === "object" && typeof value.$ref === "string" && !pointerExists(spec, value.$ref)) {
      failures.push(`unresolved $ref ${value.$ref} at ${trail.join(".")}`);
    }
    if (typeof value === "string") {
      if (/10\.113\.21\.71|admin:(?:testpw|infoblox)|testpw/i.test(value)) failures.push(`sensitive or lab value in OpenAPI string at ${trail.join(".")}`);
      if (/https?:\/\/(?:cdn|unpkg|jsdelivr)\./i.test(value)) failures.push(`external CDN URL in OpenAPI string at ${trail.join(".")}`);
    }
  });

  const source = spec["x-wapi-source"] || {};
  const expected = {
    objectCount: 282,
    functionObjectCount: 54,
    functionCount: 183,
    collectionGetCount: 274,
    referenceGetCount: 255,
    createPostCount: 166,
    referencePutCount: 208,
    referenceDeleteCount: 177
  };
  for (const [key, value] of Object.entries(expected)) {
    if (source[key] !== value) failures.push(`expected x-wapi-source.${key}=${value}, found ${source[key]}`);
  }
}

if (fs.existsSync(distSpecPath)) {
  const src = fs.readFileSync(specPath, "utf8");
  const dist = fs.readFileSync(distSpecPath, "utf8");
  if (src !== dist) failures.push("dist/openapi.json differs from src/openapi.json; run npm run build");
}

if (fs.existsSync(path.join(newRoot, "dist"))) {
  if (!fs.existsSync(distOpenApiPage)) failures.push("dist/openapi/index.html is missing");
  for (const file of swaggerAssets) {
    if (!fs.existsSync(file)) failures.push(`${path.relative(newRoot, file)} is missing`);
  }
  if (fs.existsSync(distOpenApiPage)) {
    const page = fs.readFileSync(distOpenApiPage, "utf8");
    const inlineMatch = page.match(/<script id="openapi-inline-spec" type="application\/json">([\s\S]*?)<\/script>/);
    if (!inlineMatch) failures.push("dist/openapi/index.html is missing the inline OpenAPI payload");
    else {
      const inlineSpec = loadJsonFromText(inlineMatch[1], "inline OpenAPI payload");
      if (inlineSpec && spec && (inlineSpec.openapi !== spec.openapi || inlineSpec["x-wapi-source"]?.functionCount !== spec["x-wapi-source"]?.functionCount)) {
        failures.push("inline OpenAPI payload does not match the generated specification");
      }
    }
  }
}

if (!fs.existsSync(proxyTool)) failures.push("tools/serve-docs.mjs is missing");
else {
  const source = fs.readFileSync(proxyTool, "utf8");
  for (const required of ["WAPI_PROXY_ALLOWED_HOSTS", "WAPI_PROXY_ALLOW_INSECURE_TLS", "redactHeaders", "validateTarget", "__wapi_proxy/status"]) {
    if (!source.includes(required)) failures.push(`tools/serve-docs.mjs missing ${required}`);
  }
}

if (fs.existsSync(swaggerInit)) {
  const source = fs.readFileSync(swaggerInit, "utf8");
  for (const required of ["requestInterceptor", "responseInterceptor", "explorer-allow-insecure-tls", "__wapi_proxy", "Access-Control-Allow-Origin", "window.location.protocol !== \"file:\"", "return { url: specUrl }", "return { spec: JSON.parse(payload.textContent) }"]) {
    if (!source.includes(required)) failures.push(`src/assets/js/swagger-init.js missing ${required}`);
  }
}

if (failures.length) {
  console.error("OpenAPI checks failed:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log("OpenAPI checks passed.");
