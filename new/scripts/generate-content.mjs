import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../..");
const srcRoot = path.join(repoRoot, "new/src");
const contentRoot = path.join(srcRoot, "content");
const dataRoot = path.join(srcRoot, "data");

function findCurrentRoot() {
  if (process.env.LEGACY_WAPI_DOCS_DIR) return path.resolve(process.env.LEGACY_WAPI_DOCS_DIR);
  const currentDir = path.join(repoRoot, "current");
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const candidate = path.join(currentDir, entry.name, "wapidoc");
    if (fs.existsSync(path.join(candidate, "index.html"))) return candidate;
  }
  throw new Error("Unable to find legacy WAPI docs. Set LEGACY_WAPI_DOCS_DIR to the wapidoc directory.");
}

const currentRoot = findCurrentRoot();

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeFile(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, "utf8");
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#8217;|&rsquo;/g, "'")
    .replace(/&#8220;|&ldquo;/g, '"')
    .replace(/&#8221;|&rdquo;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function cleanHtml(html) {
  return html
    .replace(/<a class="headerlink"[\s\S]*?<\/a>/g, "")
    .replace(/<span class="target"[^>]*><\/span>/g, "")
    .replace(/\sclass="(?:docutils|align-default|simple|reference internal|std std-ref|doc|xref|pre|sig[^\"]*)"/g, "")
    .replace(/\sstyle="[^"]*"/g, "")
    .replace(/href="\.\.\/index\.html(?:#[^"]*)?/g, 'href="/getting-started/overview/')
    .replace(/href="\.\.\/additional\/glossary\.html(?:#[^"]*)?/g, 'href="/reference/glossary/')
    .replace(/href="\.\.\/additional\/restrictions\.html(?:#[^"]*)?/g, 'href="/reference/restrictions/')
    .replace(/href="\.\.\/additional\/extattrsearch\.html(?:#[^"]*)?/g, 'href="/workflows/extensible-attributes/')
    .replace(/href="\.\.\/additional\/structs\.html(?:#[^"]*)?/g, 'href="/reference/structs/')
    .replace(/href="\.\.\/additional\/sample\.html(?:#[^"]*)?/g, 'href="/reference/legacy-curl-samples/')
    .replace(/href="\.\.\/additional\/samplebodyrequests\.html(?:#[^"]*)?/g, 'href="/reference/request-body-samples/')
    .replace(/href="\.\.\/objects\/([^"#]+)\.html(?:#[^"]*)?/g, (_match, name) => `href="/reference/objects/${slugFromFilename(name)}/`)
    .replace(/<a[^>]+href="https?:\/\/curl\.haxx\.se\/?"[^>]*>([\s\S]*?)<\/a>/gi, "$1")
    .replace(/href="([^"]+)\.html(?:#[^"]*)?/g, "href=\"#legacy-link")
    .replace(/<code><span>(.*?)<\/span><\/code>/g, "<code>$1</code>")
    .replace(/<span[^>]*>/g, "")
    .replace(/<\/span>/g, "")
    .replace(/admin:(?:testpw|infoblox)/gi, "${WAPI_USERNAME}:${WAPI_PASSWORD}")
    .replace(/\b(?:testpw|infoblox)\b/g, "<WAPI_PASSWORD>")
    .replace(/"password"\s*:\s*"[^"]+"/gi, '"password": "<WAPI_PASSWORD>"')
    .replace(/\b(?:192\.168\.1\.2|127\.0\.0\.1|1\.2\.3\.4)\b/g, "${WAPI_HOST}")
    .replace(/curl\s+-k1/g, "curl --cacert <ca-bundle.pem>")
    .replace(/Use <strong>-k1<\/strong> in curl[^<]*<\/p>/gi, '<p>Use a trusted CA bundle with curl whenever possible. Use insecure TLS options only for short-lived troubleshooting in controlled environments.</p>')
    .replace(/<div class="highlight-default notranslate"><div class="highlight"><pre>/g, '<pre class="code-block"><code>')
    .replace(/<div class="highlight"><pre>/g, '<pre class="code-block"><code>')
    .replace(/<\/pre><\/div>\s*<\/div>/g, "</code></pre>")
    .replace(/<blockquote>\s*<div>/g, "<blockquote>")
    .replace(/<\/div>\s*<\/blockquote>/g, "</blockquote>")
    .trim();
}

function extractBody(html) {
  const match = html.match(/<div class="body" role="main">([\s\S]*?)<div class="clearer"><\/div>/);
  return match ? match[1].trim() : html;
}

