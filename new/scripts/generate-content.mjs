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
    .replace(/<span class="target" id="([^"]+)"[^>]*><\/span>/g, '<a id="$1"></a>')
    .replace(/<span id="([^"]+)"[^>]*><\/span>/g, '<a id="$1"></a>')
    .replace(/<section id="examples">/g, '<section id="legacy-examples">')
    .replace(/\sclass="(?:docutils|align-default|simple|reference internal|std std-ref|doc|xref|pre|sig[^\"]*)"/g, "")
    .replace(/\sstyle="[^"]*"/g, "")
    .replace(/href="\.\.\/index\.html#([^"]*)/g, (_match, hash) => `href="/getting-started/overview/#${hash}`)
    .replace(/href="\.\.\/index\.html/g, 'href="/getting-started/overview/')
    .replace(/href="\.\.\/additional\/glossary\.html#([^"]*)/g, (_match, hash) => `href="/reference/glossary/#${hash}`)
    .replace(/href="\.\.\/additional\/glossary\.html/g, 'href="/reference/glossary/')
    .replace(/href="\.\.\/additional\/restrictions\.html#([^"]*)/g, (_match, hash) => `href="/reference/restrictions/#${hash}`)
    .replace(/href="\.\.\/additional\/restrictions\.html/g, 'href="/reference/restrictions/')
    .replace(/href="\.\.\/additional\/extattrsearch\.html#([^"]*)/g, (_match, hash) => `href="/reference/extensible-attribute-reference/#${hash}`)
    .replace(/href="\.\.\/additional\/extattrsearch\.html/g, 'href="/reference/extensible-attribute-reference/')
    .replace(/href="\.\.\/additional\/structs\.html#([^"]*)/g, (_match, hash) => `href="/reference/structs/#${hash}`)
    .replace(/href="\.\.\/additional\/structs\.html/g, 'href="/reference/structs/')
    .replace(/href="\.\.\/additional\/sample\.html#([^"]*)/g, (_match, hash) => `href="/reference/legacy-curl-samples/#${hash}`)
    .replace(/href="\.\.\/additional\/sample\.html/g, 'href="/reference/legacy-curl-samples/')
    .replace(/href="\.\.\/additional\/samplebodyrequests\.html#([^"]*)/g, (_match, hash) => `href="/reference/request-body-samples/#${hash}`)
    .replace(/href="\.\.\/additional\/samplebodyrequests\.html/g, 'href="/reference/request-body-samples/')
    .replace(/href="glossary\.html#([^"]*)/g, (_match, hash) => `href="/reference/glossary/#${hash}`)
    .replace(/href="glossary\.html/g, 'href="/reference/glossary/')
    .replace(/href="restrictions\.html#([^"]*)/g, (_match, hash) => `href="/reference/restrictions/#${hash}`)
    .replace(/href="restrictions\.html/g, 'href="/reference/restrictions/')
    .replace(/href="extattrsearch\.html#([^"]*)/g, (_match, hash) => `href="/reference/extensible-attribute-reference/#${hash}`)
    .replace(/href="extattrsearch\.html/g, 'href="/reference/extensible-attribute-reference/')
    .replace(/href="structs\.html#([^"]*)/g, (_match, hash) => `href="/reference/structs/#${hash}`)
    .replace(/href="structs\.html/g, 'href="/reference/structs/')
    .replace(/href="sample\.html#([^"]*)/g, (_match, hash) => `href="/reference/legacy-curl-samples/#${hash}`)
    .replace(/href="sample\.html/g, 'href="/reference/legacy-curl-samples/')
    .replace(/href="samplebodyrequests\.html#([^"]*)/g, (_match, hash) => `href="/reference/request-body-samples/#${hash}`)
    .replace(/href="samplebodyrequests\.html/g, 'href="/reference/request-body-samples/')
    .replace(/href="\.\.\/objects\/([^"#]+)\.html#([^"]*)/g, (_match, name, hash) => `href="/reference/objects/${slugFromFilename(name)}/#${hash}`)
    .replace(/href="\.\.\/objects\/([^"#]+)\.html(?:#[^"]*)?/g, (_match, name) => `href="/reference/objects/${slugFromFilename(name)}/`)
    .replace(/href="([^"\/]+)\.html#([^"]*)/g, (_match, name, hash) => `href="/reference/objects/${slugFromFilename(name)}/#${hash}`)
    .replace(/<a[^>]+href="https?:\/\/curl\.haxx\.se\/?"[^>]*>([\s\S]*?)<\/a>/gi, "$1")
    .replace(/href="([^"]+)\.html(?:#[^"]*)?/g, "href=\"#legacy-link")
    .replace(/<code><span>(.*?)<\/span><\/code>/g, "<code>$1</code>")
    .replace(/<span[^>]*>/g, "")
    .replace(/<\/span>/g, "")
    .replace(/admin:(?:testpw|infoblox)/gi, "${WAPI_USERNAME}:${WAPI_PASSWORD}")
    .replace(/password\s+(?:of|is)\s+[‘'\"]infoblox[’'\"]/gi, "password of '<WAPI_PASSWORD>'")
    .replace(/\btestpw\b/g, "<WAPI_PASSWORD>")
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

function sectionById(html, id) {
  const start = html.search(new RegExp(`<section id="${id}">`, "i"));
  if (start < 0) return "";
  const sectionTag = /<\/?section\b[^>]*>/gi;
  sectionTag.lastIndex = start;
  let depth = 0;
  let match;
  while ((match = sectionTag.exec(html))) {
    if (match[0].startsWith("</")) depth -= 1;
    else depth += 1;
    if (depth === 0) return html.slice(start, sectionTag.lastIndex);
  }
  return html.slice(start);
}

function removeSectionsById(html, ids) {
  let output = html;
  for (const id of ids) {
    const section = sectionById(output, id);
    if (section) output = output.replace(section, "");
  }
  return output.trim();
}

function stripOuterSection(html) {
  return html.replace(/^<section id="[^"]+">\s*/i, "").replace(/\s*<\/section>\s*$/i, "").trim();
}

function stripFirstHeading(html) {
  return html.replace(/^\s*<h[23][^>]*>[\s\S]*?<\/h[23]>\s*/i, "").trim();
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

function fieldAnchor(fieldName) {
  return `field-${slugify(fieldName.replace(/\./g, "-")) || "unnamed"}`;
}

function fieldJsonValue(field) {
  const name = field.name.toLowerCase();
  const type = field.type.toLowerCase();
  if (type.includes("bool") || name.startsWith("use_")) return "true";
  if (type.includes("integer") || type.includes("uint") || type.includes("long")) return "10";
  if (type.includes("list") || type.includes("array")) return `["<${field.name}>"]`;
  if (type.includes("struct")) return `{"value":"<${field.name}>"}`;
  if (name.includes("ipv6")) return '"2001:db8::10"';
  if (name.includes("ipv4") || name.includes("address") || name.endsWith("addr")) return '"192.0.2.10"';
  if (name === "network" || name.endsWith("network")) return '"192.0.2.0/24"';
  if (name.includes("date") || name.includes("time")) return '"2026-01-01T00:00:00Z"';
  return `"<${field.name}>"`;
}

function parseFieldSection(sectionHtml, requiredFields, mode) {
  const section = sectionHtml.match(/^\s*<section id="([^"]+)">/i);
  const heading = sectionHtml.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
  const dt = sectionHtml.match(/<dt class="sig sig-object wapi" id="([^"]+)"/i);
  const targetSpan = sectionHtml.match(/<span class="target" id="([^"]+)"/i);
  const fieldName = stripTags(heading ? heading[1] : dt ? dt[1].split(".").pop() : "field").replace(/¶$/, "").trim();
  const withoutHeading = sectionHtml
    .replace(/^\s*<section id="[^"]+">\s*/i, "")
    .replace(/<h3[^>]*>[\s\S]*?<\/h3>/i, "")
    .replace(/<span class="target"[^>]*><\/span>/gi, "")
    .replace(/<dl class="wapi attribute">[\s\S]*?<\/dl>/i, "")
    .replace(/\s*<\/section>\s*$/i, "")
    .trim();
  const typeHtml = strongSection(withoutHeading, "Type");
  const createHtml = strongSection(withoutHeading, "Create");
  const searchHtml = strongSection(withoutHeading, "Search");
  const notesHtml = strongSection(withoutHeading, "Notes");
  const firstMeta = withoutHeading.search(/<p><strong>(?:Type|Create|Search|Notes)<\/strong><\/p>/i);
  const descriptionHtml = (firstMeta >= 0 ? withoutHeading.slice(0, firstMeta) : withoutHeading).trim();
  const text = stripTags(withoutHeading).toLowerCase();
  const searchText = stripTags(searchHtml).toLowerCase();
  const createText = stripTags(createHtml);
  const defaultMatch = createText.match(/default value is\s+([^\.]+)/i);
  return {
    name: fieldName,
    anchor: fieldAnchor(fieldName),
    legacySection: section ? section[1] : "",
    legacyAnchor: dt ? dt[1] : "",
    legacyTarget: targetSpan ? targetSpan[1] : dt ? dt[1].replace(/[.:]/g, "-") : "",
    required: requiredFields.includes(fieldName),
    mode,
    type: stripTags(typeHtml) || "Not specified in the legacy reference.",
    descriptionHtml: cleanHtml(descriptionHtml),
    createHtml: cleanHtml(createHtml),
    searchHtml: cleanHtml(searchHtml),
    notesHtml: cleanHtml(notesHtml),
    readable: !/(not readable|is not readable|cannot be read)/i.test(text) && mode === "field",
    writable: !/(cannot be written|not writable|cannot be modified|read-only)/i.test(text) && mode === "field",
    updateable: !/(cannot be updated|cannot be modified|read-only)/i.test(text) && mode === "field",
    searchable: Boolean(searchHtml) && !/not available for search/i.test(searchText),
    defaultValue: defaultMatch ? defaultMatch[1].replace(/<[^>]+>/g, "").trim() : ""
  };
}

function parseFields(body, requiredFields) {
  const fieldSets = [
    ["fields", "field"],
    ["search-only-fields", "search-only"],
    ["delete-arguments", "delete-argument"]
  ];
  const fields = [];
  for (const [sectionId, mode] of fieldSets) {
    const fieldsHtml = sectionById(body, sectionId);
    if (!fieldsHtml) continue;
    const matches = [...fieldsHtml.matchAll(/<section id="[^"]+">\s*<h3[^>]*>[\s\S]*?<\/h3>/gi)];
    for (let index = 0; index < matches.length; index += 1) {
      const start = matches[index].index;
      const end = index + 1 < matches.length ? matches[index + 1].index : fieldsHtml.lastIndexOf("</section>");
      const section = fieldsHtml.slice(start, end);
      const field = parseFieldSection(section, requiredFields, mode);
      if (field.name && !fields.some((existing) => existing.name === field.name)) fields.push(field);
    }
  }
  return fields;
}

function baseFields(body) {
  const fieldsHtml = sectionById(body, "fields") || sectionById(body, "search-only-fields");
  const match = fieldsHtml.match(/basic version of the object contains the field\(s\):\s*<strong>([\s\S]*?)<\/strong>/i);
  return match ? stripTags(match[1]).split(/,\s*/).filter(Boolean) : [];
}

function operationSupport(body, objectName) {
  const restrictions = stripTags(sectionById(body, "restrictions")).toLowerCase();
  const objectReference = stripTags(sectionById(body, "object-reference")).toLowerCase();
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

function readExamples(objectName, returnFields = []) {
  const endpoint = `/wapi/v2.13.7/${objectName}`;
  const fields = returnFields.length ? returnFields.slice(0, 4).join(",") : "_ref";
  const encodedFields = encodeURIComponent(fields);
  return codeTabs({
    curl: `: "${'${WAPI_HOST:?Set WAPI_HOST}'}"
: "${'${WAPI_USERNAME:?Set WAPI_USERNAME}'}"
: "${'${WAPI_PASSWORD:?Set WAPI_PASSWORD}'}"

curl --fail-with-body --show-error --silent \\
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \\
  --header "Accept: application/json" \\
  "https://${'${WAPI_HOST}'}${endpoint}?_return_fields=${encodedFields}&_max_results=25"`,
    python: `import os
import requests

host = os.environ["WAPI_HOST"]
username = os.environ["WAPI_USERNAME"]
password = os.environ["WAPI_PASSWORD"]

url = f"https://{host}${endpoint}"
params = {"_return_fields": "${fields}", "_max_results": 25}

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
  "https://${'${WAPI_HOST}'}${endpoint}?_return_fields=${encodedFields}&_max_results=25")

printf '%s\\n' "$response"`,
    powershell: `$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

$Uri = "https://$HostName${endpoint}?_return_fields=${encodedFields}&_max_results=25"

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

function updateExamples(objectName, fields) {
  const writable = fields.filter((field) => field.writable || field.updateable).slice(0, 2);
  if (!writable.length) return "No writable update fields are documented for this object.";
  const body = `{
${writable.map((field) => `  "${field.name}": ${fieldJsonValue(field)}`).join(",\n")}
}`;
  const compactBody = body.replace(/\n/g, " ");
  const endpoint = "/wapi/v2.13.7/<object-reference>";
  return codeTabs({
    curl: `curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request PUT \
  --data '${compactBody}' \
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    python: `import os
import requests

payload = ${body.replace(/true/g, "True").replace(/false/g, "False")}

response = requests.put(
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

curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Content-Type: application/json" \
  --request PUT \
  --data "$payload" \
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    powershell: `$Body = @'
${body}
'@

$Uri = "https://$env:WAPI_HOST${endpoint}"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body`
  });
}

function functionParamJsonValue(name, text) {
  const normalized = `${name} ${text}`.toLowerCase();
  if (normalized.includes("bool")) return "true";
  if (normalized.includes("integer") || normalized.includes("uint") || normalized.includes("long")) return "10";
  if (normalized.includes("array")) return `["<${name}>"]`;
  if (normalized.includes("struct")) return `{"value":"<${name}>"}`;
  return `"<${name}>"`;
}

function parseFirstFunction(body) {
  const functionHtml = sectionById(body, "function-calls");
  if (!functionHtml) return null;
  const matches = [...functionHtml.matchAll(/<section id="([^"]+)">\s*(?:<(?:a|span)[^>]*><\/(?:a|span)>\s*)*<h3[^>]*>([\s\S]*?)<\/h3>/gi)];
  if (!matches.length) return null;
  const match = matches[0];
  const start = match.index;
  const end = matches.length > 1 ? matches[1].index : functionHtml.lastIndexOf("</section>");
  const section = functionHtml.slice(start, end > start ? end : undefined);
  const inputStart = section.search(/<p><strong>Input fields<\/strong><\/p>/i);
  const outputStart = section.search(/<p><strong>Output fields<\/strong><\/p>/i);
  const inputHtml = inputStart >= 0 ? section.slice(inputStart, outputStart > inputStart ? outputStart : undefined) : "";
  const params = [...inputHtml.matchAll(/<p><strong>([^<]+)<\/strong>\s*([\s\S]*?)<\/p>/gi)]
    .map((param) => ({ name: stripTags(param[1]), text: stripTags(param[2]) }))
    .filter((param) => param.name && !/^none$/i.test(param.name) && !/input fields/i.test(param.name));
  return {
    name: stripTags(match[2]).replace(/¶$/, "").trim(),
    params: params.slice(0, 4)
  };
}

function functionCallExamples(objectName, func) {
  const endpoint = `/wapi/v2.13.7/${objectName}?_function=${encodeURIComponent(func.name)}`;
  const body = func.params.length ? `{
${func.params.map((param) => `  "${param.name}": ${functionParamJsonValue(param.name, param.text)}`).join(",\n")}
}` : "{}";
  const compactBody = body.replace(/\n/g, " ");
  return codeTabs({
    curl: `curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '${compactBody}' \
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    python: `import os
import requests

payload = ${body.replace(/true/g, "True").replace(/false/g, "False")}

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}${endpoint}",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.json())`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

payload='${compactBody}'

curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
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

function requestObjectExamples() {
  const endpoint = "/wapi/v2.13.7/request";
  const body = `[
  {
    "method": "GET",
    "object": "grid",
    "args": {
      "_return_fields": "name"
    }
  }
]`;
  const compactBody = body.replace(/\n/g, " ");
  return codeTabs({
    curl: `curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '${compactBody}' \
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    python: `import os
import requests

payload = [
    {
        "method": "GET",
        "object": "grid",
        "args": {"_return_fields": "name"},
    }
]

response = requests.post(
    f"https://{os.environ['WAPI_HOST']}${endpoint}",
    json=payload,
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.json())`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

payload='${compactBody}'

curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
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

function deletedObjectsExamples() {
  const endpoint = "/wapi/v2.13.7/db_objects";
  const fields = "object_type,object,last_sequence_id";
  const params = `exclude_deleted=false&_return_fields=${encodeURIComponent(fields)}&_max_results=25`;
  return codeTabs({
    curl: `curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Accept: application/json" \
  "https://${'${WAPI_HOST}'}${endpoint}?${params}"`,
    python: `import os
import requests

response = requests.get(
    f"https://{os.environ['WAPI_HOST']}${endpoint}",
    params={"exclude_deleted": "false", "_return_fields": "${fields}", "_max_results": 25},
    auth=(os.environ["WAPI_USERNAME"], os.environ["WAPI_PASSWORD"]),
    headers={"Accept": "application/json"},
    timeout=30,
)
response.raise_for_status()
print(response.json())`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Accept: application/json" \
  "https://${'${WAPI_HOST}'}${endpoint}?${params}"`,
    powershell: `$Uri = "https://$env:WAPI_HOST${endpoint}?${params}"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' }`
  });
}

function endpointSection(objectName, support) {
  const rows = [];
  if (support.collectionGet) rows.push(`| GET | \`https://<host>/wapi/v2.13.7/${objectName}\` | Collection query. Returns matching objects; request body is not used. |`);
  if (support.referenceGet) rows.push("| GET | `https://<host>/wapi/v2.13.7/<object-reference>` | Specific object read. Requires an object reference returned by a prior search or create response. |");
  if (support.create) rows.push(`| POST | \`https://<host>/wapi/v2.13.7/${objectName}\` | Create operation against the object collection. Request body contains writable fields. |`);
  if (support.requestPost) rows.push(`| POST | \`https://<host>/wapi/v2.13.7/${objectName}\` | Submit a request-object body. This object does not create a persistent object reference. |`);
  if (support.update) rows.push("| PUT | `https://<host>/wapi/v2.13.7/<object-reference>` | Update operation against an existing object reference. Request body contains writable fields. |");
  if (support.delete) rows.push("| DELETE | `https://<host>/wapi/v2.13.7/<object-reference>` | Delete operation against an existing object reference. Request body is not used. |");
  return `## Endpoints

| Method | URL | Behavior |
|---|---|---|
${rows.join("\n") || "| None documented | Not applicable | The legacy reference does not document standard REST operations for this object. |"}

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are intentionally omitted instead of shown with placeholder URLs.`;
}

function fieldExample(field, objectName, support) {
  const value = fieldJsonValue(field);
  const snippets = [];
  if (field.mode === "delete-argument" && support.delete) {
    snippets.push(`Delete argument example:\n\n\`\`\`text\nDELETE https://<host>/wapi/v2.13.7/<object-reference>?${encodeURIComponent(field.name)}=${encodeURIComponent("<" + field.name + ">")}\n\`\`\``);
  }
  if (field.searchable && support.collectionGet) {
    snippets.push(`Search by this field:\n\n\`\`\`text\nGET https://<host>/wapi/v2.13.7/${objectName}?${encodeURIComponent(field.name)}=${encodeURIComponent("<" + field.name + ">")}\n\`\`\``);
  }
  if ((field.writable || field.required) && (support.create || support.update)) {
    snippets.push(`Request body example:\n\n\`\`\`json\n{\n  "${field.name}": ${value}\n}\n\`\`\``);
  }
  if (field.readable) {
    snippets.push(`Response field example:\n\n\`\`\`json\n{\n  "_ref": "${objectName}/<object-reference>",\n  "${field.name}": ${value}\n}\n\`\`\``);
  }
  if (!snippets.length) snippets.push(`Reference example:\n\n\`\`\`text\n_return_fields=${field.name}\n\`\`\``);
  return `<div class="field-examples" data-field-example="${field.anchor}">\n\n${snippets.join("\n\n")}\n\n</div>`;
}

function renderFields(fields, objectName, support) {
  if (!fields.length) return "## Fields\n\nThe legacy reference does not document object member fields for this object.";
  const rows = fields.map((field) => `| [\`${field.name}\`](#${field.anchor}) | ${field.type.replace(/\|/g, "\\|")} | ${field.required ? "Required" : field.mode === "search-only" ? "Search-only" : field.mode === "delete-argument" ? "Delete argument" : "Optional/conditional"} | ${field.readable ? "Yes" : "No"} | ${field.writable || field.updateable ? "Yes" : "No"} | ${field.searchable ? "Yes" : "No"} |`).join("\n");
  const details = fields.map((field) => {
    const aliases = [field.legacySection, field.legacyTarget, field.legacyAnchor]
      .filter(Boolean)
      .filter((id, index, all) => id !== field.anchor && all.indexOf(id) === index)
      .map((id) => `<span id="${id}"></span>`)
      .join("");
    return `<section class="field-detail" aria-labelledby="${field.anchor}">
${aliases}

<h3 id="${field.anchor}"><code>${field.name}</code></h3>

${field.descriptionHtml || "No standalone description is provided in the legacy reference."}

| Attribute | Value |
|---|---|
| Type | ${field.type} |
| Create status | ${field.required ? "Required on create" : field.createHtml ? "See create notes" : "Optional or conditional when writable"} |
| Readable | ${field.readable ? "Yes" : "No"} |
| Writable/updateable | ${field.writable || field.updateable ? "Yes, when operation restrictions allow it" : "No"} |
| Searchable | ${field.searchable ? "Yes" : "No"} |
${field.defaultValue ? `| Default | ${field.defaultValue} |\n` : ""}

${field.createHtml ? `<div class="field-notes"><strong>Create/default notes:</strong>\n\n${field.createHtml}</div>` : ""}

${field.searchHtml ? `<div class="field-notes"><strong>Search notes:</strong>\n\n${field.searchHtml}</div>` : ""}

${field.notesHtml ? `<div class="field-notes"><strong>Additional notes:</strong>\n\n${field.notesHtml}</div>` : ""}

#### ${field.name} Examples

${fieldExample(field, objectName, support)}

</section>`;
  }).join("\n\n");
  return `## Fields

Every documented legacy field is listed below with a stable deep link, operational status, and at least one field-level example. Read-only and search-only distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable/Updateable | Searchable |
|---|---|---|---|---|---|
${rows}

${details}`;
}

function successResponseSection(objectName, support, fields) {
  if (support.requestPost) {
    return `## Success Response

Successful request-object POST calls return the result for each requested operation. The request object itself does not return a persistent object reference.

\`\`\`json
[
  {
    "method": "GET",
    "object": "${objectName}",
    "data": "<operation-result>"
  }
]
\`\`\``;
  }
  if (!support.collectionGet && !support.create && !support.update && !support.delete) {
    return `## Success Response

The legacy reference does not document standard CRUD responses for this object. Function-only objects return the object-specific function response documented in the Function Calls section. Objects that are returned only as nested data use the response format of the parent object that returns them.`;
  }
  const sampleField = fields.find((field) => field.readable) || { name: "_ref", type: "String." };
  const sampleValue = sampleField.name === "_ref" ? `"${objectName}/<object-reference>"` : fieldJsonValue(sampleField);
  const sampleBody = sampleField.name === "_ref"
    ? `{
    "_ref": "${objectName}/<object-reference>"
  }`
    : `{
    "_ref": "${objectName}/<object-reference>",
    "${sampleField.name}": ${sampleValue}
  }`;
  return `## Success Response

Successful collection GET requests return matching objects. Successful create, update, and delete operations commonly return an object reference string unless return-field options request an object.

\`\`\`json
[
  ${sampleBody}
]
\`\`\``;
}

function objectReferenceHandlingSection(support) {
  if (!support.referenceGet && !support.update && !support.delete) {
    return `## Object Reference Handling

The legacy reference does not support standard object-reference read, update, or delete operations for this object. Use the documented collection query, search-only, or request-body behavior instead.`;
  }
  return `## Object Reference Handling

Object references are installation-specific. Search first, store the returned \`_ref\`, and use that value for read, update, or delete operations where those methods are documented above.`;
}

function writeStaticGuides() {
  const guidePages = [
    ["index.md", "Infoblox WAPI Documentation", "Modernized offline documentation for Infoblox WAPI 2.13.7.", `
Infoblox WAPI is a REST-style web API that uses HTTP methods for operations and supports JSON and XML input and output. This documentation set modernizes the WAPI 2.13.7 reference into Markdown-backed static HTML with responsive navigation, offline search, language-specific examples, copy controls, and light/dark themes.

## Start Here

- [Overview](/getting-started/overview/)
- [Authentication](/getting-started/authentication/)
- [Transport and TLS](/getting-started/transport-and-tls/)
- [Methods](/getting-started/methods/)
- [Data formats](/getting-started/data-formats/)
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

## Introduction

WAPI uses HTTP methods for operations and supports input and output in JSON and XML. Requests identify the WAPI version in the URL, identify a target resource, and then provide general options, method-specific options, search conditions, or request data.

## Introduction Topics

| Legacy topic | Current location |
|---|---|
| Backward Compatibility | [Backward Compatibility](#backward-compatibility) |
| General Syntax and Options | [General Syntax and Options](#general-syntax-and-options) |
| Naming and Values | [Naming and Values](#naming-and-values) |
| Object Reference | [Object Reference](#object-reference) |
| Function Calls | [Function Calls](/getting-started/methods/#function-calls) |
| Use Flags | [Use Flags](#use-flags) |
| Data Formats | [Data Formats](/getting-started/data-formats/#data-formats) |
| XML Format | [XML Format](/getting-started/data-formats/#xml-format) |
| Error Handling | [Error Handling](/getting-started/errors/#error-handling) |

## Notation

| Term | Meaning |
|---|---|
| \`objref\` | Object reference returned by an earlier call. Use it when a method requires one specific object. |
| \`WAPI\` | Generic placeholder for the versioned API path, such as \`/wapi/v2.13.7\`. |
| \`objtype\` | Object type name, such as \`network\` or \`record:a\`. |
| \`field\` | Field name, such as \`comment\`. |
| \`value\` | Field or argument value, quoted for the context where it is used. |
| \`[thing]\` | Optional value. |
| <code>a &#124; b</code> | Either value can be used. |
| \`thing...\` | Value can be repeated. Repeated URL arguments are separated with \`&\`. |
| \`{ }\` | Groups information in syntax descriptions. |

## Backward Compatibility

WAPI versioning is independent of NIOS versioning. A current WAPI version is backward compatible with releases that have the same major WAPI version or with designated earlier major versions. The server emulates older behavior when required by a supported requested WAPI version.

Clients should rely on HTTP error status codes rather than error text, ignore additional fields returned by later versions, and avoid depending on errors for newly supported syntax or values. Use the WAPI version that matches the behavior expected by the client, and do not mix requests for different WAPI versions in the same session or connection.

## General Syntax And Options

All WAPI requests consist of a URL, optional query arguments, and optional body data.

The URL starts with the WAPI version path, such as \`/wapi/v2.13.7\`, followed by an object type or object reference. Query arguments after \`?\` can supply general options, method-specific options, search conditions, or atomic data values. General options start with an underscore.

| Option | Description |
|---|---|
| \`_return_type\` | Returned data format. Defaults to \`json\`. Valid values are \`json\`, \`json-pretty\`, \`xml\`, and \`xml-pretty\`. This option overrides the \`Accept\` header. |
| \`_method\` | Overrides the actual HTTP method. Valid values are \`GET\`, \`PUT\`, \`DELETE\`, and \`POST\`. POST with \`_method=GET\` can be used when a search needs body data. |

Argument key/value pairs must be separated with \`&\`. Values in URL or \`application/x-www-form-urlencoded\` contexts must use percent encoding for reserved characters, including \`=\`, \`&\`, \`+\`, \`%\`, and spaces.

Only atomic values such as booleans, integers, and strings can be sent as URL arguments. Use a request body when lists or structures are required. PUT and POST can have input bodies; all methods can return output bodies.

### Scheduling And Approval Options

Scheduling and approval options apply only to PUT, POST, and DELETE requests.

| Option | Description |
|---|---|
| \`_schedinfo.scheduled_time\` | Schedule the operation for a later time, specified in epoch seconds. Returns a scheduled task reference. Mutually exclusive with \`_schedinfo.schedule_now\`. |
| \`_schedinfo.schedule_now\` | Schedule the operation for immediate execution. Mutually exclusive with \`_schedinfo.scheduled_time\`. |
| \`_schedinfo.predecessor_task\` | Optional reference to a scheduled task that must execute first. |
| \`_schedinfo.warnlevel\` | Optional warning level. Valid values are \`WARN\` and \`NONE\`; default is \`NONE\`. |
| \`_approvalinfo.comment\` | Comment for the approval operation. May be required depending on approval workflow settings. |
| \`_approvalinfo.query_mode\` | If true and the request would require approval, return an error instead of submitting the request. Default is false. |
| \`_approvalinfo.ticket_number\` | Ticket number for the approval operation. May be required depending on approval workflow settings. |

## Naming And Values

WAPI reserves leading underscore names for arguments, fields, and items such as \`_return_type\` and \`_ref\`. Object field names start with a lowercase letter and then use letters, digits, and underscores.

Quote values according to the context: percent encoding for URL/query/form data, JSON quoting for JSON bodies, and XML escaping for XML bodies. Values set in object fields can differ from the effective values used by NIOS when inheritance or use flags apply.

## Use Flags

Some fields have a corresponding boolean \`use_*\` flag. For example, \`ttl\` is associated with \`use_ttl\`. The field value takes effect only when its use flag is true; otherwise the effective value is inherited from a higher-level setting.

Use flags can be returned with \`_return_fields\` and written by PUT or POST. If a request writes a field that has a use flag, WAPI automatically sets the use flag to true unless the same request also sets that use flag to false.

## Object Reference

<a id="glossary-references"></a>

Object references are returned in the \`_ref\` field and are used as the path suffix for reference-specific GET, PUT, and DELETE requests.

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

<a id="subreturnfields"></a>

Nested return fields use dotted field paths with \`_return_fields\` or \`_return_fields+\` when a field documents support for sub-return fields.
`],
    ["getting-started/authentication.md", "Authentication", "Authentication requirements and safe credential handling.", `
WAPI supports HTTP Basic authentication and certificate-based authentication. It supports the same underlying username/password authentication methods that NIOS supports. All WAPI users must have permissions that grant access to the API.

<div class="callout security"><strong>Security note:</strong> Store credentials in a password manager or runtime secret store. Use environment variables only for local examples and avoid committing shell history, logs, or generated output that contains credentials.</div>

${readExamples("grid")}

## Logout

Clients can reuse an authenticated connection by sending the \`ibapauth\` cookie returned after initial authentication. If your client stores this cookie, invalidate it by sending a POST request to \`/wapi/v2.13.7/logout\`.
`],
    ["getting-started/transport-and-tls.md", "Transport and TLS", "TLS verification and troubleshooting guidance.", `
<a id="transport-and-authentication"></a>

WAPI uses HTTPS as the transport mechanism. The server certificate used for WAPI is the same certificate used by NIOS for the GUI and PAPI. Clients should verify the appliance certificate by default.

<div class="callout security"><strong>Default:</strong> Do not disable certificate verification in production examples or automation.</div>

## Certificate Trust

Configure your operating system, Python environment, or automation platform to trust the certificate authority that issued the NIOS appliance certificate.

## Troubleshooting Self-Signed Certificates

Use insecure TLS flags only for short-lived troubleshooting in controlled environments. Remove them from scripts once trust is configured.
`],
    ["getting-started/methods.md", "Methods", "GET, POST, PUT, DELETE, and function-call behavior.", `
<a id="methods"></a>

WAPI uses HTTP methods to read, search, create, update, delete, and execute object-specific functions. General options can be used with all requests unless a method section states otherwise.

## GET

GET reads one object by reference or searches objects by type.

~~~text
GET WAPI/objref[?option...]
GET WAPI/objtype[?{option|condition}...]
~~~

The object-reference form returns one object. The object-type form returns a list, even when zero or one object matches. Without search conditions, WAPI searches all objects of the requested type.

By default, searches are limited to 1000 objects. If \`_max_results\` is omitted, the effective value is \`-1000\`, which returns an error if the result set would exceed the limit. A negative \`_max_results\` returns an error if the limit would be exceeded. A positive \`_max_results\` truncates results when necessary.

### GET Options

| Option | Description |
|---|---|
| \`_max_results\` | Maximum number of objects to return. Negative values request an error if exceeded; positive values truncate. |
| \`_return_fields\` | Comma-separated list of fields to return. Repeating the option is equivalent to one comma-separated list. |
| \`_return_fields+\` | Return listed fields in addition to the object's basic fields. |
| \`_return_as_object\` | If set to 1, return a results object instead of a raw list. |
| \`_paging\` | If set to 1, enables paging. \`_max_results\` must also be set. |
| \`_page_id\` | Fetch a specific page returned by a previous paged request. |
| \`_proxy_search\` | On vConnector grid members, \`GM\` redirects to Grid Master and \`LOCAL\` processes locally. Default is \`LOCAL\`. |
| \`_schema\` | Fetch WAPI schema information instead of object data. Other object-data options are ignored. |
| \`_schema_version\` | Schema format version. Defaults to 1 when omitted. |
| \`_get_doc\` | Include documentation in schema version 2 responses. |
| \`_schema_searchable\` | Include search-only fields in schema version 2 responses. |
| \`_inheritance\` | When true, return inheritance metadata for requested fields that support it. |

### Search Conditions

Search conditions use this form:

~~~text
{field|*attribute[ ]}[modifiers]=value
~~~

Fields are documented object fields. Extensible attributes are prefixed with \`*\` and can optionally be followed by one space. Multiple conditions are combined with AND. For list fields or multi-value extensible attributes, a condition is true if any value matches. Without modifiers, matching is exact.

| Modifier | Behavior |
|---|---|
| \`!\` | Negates the condition. |
| \`:\` | Case-insensitive string match. |
| \`~\` | Unanchored regular expression search. |
| \`<\` | Less than or equal. |
| \`>\` | Greater than or equal. |

Only one of greater-than, less-than, and regular-expression search can be specified at the same time. Object field documentation lists supported modifiers; unsupported combinations return an error. Integer and date extensible attributes support \`!\`, \`<\`, and \`>\`. Other extensible attribute types behave like strings and support \`!\`, \`~\`, and \`:\`.

<a id="subreturnfields"></a>

### Nested Return Fields

Some fields contain subobjects and support nested return fields. Request subobject fields by joining the parent and child field names with a period, such as \`ipv4addrs.bootserver\`. Nested fields can also be used with \`_return_fields+\`.

If an empty subobject field is passed and the subobject is reference-only, WAPI returns the standard fields of that subobject. If a field can contain multiple object types, only fields common to all possible object types should be requested; otherwise a result containing an incompatible subobject can return an error.

### Results Object And Paging

When \`_return_as_object=1\` is set, WAPI returns an object with these fields:

| Field | Present | Description |
|---|---|---|
| \`result\` | Always | Actual search result list. |
| \`next_page_id\` | Optional | ID for the next page when more paged results exist. |

To start paging, set \`_paging=1\`, \`_return_as_object=1\`, and \`_max_results\` to the desired page size. Use the returned \`next_page_id\` as \`_page_id\` on the original object path to fetch the next page. The last page omits \`next_page_id\`. Paging requests are independent, so results can change between requests if objects are added or removed.

### Schema Fetching

When \`_schema\` is specified, WAPI returns schema information rather than object data. At the API root, schema responses include the requested version, supported objects, and supported versions. With \`_schema_version=2\`, responses also include schema version fields and can include documentation with \`_get_doc=1\`.

For an object type, schema responses include object restrictions, cloud restrictions, fields, type, and version. Schema version 2 also identifies whether a primitive is an object, structure, or function call, and includes additional function and structure metadata.

Other object-data options, such as \`_max_results\` and \`_return_fields\`, are ignored during a schema fetch. WAPI schema output is WAPI metadata; it is not a JSON Schema or XML Schema document.

API-root schema responses include these fields:

| Field | Description |
|---|---|
| \`requested_version\` | Actual requested WAPI schema version. |
| \`supported_objects\` | Object types supported by the requested version. |
| \`supported_versions\` | WAPI versions supported by the server. |
| \`schema_version\` | Schema-description version when \`_schema_version=2\` is requested. |
| \`supported_schema_versions\` | Supported schema-description versions. |

Object schema responses include these fields:

| Field | Description |
|---|---|
| \`cloud_additional_restrictions\` | Additional unsupported operations for Cloud Network Automation. |
| \`fields\` | Field metadata for the object. |
| \`restrictions\` | Unsupported or restricted operations for the object, such as create, delete, read, update, function call, permissions, global search, scheduling, or CSV. |
| \`type\` | Requested object type. |
| \`version\` | Actual requested WAPI object schema version. |
| \`wapi_primitive\` | In schema version 2, identifies whether the primitive is an object, structure, or function call. |

Each field metadata object can include \`is_array\`, \`name\`, \`searchable_by\`, \`standard_field\`, \`supports\`, \`type\`, and \`wapi_primitive\`. In schema version 2, field metadata can also include \`supports_inline_funccall\` and \`doc\` when \`_get_doc=1\` is used. Documentation strings returned by \`doc\` can contain reStructuredText directives. Schema version 2 also changes \`enum_values\` to a list rather than a dictionary and carries the complete structure and function-call metadata.

~~~text
GET /wapi/v2.13.7/?_schema=1&_schema_version=2
GET /wapi/v2.13.7/grid?_schema=1&_schema_version=2&_get_doc=1
~~~

### Inheritance Fetching

When \`_inheritance=True\` is specified, WAPI returns inheritance metadata for requested fields that support it. Basic inheritance returns fields such as \`inherited\`, \`multisource\`, \`source\`, and \`value\`. Multiple inheritance returns grouped values and their sources. Inheritance support starts with WAPI 2.10.2.

Inheritance data appears only for fields that were requested and that support inheritance. If data belongs directly to the queried object, \`source\` can be an empty string. For multiple inheritance, WAPI can return a \`values\` list, where each item identifies the inherited \`source\` and the inherited \`value\`. If the inherited object is a list of structs, WAPI groups list items by source; the same item can appear more than once if it is inherited from multiple sources.

~~~text
GET /wapi/v2.10.3/network?_inheritance=True&_return_fields=ipam_threshold_settings
GET /wapi/v2.10.3/network?_inheritance=True&_return_fields=pxe_lease_time
GET /wapi/v2.10.3/network?_inheritance=True&_return_fields=options
~~~

### GET Status

| Status | Description |
|---|---|
| 200 | Referenced object or search result returned. Empty searches return an empty list with 200. |
| 400 | Negative \`_max_results\` limit would be exceeded or the request is invalid. |
| 404 | Referenced object was not found in object-reference form. |

## POST

POST creates a new object. It can also be used for other operations through the \`request\` object.

~~~text
POST WAPI/objtype[?{option|field=value}...]
~~~

Required fields for the object must be supplied. Data can be sent as URL/form arguments or as the request body, but not both. Options can be provided only as query arguments and cannot be included in the body.

POST supports \`_return_fields\`, \`_return_fields+\`, and \`_inheritance\`. By default, a successful create returns the object reference string with status 201. With return-field options, WAPI can return the newly inserted object instead. Passing an empty \`_return_fields\` returns an object containing only \`_ref\`; passing an empty \`_return_fields+\` returns standard fields.

## Function Calls

Functions are associated with particular objects. Use POST with the method-specific \`_function\` option to call a function. Function arguments can be supplied as CGI query key/value pairs or in the request body, but not both.

~~~text
POST WAPI/objref?_function=function_name&argument=value
POST WAPI/objref?_function=function_name
~~~

For example, a network object can call \`next_available_ip\` with \`num=3\` in the query string or with a JSON body containing \`{"num": 3}\`.

## PUT

PUT updates an existing object by object reference.

~~~text
PUT WAPI/objref[?{option|field=value}...]
~~~

Only supplied fields are updated, except for use-flag behavior. Update data can be supplied as URL/form arguments or as the request body, but not both. Options can be provided only as query arguments and cannot be included in the body.

PUT supports \`_return_fields\`, \`_return_fields+\`, and \`_inheritance\`. By default, a successful update returns the object reference string with status 200. The object reference can change as a result of the operation. With return-field options, WAPI can return the updated object instead; empty return-field option values behave like POST.

## DELETE

DELETE removes an existing object by object reference.

~~~text
DELETE WAPI/objref[?option...]
~~~

There are no general DELETE arguments and no DELETE-specific options. Some objects document object-specific delete arguments in their object reference pages. A successful DELETE returns status 200 and the object reference of the deleted object as a string.
`],
    ["getting-started/data-formats.md", "Data Formats", "JSON, XML, content types, and return formats.", `
<h2 id="data-formats">Data Formats</h2>

WAPI request and response bodies default to JSON. PUT and POST request bodies can use JSON, XML, or form-encoded data. Response format is selected with the \`Accept\` header or the \`_return_type\` query option; \`_return_type\` overrides \`Accept\`.

## Input Formats

| Content Type | Description |
|---|---|
| \`application/json\` | JSON request body. |
| \`application/xml\` | XML request body using WAPI XML constructs. |
| \`text/xml\` | Alternative way to specify XML. |
| \`application/x-www-form-urlencoded\` | Method arguments encoded in the body. This is equivalent to query arguments after \`?\`, supports longer sequences, and is supported by HTML forms. If arguments are encoded in the body, CGI query arguments are not allowed. |

## Output Formats

Responses default to JSON. Valid \`_return_type\` values are \`json\`, \`json-pretty\`, \`xml\`, and \`xml-pretty\`. Pretty variants use the same data format but are formatted for readability.

Error response bodies are always JSON when the HTTP status is 400 or higher, regardless of \`Accept\` or \`_return_type\`.

## XML Format

WAPI XML uses these constructs:

| Element | Description |
|---|---|
| \`<list>\` | Array. Child nodes are list items; child element names are not significant and can repeat. |
| \`<X type="object">\` | Object. Child nodes are object members. \`X\` can be any value outside an object context. |
| \`<X type="T">\` | Field value. Valid scalar types are \`int\`, \`float\`, \`boolean\`, and \`string\`. String is the default and is not explicitly specified on output. |
| \`<X null="true"/>\` | Field with null/None value. |

Field syntax is used for bare list values and single values. The field name is not significant there and is returned as \`value\` on output. WAPI XML does not use namespaces.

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

If a field name would be an illegal XML tag name, or if it begins with \`tag\` followed by a number, WAPI renames it to \`tag0\`, \`tag1\`, and so on. It adds a \`name\` property on output and expects that property on input. This commonly matters for extensible attribute names that contain spaces or other characters not allowed in XML tag names.
`],
    ["getting-started/errors.md", "Errors and Status Codes", "Representative WAPI success and failure responses.", `
<h2 id="error-handling">Error Handling</h2>

WAPI returns HTTP status codes for success and failure. All errors return a status code of 400 or higher. Error response bodies are JSON even if a different return format was requested.

| Status | Meaning | Typical Cause |
|---|---|---|
| 200 | Success | GET, PUT, DELETE succeeded. |
| 201 | Created | POST created an object. |
| 400 | Bad Request | Invalid field, malformed body, unsupported option, or data conflict. |
| 401 | Unauthorized | Missing or invalid credentials. |
| 403 | Forbidden | Authenticated user lacks permission. |
| 404 | Not Found | Object reference does not exist. |
| 500 | Server Error | Appliance-side failure. |

4xx codes refer to errors caused by the request or request data. 5xx codes refer to server or internal errors that are not normally caused by valid client requests.

The returned message conforms to JSON. The first line of the body contains the text \`Error\`, an error type, and an error message. A client that only displays a short error description can show the first returned line.

| Field | Meaning |
|---|---|
| \`Error\` | Error type followed by an explanation after \`:\`. |
| \`code\` | Symbolic error code. |
| \`text\` | Explanation of the error. |
| \`trace\` | Debug trace from the server, present only when debug is enabled. |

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
Use search parameters and return-field controls to limit response size. For complete GET semantics, see [Methods](/getting-started/methods/#get).

| Option | Purpose |
|---|---|
| \`_return_fields\` | Return only specific fields. |
| \`_return_fields+\` | Return additional fields beyond the default set. |
| \`_max_results\` | Limit returned objects. Negative values request an error if exceeded. |
| \`_paging=1\` | Enable paged results. |
| \`_return_as_object=1\` | Return an object containing \`result\` and optional \`next_page_id\`. |
| \`_page_id\` | Fetch the next page using the previous \`next_page_id\`. |

Repeated \`_return_fields\` options are equivalent to one comma-separated list. Search conditions are combined with AND. Search modifiers are documented on [Methods](/getting-started/methods/#search-conditions).

${readExamples("record:a")}
`],
    ["getting-started/object-references.md", "Object References", "How WAPI object references are returned and reused.", `
<h2 id="object-reference">Object Reference</h2>

Most write operations use an object reference returned by an earlier WAPI call. References are installation-specific and must not be hardcoded across environments.

WAPI returns an object reference when an object is created, modified, deleted, or read. The reference identifies the object for later read, update, and delete operations.

Object references use this format, without spaces:

~~~text
wapitype/refdata[:name1[/nameN...]]
~~~

| Component | Description |
|---|---|
| \`wapitype\` | Object type being referenced, such as \`network\`. |
| \`refdata\` | Opaque internal object identifier using letters, digits, dash, and underscore. |
| \`nameN\` | Optional object-type-dependent name component that describes the object. |

Name components are returned only for objects with a defined name format. They are always optional on input and are never used by the server to identify the object. The object-specific reference page describes any name components.

Name components are separated by \`/\` and use URL percent encoding when needed. If a name is defined, clients can use it to display basic information, but names are not guaranteed to uniquely identify objects unless the object documentation says so.

The server disregards any supplied name portion, including the leading colon. Non-ASCII values in names are returned with percent notation and should be interpreted as hex-encoded UTF-8.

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
<a id="extensible-attributes"></a>

Extensible attributes are name/value metadata attached to objects through the \`extattrs\` field. Object types that support extensible attributes can return them by including \`extattrs\` in \`_return_fields\`.

Extensible attribute values can be lists when the attribute definition allows multiple values. Search extensible attributes by prefixing the attribute name with \`*\`; supported search suffixes depend on the attribute value type.

~~~text
GET /wapi/v2.13.7/network?*Building:=Data%20Center
~~~

Use JSON field suffixes such as \`extattrs+\` and \`extattrs-\` to add/update or remove values when supported. The appliance returns an error when the specified extensible attribute definition does not exist. Extensible attribute add/remove suffixes are supported only when using JSON.

See [Extensible Attribute Reference](/reference/extensible-attribute-reference/) for value formats, inheritance behavior, and update examples.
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
    const support = operationSupport(body, objectName);
    const fields = parseFields(body, requiredFields);
    const returnFields = baseFields(body).length ? baseFields(body) : fields.filter((field) => field.readable).slice(0, 4).map((field) => field.name);
    const objectReference = cleanHtml(stripFirstHeading(stripOuterSection(sectionById(body, "object-reference"))));
    const restrictions = cleanHtml(stripFirstHeading(stripOuterSection(sectionById(body, "restrictions"))));
    const bodyWithoutPageAlias = body.replace(/^\s*<span class="target" id="[^"]+"[^>]*><\/span>\s*/i, "");
    const objectBody = stripFirstHeading(stripOuterSection(bodyWithoutPageAlias));
    const migrated = cleanHtml(removeSectionsById(objectBody, ["object-reference", "restrictions", "fields", "search-only-fields", "delete-arguments", "delete-arguments-list"]));
    const pageAliasMatch = body.match(/<span class="target" id="([^"]+)"[^>]*><\/span>\s*<section id="([^"]+)">/i);
    const pageAliases = pageAliasMatch ? [...new Set(pageAliasMatch.slice(1))].map((id) => `<span id="${id}"></span>`).join("") : "";
    const firstFunction = parseFirstFunction(body);
    const readExample = support.collectionGet
      ? readExamples(objectName, returnFields)
      : objectName === "deleted_objects"
        ? deletedObjectsExamples()
        : "This object does not support standard read/search operations in the legacy reference.";
    const createExample = support.create
      ? createExamples(objectName, requiredFields, true)
      : support.requestPost
        ? requestObjectExamples()
        : "This object is documented as not supporting create operations in the current WAPI reference.";
    const functionExample = firstFunction && !support.collectionGet && !support.create && !support.update
      ? `### Function Call Example\n\nThis object exposes function calls rather than standard CRUD operations. The example calls \`${firstFunction.name}\`; replace placeholder values with the function-specific input documented below.\n\n${functionCallExamples(objectName, firstFunction)}\n`
      : "";

    objects.push({ title, objectName, objectTitle, slug, description, sourcePath: `objects/${file}`, canCreate: support.create || support.requestPost, canUpdate: support.update, canDelete: support.delete, requiredFields, fieldCount: fields.length });

    const content = `${frontmatter({
      layout: "layouts/object.njk",
      title,
      objectName,
      objectTitle,
      description,
      sourcePath: `objects/${file}`,
      permalink: `/reference/objects/${slug}/index.html`
    })}
${pageAliases}

## Purpose

${description}

${endpointSection(objectName, support)}

## Authentication

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>

## Required Fields For Create

${requiredFields.length ? requiredFields.map((field) => `- \`${field}\``).join("\n") : "This object has no required create fields documented in the source reference, or creation is not supported."}

<span id="object-reference"></span>

## Object References

${objectReference || "The legacy reference does not provide additional object-reference guidance for this object."}

## Restrictions

${restrictions || "The legacy reference does not list object-level restrictions for this object."}

<span id="search-only-fields"></span><span id="delete-arguments"></span><span id="delete-arguments-list"></span>

${renderFields(fields, objectName, support)}

## Examples

### Read Or Search Example

${readExample}

### Create Example

${createExample}

### Update Example

${support.update ? updateExamples(objectName, fields) : "This object is documented as not supporting update operations in the current WAPI reference."}

${functionExample}

${successResponseSection(objectName, support, fields)}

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

${objectReferenceHandlingSection(support)}

## Additional Object-Specific Notes

${migrated || "All object-specific legacy content is represented in the structured sections above."}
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