function frontmatter(data) {
  const lines = ["---"];
  Object.entries(data).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    lines.push(`${key}: ${JSON.stringify(value)}`);
  });
  lines.push("---", "");
  return lines.join("\n");
}

function slugFromFilename(filename) {
  return filename.replace(/\.html$/, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase();
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function getTitle(body) {
  const h1 = body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  return h1 ? stripTags(h1[1]).replace(/¶$/, "").trim() : "Untitled";
}

function getDescription(body) {
  const paragraph = body.match(/<h1[\s\S]*?<\/h1>\s*<p>([\s\S]*?)<\/p>/i);
  return paragraph ? stripTags(paragraph[1]) : "WAPI object reference and examples.";
}

function getRequiredFields(body) {
  const required = body.match(/The following fields are required to create this object:[\s\S]*?<table[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/i);
  if (!required) return [];
  const rows = [...required[1].matchAll(/<tr[\s\S]*?<td><p>([\s\S]*?)<\/p><\/td>/gi)];
  return rows.map((row) => stripTags(row[1])).filter(Boolean);
}

function unsupportedOperations(body) {
  const restrictions = body.match(/<section id="restrictions">([\s\S]*?)<\/section>/i);
  if (!restrictions) return [];
  const text = stripTags(restrictions[1]).toLowerCase();
  const ops = [];
  if (text.includes("create")) ops.push("create");
  if (text.includes("delete")) ops.push("delete");
  if (text.includes("modify") || text.includes("update")) ops.push("update");
  return ops;
}

function objectParts(title) {
  const [namePart, ...rest] = title.split(" : ");
  return {
    objectName: namePart.trim(),
    objectTitle: rest.join(" : ").replace(/\.$/, "").trim()
  };
}

function jsonBody(fields) {
  if (!fields.length) return "{}";
  const entries = fields.slice(0, 8).map((field) => `  "${field}": "<${field}>"`);
  return `{
${entries.join(",\n")}
}`;
}

let tabCounter = 0;

function codeTabs(blocks) {
  const labels = { curl: "cURL", python: "Python", bash: "Bash", powershell: "PowerShell" };
  const tabId = `tabs-${++tabCounter}`;
  const tabs = Object.keys(blocks).map((lang, index) => `<button id="${tabId}-${lang}-tab" role="tab" type="button" aria-selected="${index === 0 ? "true" : "false"}" aria-controls="${tabId}-${lang}" data-language="${lang}" tabindex="${index === 0 ? "0" : "-1"}">${labels[lang]}</button>`).join("\n");
  const panels = Object.entries(blocks).map(([lang, code]) => `<div id="${tabId}-${lang}" class="tab-panel" role="tabpanel" aria-labelledby="${tabId}-${lang}-tab" data-language="${lang}">\n\n\`\`\`${lang === "curl" ? "bash" : lang}\n${code.trim()}\n\`\`\`\n\n</div>`).join("\n");
  return `<div class="code-tabs">\n<div class="tab-list" role="tablist" aria-label="Language examples">\n${tabs}\n</div>\n${panels}\n</div>`;
}

function readExamples(objectName) {
  const endpoint = `/wapi/v2.13.7/${objectName}`;
  return codeTabs({
    curl: `: "${'${WAPI_HOST:?Set WAPI_HOST}'}"
: "${'${WAPI_USERNAME:?Set WAPI_USERNAME}'}"
: "${'${WAPI_PASSWORD:?Set WAPI_PASSWORD}'}"

curl --fail-with-body --show-error --silent \\
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \\
  --header "Accept: application/json" \\
  "https://${'${WAPI_HOST}'}${endpoint}?_return_fields%2B=comment&_max_results=25"`,
    python: `import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}${endpoint}"
params = {"_return_fields+": "comment", "_max_results": 25}

response = requests.get(
    url,
    params=params,
    auth=(username, password),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.json())`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

: "${'${WAPI_HOST:?Set WAPI_HOST}'}"
: "${'${WAPI_USERNAME:?Set WAPI_USERNAME}'}"
: "${'${WAPI_PASSWORD:?Set WAPI_PASSWORD}'}"

response=$(curl --fail-with-body --show-error --silent \\
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \\
  --header "Accept: application/json" \\
  "https://${'${WAPI_HOST}'}${endpoint}?_return_fields%2B=comment&_max_results=25")

printf '%s\\n' "$response"`,
    powershell: `$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName${endpoint}?_return_fields%2B=comment&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' }
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}`
  });
}

function createExamples(objectName, requiredFields, canCreate) {
  if (!canCreate) {
    return `This object is documented as not supporting create operations in the current WAPI reference. Use the read/search example to inspect existing objects.`;
  }
  const endpoint = `/wapi/v2.13.7/${objectName}`;
  const body = jsonBody(requiredFields);
  const compactBody = body.replace(/\n/g, " ");
  return codeTabs({
    curl: `curl --fail-with-body --show-error --silent \\
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \\
  --header "Content-Type: application/json" \\
  --header "Accept: application/json" \\
  --request POST \\
  --data '${compactBody}' \\
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    python: `import os
import requests

payload = ${body.replace(/true/g, "True").replace(/false/g, "False")}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}${endpoint}",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    timeout=30,
)
response.raise_for_status()
print(response.json())`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

payload='${compactBody}'

curl --fail-with-body --show-error --silent \\
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \\
  --header "Content-Type: application/json" \\
  --request POST \\
  --data "$payload" \\
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    powershell: `$Body = @'
${body}
'@

$Uri = "https://$env:WAPI_HOST${endpoint}"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body`
  });
}

function writeStaticGuides() {
  const guidePages = [
    ["index.md", "Infoblox WAPI Documentation", "Modernized offline documentation for Infoblox WAPI 2.13.7.", `
This documentation set modernizes the existing WAPI reference into Markdown-backed static HTML with responsive navigation, offline search, language-specific examples, copy controls, and light/dark themes.

## Start Here

- [Overview](/getting-started/overview/)
- [Authentication](/getting-started/authentication/)
- [Transport and TLS](/getting-started/transport-and-tls/)
- [Errors](/getting-started/errors/)
- [Pagination, filtering, and sorting](/getting-started/pagination-filtering-sorting/)
- [Object references](/getting-started/object-references/)
- [Object reference index](/reference/objects/)

## Example Standards

All examples use placeholders and environment variables. Do not put credentials in scripts, source files, terminal history, or generated output.
`],
    ["getting-started/overview.md", "WAPI Overview", "How WAPI requests are structured and versioned.", `
WAPI is a REST-style API exposed over HTTPS. The versioned base path for this documentation set is \`/wapi/v2.13.7\`.

Typical requests combine an HTTP method, an object type or object reference, optional query parameters, and optionally a JSON request body.

## Common Methods

| Method | Purpose |
|---|---|
| GET | Read one object by reference or search an object type. |
| POST | Create an object or execute a function call. |
| PUT | Update an object by reference. |
| DELETE | Delete an object by reference. |

## General Headers

| Header | Recommended Value |
|---|---|
| Accept | \`application/json\` |
| Content-Type | \`application/json\` for requests with a body |
`],
    ["getting-started/authentication.md", "Authentication", "Authentication requirements and safe credential handling.", `
WAPI supports HTTP Basic authentication and certificate-based authentication. Use HTTPS for all requests.

<div class="callout security"><strong>Security note:</strong> Store credentials in a password manager or runtime secret store. Use environment variables only for local examples and avoid committing shell history, logs, or generated output that contains credentials.</div>

${readExamples("grid")}

## Logout

If your client stores the \`ibapauth\` cookie from an authenticated session, invalidate it by sending a POST request to \`/wapi/v2.13.7/logout\`.
`],
    ["getting-started/transport-and-tls.md", "Transport and TLS", "TLS verification and troubleshooting guidance.", `
WAPI uses HTTPS. Clients should verify the appliance certificate by default.

<div class="callout security"><strong>Default:</strong> Do not disable certificate verification in production examples or automation.</div>

## Certificate Trust

Configure your operating system, Python environment, or automation platform to trust the certificate authority that issued the NIOS appliance certificate.

## Troubleshooting Self-Signed Certificates

Use insecure TLS flags only for short-lived troubleshooting in controlled environments. Remove them from scripts once trust is configured.
`],
    ["getting-started/errors.md", "Errors and Status Codes", "Representative WAPI success and failure responses.", `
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
`],
    ["getting-started/pagination-filtering-sorting.md", "Pagination, Filtering, and Sorting", "How to control large WAPI result sets.", `
Use search parameters and return-field controls to limit response size.

| Option | Purpose |
|---|---|
| \`_return_fields\` | Return only specific fields. |
| \`_return_fields+\` | Return additional fields beyond the default set. |
| \`_max_results\` | Limit returned objects. Negative values request an error if exceeded. |
| \`_paging=1\` | Enable paged results. |
| \`_return_as_object=1\` | Return an object containing \`result\` and optional \`next_page_id\`. |
| \`_page_id\` | Fetch the next page using the previous \`next_page_id\`. |

${readExamples("record:a")}
`],
    ["getting-started/object-references.md", "Object References", "How WAPI object references are returned and reused.", `
Most write operations use an object reference returned by an earlier WAPI call. References are installation-specific and must not be hardcoded across environments.

~~~json
{
  "_ref": "record:a/ZG5zLmJpbmRfYSQuMTAuMC4wLjE:host.example.com/default",
  "name": "host.example.com",
  "ipv4addr": "10.0.0.1"
}
~~~

Use the returned \`_ref\` value as the path suffix for PUT or DELETE requests.
`],
    ["workflows/networks.md", "Network Workflow", "Create, search, update, and delete network objects safely.", `
Network workflows usually start by searching for an existing network, then creating or modifying only if needed. Use temporary test networks for validation.

${readExamples("network")}
`],
    ["workflows/dns-records.md", "DNS Record Workflow", "Common DNS record operations with object references.", `
DNS record objects such as \`record:a\`, \`record:aaaa\`, \`record:cname\`, and \`record:host\` are managed as WAPI objects. Search first, then reuse the returned \`_ref\` for updates or deletion.

${readExamples("record:a")}
`],
    ["workflows/extensible-attributes.md", "Extensible Attributes", "Search and update extensible attributes.", `
Extensible attributes are name/value metadata attached to objects through the \`extattrs\` field. Search extensible attributes by prefixing the attribute name with \`*\`.

~~~text
GET /wapi/v2.13.7/network?*Building:=Data%20Center
~~~

Use JSON field suffixes such as \`extattrs+\` and \`extattrs-\` to add/update or remove values when supported.
`],
    ["workflows/request-body-batch.md", "Batch Requests", "Use the request object for multi-step workflows.", `
The \`request\` object can execute a sequence of WAPI operations and pass state between steps. Use it when a workflow needs to search for a reference and then update that object in one request.

${readExamples("request")}
`]
  ];

  guidePages.forEach(([relative, title, description, body]) => {
    writeFile(path.join(contentRoot, relative), `${frontmatter({ layout: "layouts/page.njk", title, description, section: relative === "index.md" ? "Home" : "Guide" })}${body.trim()}\n`);
  });
}

function generateAdditionalPages() {
  const map = {
    "glossary.html": ["reference/glossary.md", "Glossary"],
    "restrictions.html": ["reference/restrictions.md", "Object Restrictions"],
    "structs.html": ["reference/structs.md", "Structures"],
    "sample.html": ["reference/legacy-curl-samples.md", "Legacy cURL Samples"],
    "samplebodyrequests.html": ["reference/request-body-samples.md", "Request Body Samples"],
    "extattrsearch.html": ["reference/extensible-attribute-reference.md", "Extensible Attribute Reference"]
  };
  for (const [file, [target, title]] of Object.entries(map)) {
    const html = fs.readFileSync(path.join(currentRoot, "additional", file), "utf8");
    const body = cleanHtml(extractBody(html));
    writeFile(path.join(contentRoot, target), `${frontmatter({ layout: "layouts/page.njk", title, description: `Migrated reference material from ${file}.`, section: "Reference" })}<div class="callout warning"><strong>Legacy source:</strong> This section preserves migrated reference material from the original generated documentation. New workflow pages use placeholder credentials and modern example standards.</div>\n\n${body}\n`);
  }
}

function generateObjectPages() {
  const objectsDir = path.join(currentRoot, "objects");
  const files = fs.readdirSync(objectsDir).filter((file) => file.endsWith(".html")).sort();
  const objects = [];

  for (const file of files) {
    const html = fs.readFileSync(path.join(objectsDir, file), "utf8");
    const body = extractBody(html);
    const title = getTitle(body);
    const description = getDescription(body);
    const { objectName, objectTitle } = objectParts(title);
    const slug = slugFromFilename(file);
    const requiredFields = getRequiredFields(body);
    const unsupported = unsupportedOperations(body);
    const canCreate = !unsupported.includes("create");
    const canUpdate = !unsupported.includes("update");
    const canDelete = !unsupported.includes("delete");
    const migrated = cleanHtml(body.replace(/<h1[\s\S]*?<\/h1>/i, ""));

    objects.push({ title, objectName, objectTitle, slug, description, sourcePath: `objects/${file}`, canCreate, canUpdate, canDelete, requiredFields });

    const content = `${frontmatter({
      layout: "layouts/object.njk",
      title,
      objectName,
      objectTitle,
      description,
      sourcePath: `objects/${file}`,
      permalink: `/reference/objects/${slug}/index.html`
    })}
## Purpose

${description}

## Endpoint

| Method | Path | Notes |
|---|---|---|
| GET | \`/wapi/v2.13.7/${objectName}\` | Search or list objects of this type. |
| GET | \`/wapi/v2.13.7/{object-reference}\` | Read one object returned by a previous search. |
| POST | \`/wapi/v2.13.7/${objectName}\` | ${canCreate ? "Create an object when required fields are supplied." : "Not supported for this object."} |
| PUT | \`/wapi/v2.13.7/{object-reference}\` | ${canUpdate ? "Update fields on an existing object reference." : "Not supported for this object."} |
| DELETE | \`/wapi/v2.13.7/{object-reference}\` | ${canDelete ? "Delete an existing object reference." : "Not supported for this object."} |

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

${requiredFields.length ? requiredFields.map((field) => `- \`${field}\``).join("\n") : "This object has no required create fields documented in the source reference, or creation is not supported."}

## Read Or Search Example

${readExamples(objectName)}

## Create Example

${createExamples(objectName, requiredFields, canCreate)}

## Success Response

Successful GET searches return a JSON list. Successful POST, PUT, and DELETE operations commonly return an object reference string unless return-field options request an object.

\`\`\`json
[
  {
    "_ref": "${objectName}/<object-reference>",
    "comment": "Example object returned by WAPI"
  }
]
\`\`\`

## Error Guidance

| Status | Common Cause | Action |
|---|---|---|
| 400 | Invalid field, invalid search modifier, malformed JSON, or unsupported operation. | Check field names, required fields, and object restrictions. |
| 401 | Missing or incorrect credentials. | Verify authentication variables and account status. |
| 403 | User lacks permission for this object or operation. | Review WAPI user permissions. |
| 404 | Object reference was not found. | Search again and use the returned \`_ref\`. |
| 500 | Appliance-side failure. | Retry if safe and collect the returned error body for troubleshooting. |

## Pagination, Filtering, And Return Fields

Use \`_return_fields\` to restrict fields, \`_return_fields+\` to add fields, \`_max_results\` to limit results, and \`_paging=1&_return_as_object=1\` for large result sets.

## Object Reference Handling

Object references are installation-specific. Search first, store the returned \`_ref\`, and use that value for read, update, or delete operations.

## Migrated Reference

${migrated}
`;

    writeFile(path.join(contentRoot, "reference/objects", `${slug}.md`), content);
  }

  const indexItems = objects.map((object) => `- [\`${object.objectName}\`](/reference/objects/${object.slug}/) - ${object.objectTitle || object.description}`).join("\n");
  writeFile(path.join(contentRoot, "reference/objects/index.md"), `${frontmatter({ layout: "layouts/page.njk", title: "WAPI Object Index", description: "All migrated and enriched WAPI object reference pages.", section: "Reference" })}<ul class="object-index">\n${objects.map((object) => `<li><a href="/reference/objects/${object.slug}/"><code>${object.objectName}</code></a></li>`).join("\n")}\n</ul>\n\n## Detailed List\n\n${indexItems}\n`);
  writeFile(path.join(dataRoot, "objects.json"), `${JSON.stringify(objects, null, 2)}\n`);
  return objects;
}

function writeData(objects) {
  writeFile(path.join(dataRoot, "status-codes.json"), `${JSON.stringify([
    { status: 200, meaning: "Success" },
    { status: 201, meaning: "Created" },
    { status: 400, meaning: "Bad Request" },
    { status: 401, meaning: "Unauthorized" },
    { status: 403, meaning: "Forbidden" },
    { status: 404, meaning: "Not Found" },
    { status: 500, meaning: "Server Error" }
  ], null, 2)}\n`);
  writeFile(path.join(dataRoot, "nav.json"), `${JSON.stringify({
    objectCount: objects.length
  }, null, 2)}\n`);
}

ensureDir(contentRoot);
ensureDir(dataRoot);
writeStaticGuides();
generateAdditionalPages();
const objects = generateObjectPages();
writeData(objects);
console.log(`Generated ${objects.length} object pages and supporting guides.`);
