import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { regexSearchGuidance } from "./search-guidance.mjs";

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

function cleanInlineHtml(html) {
  const cleaned = cleanHtml(html)
    .replace(/<\/?(?:p|div|dl|dt|dd|ul|ol|li|table|tbody|thead|tr|td|th|br)\b[^>]*>/gi, " ")
    .replace(/\bA\/An\s+(<a\b[^>]*>)([aeiou])/gi, "An $1$2")
    .replace(/\bA\/An\s+(<a\b[^>]*>)([^aeiou])/gi, "A $1$2")
    .replace(/\bA\/An\s+([aeiou])/gi, "An $1")
    .replace(/\bA\/An\s+([^aeiou\s])/gi, "A $1")
    .replace(/Writable\/Updateable/gi, "Writable on update")
    .replace(/\s+/g, " ")
    .trim();
  const paragraph = cleaned.match(/^<p>([\s\S]*)<\/p>$/i);
  return (paragraph ? paragraph[1] : cleaned).trim();
}

function markdownTableCell(value) {
  return String(value || "")
    .replace(/\r?\n/g, " ")
    .replace(/\|/g, "\\|")
    .trim();
}

function uniqueValues(values) {
  return [...new Set(values.filter(Boolean))];
}

function structRefsFromHtml(html) {
  const refs = [];
  const patterns = [
    /href="(?:\.\.\/additional\/)?structs\.html#([^"]+)"/gi,
    /href="\/reference\/structs\/#([^"]+)"/gi
  ];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(html))) {
      if (match[1].startsWith("struct-")) refs.push(match[1]);
    }
  }
  return uniqueValues(refs);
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

const structureCategories = [
  { id: "core-shared", label: "Core and shared structures" },
  { id: "auth-admin", label: "Authentication and admin structures" },
  { id: "network-ipam", label: "Network and IPAM structures" },
  { id: "dns-dtc-records", label: "DNS, DTC, and record structures" },
  { id: "dhcp", label: "DHCP structures" },
  { id: "discovery", label: "Discovery structures" },
  { id: "security-threat", label: "Security and threat structures" },
  { id: "grid-platform", label: "Grid, member, and platform structures" },
  { id: "cloud-integration", label: "Cloud and integration structures" },
  { id: "notification-reporting", label: "Notification and reporting structures" },
  { id: "request-response-workflow", label: "Request, response, and workflow structures" },
  { id: "uncategorized", label: "Uncategorized / needs review" }
];

const categoryById = new Map(structureCategories.map((category) => [category.id, category]));

const objectCategories = [
  { id: "dns", label: "DNS", description: "DNS records, zones, views, name-server groups, and DNS-related policies." },
  { id: "dhcp", label: "DHCP", description: "DHCP, IPAM, networks, ranges, leases, options, and address-management objects." },
  { id: "traffic-control", label: "Traffic Control", description: "DNS Traffic Control objects, monitors, pools, servers, topology, and DTC records." },
  { id: "discovery", label: "Discovery", description: "Network discovery, discovered devices, interfaces, SDN data, diagnostics, and discovery tasks." },
  { id: "cloud", label: "Cloud", description: "Cloud integration task and user objects grouped by provider." },
  { id: "security", label: "Security", description: "Authentication, certificates, threat protection, parental control, security endpoints, and security services." },
  { id: "administration", label: "Administration", description: "Grid, member, admin, scheduling, import/export, reporting, workflow, and platform administration objects." },
  { id: "other", label: "Other / Needs Review", description: "Objects that do not match an approved domain rule." }
];

const objectCategoryById = new Map(objectCategories.map((category) => [category.id, category]));
const cloudSubcategories = [
  { id: "aws", label: "AWS" },
  { id: "gcp", label: "GCP" },
  { id: "azure", label: "Azure" }
];

function objectCategory(id, subcategoryId) {
  const category = objectCategoryById.get(id) || objectCategoryById.get("other");
  const subcategory = cloudSubcategories.find((item) => item.id === subcategoryId);
  return {
    categoryId: category.id,
    category: category.label,
    ...(subcategory ? { subcategoryId: subcategory.id, subcategory: subcategory.label } : {})
  };
}

function categorizeObject(objectName) {
  if (objectName === "dtc" || objectName.startsWith("dtc:") || objectName === "record:dtclbdn") return objectCategory("traffic-control");
  if (objectName === "discovery" || objectName.startsWith("discovery:") || ["discoverytask", "network_discovery", "vdiscoverytask"].includes(objectName)) return objectCategory("discovery");
  if (objectName.startsWith("aws")) return objectCategory("cloud", "aws");
  if (objectName.startsWith("gcp")) return objectCategory("cloud", "gcp");
  if (objectName.startsWith("azure")) return objectCategory("cloud", "azure");
  if (
    objectName.startsWith("threat") ||
    objectName.startsWith("parentalcontrol:") ||
    objectName.startsWith("grid:threat") ||
    objectName.startsWith("member:threat") ||
    objectName.startsWith("hsm:") ||
    [
      "ad_auth_service", "authpolicy", "cacertificate", "captiveportal", "certificate:authservice", "dxl:endpoint",
      "kerberoskey", "ldap_auth_service", "localuser:authservice", "outbound:cloudclient", "pxgrid:endpoint",
      "radius:authservice", "saml:authservice", "snmpuser", "syslog:endpoint", "tacacsplus:authservice", "taxii"
    ].includes(objectName)
  ) return objectCategory("security");
  if (
    objectName.startsWith("record:") ||
    objectName.startsWith("sharedrecord:") ||
    objectName.startsWith("zone_") ||
    objectName.startsWith("nsgroup") ||
    objectName.startsWith("ddns:") ||
    [
      "allnsgroup", "allrecords", "allrpzrecords", "dns64group", "grid:dns", "hostnamerewritepolicy",
      "member:dns", "msserver:dns", "orderedresponsepolicyzones", "recordnamepolicy", "sharedrecordgroup",
      "superhost", "superhostchild", "view"
    ].includes(objectName)
  ) return objectCategory("dns");
  if (
    objectName.startsWith("dhcp") ||
    objectName.startsWith("ipv6") ||
    objectName.startsWith("filter") ||
    objectName.startsWith("fixedaddress") ||
    objectName.startsWith("range") ||
    [
      "fingerprint", "grid:dhcpproperties", "ipam:statistics", "ipv4address", "lease", "macfilteraddress",
      "member:dhcpproperties", "msserver:dhcp", "mssuperscope", "network", "networkcontainer",
      "networktemplate", "networkview", "orderedranges", "roaminghost", "sharednetwork"
    ].includes(objectName)
  ) return objectCategory("dhcp");
  if (
    objectName.startsWith("admin") ||
    objectName.startsWith("grid") ||
    objectName.startsWith("member") ||
    objectName.startsWith("license") ||
    objectName.startsWith("upgrade") ||
    objectName.startsWith("smartfolder:") ||
    objectName.startsWith("notification:") ||
    objectName.startsWith("rir") ||
    objectName.startsWith("vlan") ||
    objectName.startsWith("msserver") ||
    [
      "allendpoints", "approvalworkflow", "bfdtemplate", "bulkhost", "bulkhostnametemplate", "capacityreport",
      "csvimporttask", "datacollectioncluster", "db_objects", "dbsnapshot", "deleted_objects", "distributionschedule",
      "extensibleattributedef", "federatedrealms", "fedipamop", "fileop", "ftpuser", "gmcgroup", "gmcschedule",
      "mastergrid", "multiregions", "namedacl", "natgroup", "networkuser", "permission", "request",
      "restartservicestatus", "ruleset", "scavengingtask", "scheduledtask", "search", "tftpfiledir", "userprofile"
    ].includes(objectName)
  ) return objectCategory("administration");
  return objectCategory("other");
}

function categorizeStructure(structure) {
  const value = `${structure.name} ${structure.title} ${structure.description}`.toLowerCase();
  const starts = (prefixes) => prefixes.some((prefix) => structure.name.toLowerCase().startsWith(prefix));
  const has = (terms) => terms.some((term) => value.includes(term));

  if (has(["request", "response", "approval", "workflow", "scheduled task", "task "])) return "request-response-workflow";
  if (has(["notification", "report", "snmp", "syslog", "email", "trap"])) return "notification-reporting";
  if (starts(["ad_", "admingroup", "admin", "auth", "kerberos", "ldap", "radius", "tacacs", "permission", "role"]) || has(["active directory", "authentication", "authorization", "admin ", "user ", "group ", "permission", "certificate"])) return "auth-admin";
  if (starts(["record", "zone", "dns", "dtc", "bind", "nsgroup"]) || has(["dns", "record", "zone", "dtc", "name server", "nameserver", "rrset"])) return "dns-dtc-records";
  if (starts(["dhcp", "option", "fixedaddress"]) || has(["dhcp", "lease", "option space", "dhcp option"])) return "dhcp";
  if (starts(["discovery", "vdiscovery", "device", "sdn", "network_discovery"]) || has(["discovery", "discovered", "device", "sdn", "port control", "scan"])) return "discovery";
  if (starts(["threat", "rpz", "ruleset", "security", "blacklist", "whitelist"]) || has(["threat", "security", "rpz", "firewall", "blacklist", "malware", "dns firewall"])) return "security-threat";
  if (starts(["network", "ipv4", "ipv6", "ipam", "address", "range"]) || has(["network", "ipam", "ipv4", "ipv6", "address", "subnet", "range", "prefix"])) return "network-ipam";
  if (starts(["cloud", "aws", "azure", "gcp", "vlan", "vmware"]) || has(["cloud", "aws", "azure", "gcp", "vmware", "vlan", "tenant", "connector"])) return "cloud-integration";
  if (starts(["grid", "member", "msserver", "properties", "upgrade", "service"]) || has(["grid", "member", "platform", "service", "server", "upgrade", "blackout", "properties"])) return "grid-platform";
  if (starts(["extattrs", "logicfilter", "inheritance", "comment", "setting"]) || has(["extensible attribute", "logic filter", "inheritance", "common", "shared"])) return "core-shared";
  return "uncategorized";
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

function topLevelSections(html) {
  const sections = [];
  const sectionTag = /<\/?section\b[^>]*>/gi;
  let depth = 0;
  let current = null;
  let match;
  while ((match = sectionTag.exec(html))) {
    if (!match[0].startsWith("</")) {
      if (depth === 0) {
        const id = /\sid="([^"]+)"/i.exec(match[0]);
        current = { id: id ? id[1] : "", start: match.index };
      }
      depth += 1;
    } else {
      depth -= 1;
      if (depth === 0 && current) {
        sections.push({ ...current, html: html.slice(current.start, sectionTag.lastIndex) });
        current = null;
      }
    }
  }
  return sections;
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
  const type = (field.typeText || field.type).toLowerCase();
  if (type.includes("bool") || name.startsWith("use_")) return "true";
  if (type.includes("integer") || type.includes("uint") || type.includes("long")) return "10";
  if (type.includes("list") || type.includes("array")) return `["<${field.name}>"]`;
  if (name === "extattrs" || type.includes("extensible attributes")) return '{"<attribute-name>": {"value": "<value>"}}';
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
  const typeText = stripTags(typeHtml) || "Not specified in the legacy reference.";
  return {
    name: fieldName,
    anchor: fieldAnchor(fieldName),
    legacySection: section ? section[1] : "",
    legacyAnchor: dt ? dt[1] : "",
    legacyTarget: targetSpan ? targetSpan[1] : dt ? dt[1].replace(/[.:]/g, "-") : "",
    required: requiredFields.includes(fieldName),
    mode,
    type: cleanInlineHtml(typeHtml) || typeText,
    typeText,
    structureRefs: structRefsFromHtml(typeHtml),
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
  const languageOrder = ["curl", "bash", "python", "powershell", "go", "rust"];
  const labels = { curl: "cURL", bash: "Bash", python: "Python", powershell: "PowerShell", go: "Go", rust: "Rust" };
  const orderedEntries = languageOrder.filter((lang) => blocks[lang]).map((lang) => [lang, blocks[lang]]);
  const tabId = `tabs-${++tabCounter}`;
  const tabs = orderedEntries.map(([lang], index) => `<button id="${tabId}-${lang}-tab" role="tab" type="button" aria-selected="${index === 0 ? "true" : "false"}" aria-controls="${tabId}-${lang}" data-language="${lang}" tabindex="${index === 0 ? "0" : "-1"}">${labels[lang]}</button>`).join("\n");
  const panels = orderedEntries.map(([lang, code]) => {
    if (code && typeof code === "object" && code.kind === "html") {
      return `<div id="${tabId}-${lang}" class="tab-panel" role="tabpanel" aria-labelledby="${tabId}-${lang}-tab" data-language="${lang}">\n\n${code.html.trim()}\n\n</div>`;
    }
    return `<div id="${tabId}-${lang}" class="tab-panel" role="tabpanel" aria-labelledby="${tabId}-${lang}-tab" data-language="${lang}">\n\n\`\`\`${lang === "curl" ? "bash" : lang}\n${code.trim()}\n\`\`\`\n\n</div>`;
  }).join("\n");
  return `<div class="code-tabs">\n<div class="tab-list" role="tablist" aria-label="Language examples">\n${tabs}\n</div>\n${panels}\n</div>`;
}

function pythonLiteral(jsonText) {
  return jsonText
    .replace(/\btrue\b/g, "True")
    .replace(/\bfalse\b/g, "False")
    .replace(/\bnull\b/g, "None");
}

function pythonGiftSetup(extraImports = "") {
  return `import os
${extraImports ? `${extraImports}\n` : ""}
from ibx_sdk.nios.gift import Gift

# Keep connection settings in the environment so credentials are not stored in
# the example. WAPI_HOST should be the Grid Manager hostname or IP address.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])
`;
}

function pythonReadSnippet(objectName, fields, maxResults = 25) {
  return `${pythonGiftSetup()}
# Query the object collection and request only fields used by this example.
response = wapi.get(
    "${objectName}",
    params={"_return_fields": "${fields}", "_max_results": ${maxResults}},
)
response.raise_for_status()
print(response.json())`;
}

const goClientModule = "github.com/infobloxopen/infoblox-go-client/v2";

function goClientLimitationSnippet(scope) {
  return {
    kind: "html",
    html: `<div class="callout warning"><strong>Go client limitation:</strong> This Go tab is intentionally not a code block for ${scope}. The documented <code>${goClientModule}</code> connector supports object CRUD, but the reviewed v2.12.0 client does not expose a verified helper for this WAPI pattern in the target WAPI <code>v2.13.7</code> documentation set. Use one of the executable non-Go examples, the OpenAPI Explorer, or add and compile-check a verified v2-client mapping before publishing executable Go code for this case.</div>`
  };
}

function goStringSliceLiteral(value) {
  const fields = value.split(",").map((field) => field.trim()).filter((field) => field && field !== "_ref");
  if (!fields.length) return "nil";
  return `[]string{${fields.map((field) => JSON.stringify(field)).join(", ")}}`;
}

function goClientCommonTypes() {
  return `type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func newWAPIObject(objectType string, returnFields []string, payload map[string]interface{}) *wapiObject {
    return &wapiObject{objectType: objectType, returnFields: returnFields, payload: payload}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{
        Scheme:  envDefault("WAPI_SCHEME", "https"),
        Host:    os.Getenv("WAPI_HOST"),
        Version: envDefault("WAPI_VERSION", "2.13.7"),
        Port:    envDefault("WAPI_PORT", "443"),
    }
    authConfig := ibclient.AuthConfig{
        Username: os.Getenv("WAPI_USERNAME"),
        Password: os.Getenv("WAPI_PASSWORD"),
    }
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}`;
}

function goRecordAReadSnippet(fields) {
  return `package main

import (
    "context"
    "fmt"
    "os"

    "github.com/infobloxopen/infoblox-nios-go-client/dns"
    "github.com/infobloxopen/infoblox-nios-go-client/option"
)

func main() {
    ${goClientHostNote()}
    api := dns.NewAPIClient(
        option.WithNIOSHostUrl(os.Getenv("NIOS_HOST_URL")),
        option.WithNIOSUsername(os.Getenv("NIOS_USERNAME")),
        option.WithNIOSPassword(os.Getenv("NIOS_PASSWORD")),
    )

    records, _, err := api.RecordAAPI.List(context.Background()).
        ReturnFields("${fields}").
        MaxResults(25).
        Execute()
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\\n", records)
}`;
}

function goReadSnippet(endpoint, fields) {
  const objectName = endpoint.replace(/^\/wapi\/v2\.13\.7\//, "").split("?")[0];
  return `package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "${goClientModule}"
)

${goClientCommonTypes()}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    object := newWAPIObject("${objectName}", ${goStringSliceLiteral(fields)}, nil)
    query := ibclient.NewQueryParams(false, map[string]string{"_max_results": "25"})

    var result []map[string]interface{}
    err = conn.GetObject(object, "", query, &result)
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\\n", result)
}`;
}

function rustReadSnippet(endpoint, fields) {
  return `use reqwest::blocking::Client;
use serde_json::Value;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}${endpoint}", host);

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .get(url)
        .basic_auth(username, Some(password))
        .query(&[("_return_fields", "${fields}"), ("_max_results", "25")])
        .header("Accept", "application/json")
        .send()?
        .error_for_status()?;

    let body: Value = response.json()?;
    println!("{}", serde_json::to_string_pretty(&body)?);
    Ok(())
}`;
}

function goRecordACreateSnippet() {
  return `package main

import (
    "context"
    "fmt"
    "os"

    "github.com/infobloxopen/infoblox-nios-go-client/dns"
    "github.com/infobloxopen/infoblox-nios-go-client/option"
)

func main() {
    ${goClientHostNote()}
    api := dns.NewAPIClient(
        option.WithNIOSHostUrl(os.Getenv("NIOS_HOST_URL")),
        option.WithNIOSUsername(os.Getenv("NIOS_USERNAME")),
        option.WithNIOSPassword(os.Getenv("NIOS_PASSWORD")),
    )

    record := dns.RecordA{
        Name: dns.PtrString(os.Getenv("WAPI_DNS_NAME")),
        View: dns.PtrString("default"),
        Ipv4addr: &dns.RecordAIpv4addr{
            String: dns.PtrString("192.0.2.10"),
        },
        Ttl:     dns.PtrInt64(300),
        UseTtl:  dns.PtrBool(true),
        Comment: dns.PtrString("Temporary WAPI Go client example"),
    }

    created, _, err := api.RecordAAPI.Create(context.Background()).
        RecordA(record).
        ReturnFieldsPlus("name,ipv4addr,ttl,use_ttl,comment").
        Execute()
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\\n", created)
}`;
}

function goRecordAUpdateSnippet() {
  return `package main

import (
    "context"
    "fmt"
    "os"

    "github.com/infobloxopen/infoblox-nios-go-client/dns"
    "github.com/infobloxopen/infoblox-nios-go-client/option"
)

func main() {
    ${goClientHostNote()}
    api := dns.NewAPIClient(
        option.WithNIOSHostUrl(os.Getenv("NIOS_HOST_URL")),
        option.WithNIOSUsername(os.Getenv("NIOS_USERNAME")),
        option.WithNIOSPassword(os.Getenv("NIOS_PASSWORD")),
    )

    reference := os.Getenv("WAPI_OBJECT_REF")
    update := dns.RecordA{
        Ttl:     dns.PtrInt64(600),
        UseTtl:  dns.PtrBool(true),
        Comment: dns.PtrString("Updated by WAPI Go client example"),
    }

    updated, _, err := api.RecordAAPI.Update(context.Background(), reference).
        RecordA(update).
        ReturnFields("name,ipv4addr,ttl,comment").
        Execute()
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\\n", updated)
}`;
}

function goBodySnippet(method, endpoint, body) {
  if (endpoint.includes("?_function=")) return goClientLimitationSnippet(`${method} function call ${endpoint}`);
  if (endpoint === "/wapi/v2.13.7/request" && method === "POST") return goRequestObjectSnippet();
  if (method === "POST") return goCreateSnippet(endpoint, body);
  if (method === "PUT") return goUpdateSnippet(body);
  return goClientLimitationSnippet(`${method} ${endpoint}`);
}

function goCreateSnippet(endpoint, body) {
  const objectName = endpoint.replace(/^\/wapi\/v2\.13\.7\//, "").split("?")[0];
  return `package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "${goClientModule}"
)

${goClientCommonTypes()}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    payloadJSON := \`${body.trim()}\`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    object := newWAPIObject("${objectName}", nil, payload)
    ref, err := conn.CreateObject(object)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}`;
}

function goUpdateSnippet(body) {
  return `package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "${goClientModule}"
)

${goClientCommonTypes()}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    objectRef := envDefault("WAPI_OBJECT_REF", "<object-reference>")
    payloadJSON := \`${body.trim()}\`
    payload := map[string]interface{}{}
    if err := json.Unmarshal([]byte(payloadJSON), &payload); err != nil {
        panic(err)
    }

    ref, err := conn.UpdateObject(newWAPIObject("object-reference", nil, payload), objectRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}`;
}

function goRequestObjectSnippet() {
  return `package main

import (
    "fmt"
    "os"
    "strings"

    ibclient "${goClientModule}"
)

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{Scheme: envDefault("WAPI_SCHEME", "https"), Host: os.Getenv("WAPI_HOST"), Version: envDefault("WAPI_VERSION", "2.13.7"), Port: envDefault("WAPI_PORT", "443")}
    authConfig := ibclient.AuthConfig{Username: os.Getenv("WAPI_USERNAME"), Password: os.Getenv("WAPI_PASSWORD")}
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    req := ibclient.NewMultiRequest([]*ibclient.RequestBody{
        {
            Method: "GET",
            Object: "grid",
            Args:   map[string]string{"_return_fields": "name"},
        },
    })
    objMgr := ibclient.NewObjectManager(conn, "wapi-docs-example", "")
    result, err := objMgr.(*ibclient.ObjectManager).CreateMultiObject(req)
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\\n", result)
}`;
}

function rustBodySnippet(method, endpoint, body) {
  return `use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}${endpoint}", host);
    let payload: Value = serde_json::from_str(r#"${body.trim()}"#)?;

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let response = client
        .${method.toLowerCase()}(url)
        .basic_auth(username, Some(password))
        .header("Accept", "application/json")
        .json(&payload)
        .send()?
        .error_for_status()?;

    let body: Value = response.json().unwrap_or_else(|_| json!({}));
    println!("{}", serde_json::to_string_pretty(&body)?);
    Ok(())
}`;
}

function goDeleteSnippet(endpoint) {
  return `package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "${goClientModule}"
)

${goClientCommonTypes()}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    objectRef := envDefault("WAPI_OBJECT_REF", "<object-reference>")
    ref, err := conn.DeleteObject(objectRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}`;
}

function rustDeleteSnippet(endpoint) {
  return `use reqwest::blocking::Client;
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let url = format!("https://{}${endpoint}", host);

    Client::builder()
        .timeout(Duration::from_secs(30))
        .build()?
        .delete(url)
        .basic_auth(username, Some(password))
        .send()?
        .error_for_status()?;

    Ok(())
}`;
}

function readExamples(objectName, returnFields = []) {
  const endpoint = `/wapi/v2.13.7/${objectName}`;
  const fields = returnFields.length ? returnFields.slice(0, 4).join(",") : "_ref";
  const encodedFields = encodeURIComponent(fields);
  return codeTabs({
    curl: `# Set WAPI_HOST, WAPI_USERNAME, and WAPI_PASSWORD before running.
# This GET searches the object collection and limits returned fields.
: "${'${WAPI_HOST:?Set WAPI_HOST}'}"
: "${'${WAPI_USERNAME:?Set WAPI_USERNAME}'}"
: "${'${WAPI_PASSWORD:?Set WAPI_PASSWORD}'}"

curl --fail-with-body --show-error --silent \\
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \\
  --header "Accept: application/json" \\
  "https://${'${WAPI_HOST}'}${endpoint}?_return_fields=${encodedFields}&_max_results=25"`,
    python: pythonReadSnippet(objectName, fields, 25),
    bash: `#!/usr/bin/env bash
set -euo pipefail

# Require connection settings at runtime instead of hard-coding credentials.
: "${'${WAPI_HOST:?Set WAPI_HOST}'}"
: "${'${WAPI_USERNAME:?Set WAPI_USERNAME}'}"
: "${'${WAPI_PASSWORD:?Set WAPI_PASSWORD}'}"

# Search the collection endpoint and return a small field set.
response=$(curl --fail-with-body --show-error --silent \\
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \\
  --header "Accept: application/json" \\
  "https://${'${WAPI_HOST}'}${endpoint}?_return_fields=${encodedFields}&_max_results=25")

printf '%s\\n' "$response"`,
    powershell: `# Read connection settings from environment variables.
$HostName = $env:WAPI_HOST
$UserName = $env:WAPI_USERNAME
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($UserName, $Password)

# Search the collection endpoint and request a bounded response.
$Uri = "https://$HostName${endpoint}?_return_fields=${encodedFields}&_max_results=25"

try {
    Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop
}
catch {
    Write-Error "WAPI request failed: $($_.Exception.Message)"
    throw
}`,
    go: goReadSnippet(endpoint, fields),
    rust: rustReadSnippet(endpoint, fields)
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
    curl: `# POST to the object collection endpoint to create a new object.
# Replace placeholder payload values before running against a Grid.
curl --fail-with-body --show-error --silent \\
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \\
  --header "Content-Type: application/json" \\
  --header "Accept: application/json" \\
  --request POST \\
  --data '${compactBody}' \\
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    python: `${pythonGiftSetup()}
# Replace placeholder payload values with valid data for your Grid.
payload = ${pythonLiteral(body)}

# Create operations target the object collection endpoint.
response = wapi.post("${objectName}", json=payload)
response.raise_for_status()
print(response.json())`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

# Replace placeholder payload values with valid data for your Grid.
payload='${compactBody}'

# POST to the object collection endpoint. curl exits non-zero on HTTP errors.
curl --fail-with-body --show-error --silent \\
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \\
  --header "Content-Type: application/json" \\
  --request POST \\
  --data "$payload" \\
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    powershell: `# Replace placeholder payload values with valid data for your Grid.
$Body = @'
${body}
'@

# POST to the object collection endpoint to create the object.
$Uri = "https://$env:WAPI_HOST${endpoint}"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop`,
    go: goBodySnippet("POST", endpoint, body),
    rust: rustBodySnippet("POST", endpoint, body)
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
    curl: `# PUT updates an existing object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request PUT \
  --data '${compactBody}' \
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    python: `${pythonGiftSetup()}
# PUT requires a concrete object reference, not an object collection URL.
# Set WAPI_OBJECT_REF to the _ref returned by a prior search.
payload = ${pythonLiteral(body)}
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.put(object_ref, json=payload)
response.raise_for_status()
print(response.json())`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

# PUT requires a concrete object reference, not an object collection URL.
payload='${compactBody}'

curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Content-Type: application/json" \
  --request PUT \
  --data "$payload" \
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    powershell: `# PUT requires a concrete object reference, not an object collection URL.
$Body = @'
${body}
'@

$Uri = "https://$env:WAPI_HOST${endpoint}"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Put -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop`,
    go: goBodySnippet("PUT", endpoint, body),
    rust: rustBodySnippet("PUT", endpoint, body)
  });
}

function deleteExamples(canDelete) {
  if (!canDelete) {
    return "This object is documented as not supporting delete operations in the current WAPI reference.";
  }
  const endpoint = "/wapi/v2.13.7/<object-reference>";
  return codeTabs({
    curl: `# DELETE requires a concrete object reference returned by search or create.
# Replace <object-reference> with the full WAPI _ref value.
# Delete only references created or approved for your test workflow.
curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Accept: application/json" \
  --request DELETE \
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    python: `${pythonGiftSetup()}
# DELETE requires a concrete object reference, not an object collection URL.
# Delete only references created or approved for your test workflow.
object_ref = os.environ.get("WAPI_OBJECT_REF", "<object-reference>")

response = wapi.delete(object_ref)
response.raise_for_status()
print(response.text)`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
: "${'${WAPI_HOST:?Set WAPI_HOST}'}"
: "${'${WAPI_USERNAME:?Set WAPI_USERNAME}'}"
: "${'${WAPI_PASSWORD:?Set WAPI_PASSWORD}'}"

curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Accept: application/json" \
  --request DELETE \
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    powershell: `# DELETE requires a concrete object reference, not an object collection URL.
# Replace <object-reference> with the _ref returned by a prior search or create.
$Uri = "https://$env:WAPI_HOST${endpoint}"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Delete -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' } -ErrorAction Stop`,
    go: goDeleteSnippet(endpoint),
    rust: rustDeleteSnippet(endpoint)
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

function functionCallGuidance(body) {
  if (!sectionById(body, "function-calls")) return "";
  return `<div class="callout info"><strong>Function calls:</strong> Call object functions with <code>POST</code> and the method-specific <code>_function</code> option. Supply documented input fields either as query arguments or in the request body, but not both. See the <a href="/getting-started/methods/#function-calls">function-call method guide</a> for the general request pattern; the function sections below remain the authoritative source for object-specific inputs, outputs, and restrictions.</div>`;
}

function functionCallExamples(objectName, func) {
  const endpoint = `/wapi/v2.13.7/${objectName}?_function=${encodeURIComponent(func.name)}`;
  const body = func.params.length ? `{
${func.params.map((param) => `  "${param.name}": ${functionParamJsonValue(param.name, param.text)}`).join(",\n")}
}` : "{}";
  const compactBody = body.replace(/\n/g, " ");
  return codeTabs({
    curl: `# Function calls use POST with the _function query option.
# Replace payload values with inputs documented for this function.
curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '${compactBody}' \
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    python: `${pythonGiftSetup()}
# Function calls use POST with _function in the query string.
# Replace payload values with inputs documented for this function.
payload = ${pythonLiteral(body)}

response = wapi.post(
    "${objectName}",
    params={"_function": "${func.name}"},
    json=payload,
)
response.raise_for_status()
print(response.json())`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

# Function calls use POST with _function in the query string.
payload='${compactBody}'

curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    powershell: `# Function calls use POST with _function in the query string.
$Body = @'
${body}
'@

$Uri = "https://$env:WAPI_HOST${endpoint}"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop`,
    go: goClientLimitationSnippet(`function call ${func.name}`),
    rust: rustBodySnippet("POST", endpoint, body)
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
    curl: `# The request object batches one or more WAPI operations in one POST.
curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data '${compactBody}' \
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    python: `${pythonGiftSetup()}
# The request object body contains the operation list WAPI should execute.
payload = [
    {
        "method": "GET",
        "object": "grid",
        "args": {"_return_fields": "name"},
    }
]

response = wapi.post("request", json=payload)
response.raise_for_status()
print(response.json())`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

# The request object body contains the operation list WAPI should execute.
payload='${compactBody}'

curl --fail-with-body --show-error --silent \
  --user "${'${WAPI_USERNAME}:${WAPI_PASSWORD}'}" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://${'${WAPI_HOST}'}${endpoint}"`,
    powershell: `# The request object body contains the operation list WAPI should execute.
$Body = @'
${body}
'@

$Uri = "https://$env:WAPI_HOST${endpoint}"
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)

Invoke-RestMethod -Method Post -Uri $Uri -Credential $Credential -ContentType 'application/json' -Body $Body -ErrorAction Stop`,
    go: goClientLimitationSnippet("request-body batch workflows"),
    rust: rustBodySnippet("POST", endpoint, body)
  });
}

function goNetworkWorkflowGenericSnippet() {
  return `package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "${goClientModule}"
)

${goClientCommonTypes()}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    networkCIDR := envDefault("WAPI_NETWORK_CIDR", "192.0.2.0/24")
    networkView := envDefault("WAPI_NETWORK_VIEW", "default")
    object := newWAPIObject("network", []string{"_ref", "network", "network_view", "comment"}, nil)

    var matches []map[string]interface{}
    err = conn.GetObject(object, "", ibclient.NewQueryParams(false, map[string]string{"network": networkCIDR, "network_view": networkView}), &matches)
    if err != nil {
        panic(err)
    }
    fmt.Printf("Existing matches: %+v\\n", matches)

    create := newWAPIObject("network", nil, map[string]interface{}{"network": networkCIDR, "network_view": networkView, "comment": "WAPI workflow temporary network"})
    networkRef, err := conn.CreateObject(create)
    if err != nil {
        panic(err)
    }
    defer conn.DeleteObject(networkRef)

    update := newWAPIObject("network", nil, map[string]interface{}{"comment": "WAPI workflow temporary network - verified"})
    ref, err := conn.UpdateObject(update, networkRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}`;
}

function goDnsWorkflowGenericSnippet() {
  return `package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "${goClientModule}"
)

${goClientCommonTypes()}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    dnsName := os.Getenv("WAPI_DNS_NAME")
    dnsView := envDefault("WAPI_DNS_VIEW", "default")
    ipv4addr := envDefault("WAPI_RECORD_IPV4", "192.0.2.10")
    object := newWAPIObject("record:a", []string{"name", "ipv4addr", "view", "comment"}, nil)

    var matches []map[string]interface{}
    err = conn.GetObject(object, "", ibclient.NewQueryParams(false, map[string]string{"name": dnsName, "view": dnsView}), &matches)
    if err != nil {
        panic(err)
    }
    fmt.Printf("Existing matches: %+v\\n", matches)

    create := newWAPIObject("record:a", nil, map[string]interface{}{"name": dnsName, "ipv4addr": ipv4addr, "view": dnsView, "ttl": 300, "use_ttl": true, "comment": "WAPI workflow temporary A record"})
    recordRef, err := conn.CreateObject(create)
    if err != nil {
        panic(err)
    }
    defer conn.DeleteObject(recordRef)

    update := newWAPIObject("record:a", nil, map[string]interface{}{"ttl": 600, "use_ttl": true, "comment": "WAPI workflow temporary A record - verified"})
    ref, err := conn.UpdateObject(update, recordRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}`;
}

function goNetworkWorkflowSnippet() {
  return goNetworkWorkflowGenericSnippet();
}

function rustNetworkWorkflowSnippet() {
  return `use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let network_cidr = env::var("WAPI_NETWORK_CIDR").unwrap_or_else(|_| "192.0.2.0/24".to_string());
    let network_view = env::var("WAPI_NETWORK_VIEW").unwrap_or_else(|_| "default".to_string());
    let base_url = format!("https://{}/wapi/v2.13.7", host);
    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;

    let matches: Value = client
        .get(format!("{}/network", base_url))
        .basic_auth(&username, Some(&password))
        .query(&[("network", &network_cidr), ("network_view", &network_view), ("_return_fields", &"_ref,network,network_view,comment".to_string())])
        .send()?
        .error_for_status()?
        .json()?;
    println!("{}", serde_json::to_string_pretty(&matches)?);

    let created: Value = client
        .post(format!("{}/network", base_url))
        .basic_auth(&username, Some(&password))
        .json(&json!({"network": network_cidr, "network_view": network_view, "comment": "WAPI workflow temporary network"}))
        .send()?
        .error_for_status()?
        .json()?;
    let network_ref = created.as_str().or_else(|| created.get("_ref").and_then(Value::as_str)).expect("missing _ref");

    let updated: Value = client
        .put(format!("{}/{}?_return_fields=network,comment", base_url, network_ref))
        .basic_auth(&username, Some(&password))
        .json(&json!({"comment": "WAPI workflow temporary network - verified"}))
        .send()?
        .error_for_status()?
        .json()?;
    println!("{}", serde_json::to_string_pretty(&updated)?);

    client.delete(format!("{}/{}", base_url, network_ref)).basic_auth(username, Some(password)).send()?.error_for_status()?;
    Ok(())
}`;
}

function goDnsWorkflowSnippet() {
  return goDnsWorkflowGenericSnippet();
  return `package main

import (
    "context"
    "fmt"
    "os"

    "github.com/infobloxopen/infoblox-nios-go-client/dns"
    "github.com/infobloxopen/infoblox-nios-go-client/option"
)

func main() {
    ${goClientHostNote()}
    dnsName := os.Getenv("WAPI_DNS_NAME")
    dnsView := os.Getenv("WAPI_DNS_VIEW")
    if dnsView == "" { dnsView = "default" }
    ipv4addr := os.Getenv("WAPI_RECORD_IPV4")
    if ipv4addr == "" { ipv4addr = "192.0.2.10" }

    api := dns.NewAPIClient(
        option.WithNIOSHostUrl(os.Getenv("NIOS_HOST_URL")),
        option.WithNIOSUsername(os.Getenv("NIOS_USERNAME")),
        option.WithNIOSPassword(os.Getenv("NIOS_PASSWORD")),
    )
    ctx := context.Background()

    matches, _, err := api.RecordAAPI.List(ctx).
        Filters(map[string]interface{}{"name": dnsName, "view": dnsView}).
        ReturnFields("_ref,name,ipv4addr,view,comment").
        Execute()
    if err != nil { panic(err) }
    fmt.Printf("Existing matches: %+v\\n", matches)

    record := dns.RecordA{
        Name: dns.PtrString(dnsName),
        View: dns.PtrString(dnsView),
        Ipv4addr: &dns.RecordAIpv4addr{String: dns.PtrString(ipv4addr)},
        Ttl: dns.PtrInt64(300),
        UseTtl: dns.PtrBool(true),
        Comment: dns.PtrString("WAPI workflow temporary A record"),
    }
    created, _, err := api.RecordAAPI.Create(ctx).RecordA(record).ReturnAsObject(1).Execute()
    if err != nil { panic(err) }

    recordRef := ""
    if created.String != nil { recordRef = *created.String }
    if created.CreateRecordAResponseAsObject != nil && created.CreateRecordAResponseAsObject.Result != nil && created.CreateRecordAResponseAsObject.Result.Ref != nil {
        recordRef = *created.CreateRecordAResponseAsObject.Result.Ref
    }
    if recordRef == "" { panic("missing created record reference") }
    defer api.RecordAAPI.Delete(ctx, recordRef).Execute()

    update := dns.RecordA{
        Ttl: dns.PtrInt64(600),
        UseTtl: dns.PtrBool(true),
        Comment: dns.PtrString("WAPI workflow temporary A record - verified"),
    }
    updated, _, err := api.RecordAAPI.Update(ctx, recordRef).RecordA(update).ReturnFields("name,ipv4addr,ttl,comment").Execute()
    if err != nil { panic(err) }
    fmt.Printf("Updated object: %+v\\n", updated)
}`;
}

function rustDnsWorkflowSnippet() {
  return `use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let dns_name = env::var("WAPI_DNS_NAME")?;
    let dns_view = env::var("WAPI_DNS_VIEW").unwrap_or_else(|_| "default".to_string());
    let ipv4addr = env::var("WAPI_RECORD_IPV4").unwrap_or_else(|_| "192.0.2.10".to_string());
    let base_url = format!("https://{}/wapi/v2.13.7", host);
    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;

    let matches: Value = client.get(format!("{}/record:a", base_url))
        .basic_auth(&username, Some(&password))
        .query(&[("name", &dns_name), ("view", &dns_view), ("_return_fields", &"_ref,name,ipv4addr,view,comment".to_string())])
        .send()?.error_for_status()?.json()?;
    println!("{}", serde_json::to_string_pretty(&matches)?);

    let created: Value = client.post(format!("{}/record:a", base_url))
        .basic_auth(&username, Some(&password))
        .json(&json!({"name": dns_name, "ipv4addr": ipv4addr, "view": dns_view, "ttl": 300, "use_ttl": true, "comment": "WAPI workflow temporary A record"}))
        .send()?.error_for_status()?.json()?;
    let record_ref = created.as_str().or_else(|| created.get("_ref").and_then(Value::as_str)).expect("missing _ref");

    let updated: Value = client.put(format!("{}/{}?_return_fields=name,ipv4addr,ttl,comment", base_url, record_ref))
        .basic_auth(&username, Some(&password))
        .json(&json!({"ttl": 600, "use_ttl": true, "comment": "WAPI workflow temporary A record - verified"}))
        .send()?.error_for_status()?.json()?;
    println!("{}", serde_json::to_string_pretty(&updated)?);

    client.delete(format!("{}/{}", base_url, record_ref)).basic_auth(username, Some(password)).send()?.error_for_status()?;
    Ok(())
}`;
}

function goExtensibleAttributeWorkflowSnippet() {
  return `package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "${goClientModule}"
)

${goClientCommonTypes()}

func main() {
    conn, err := newConnector()
    if err != nil {
        panic(err)
    }
    defer conn.Logout()

    networkCIDR := os.Getenv("WAPI_NETWORK_CIDR")
    networkView := envDefault("WAPI_NETWORK_VIEW", "default")
    eaValue := envDefault("WAPI_EA_VALUE", "Data Center")
    object := newWAPIObject("network", []string{"_ref", "network", "extattrs"}, nil)

    var matches []map[string]interface{}
    err = conn.GetObject(object, "", ibclient.NewQueryParams(false, map[string]string{"network": networkCIDR, "network_view": networkView}), &matches)
    if err != nil {
        panic(err)
    }
    if len(matches) == 0 {
        panic("no matching network found")
    }
    networkRef, _ := matches[0]["_ref"].(string)

    var eaMatches []map[string]interface{}
    err = conn.GetObject(object, "", ibclient.NewQueryParams(false, map[string]string{"*Building:=": eaValue}), &eaMatches)
    if err != nil {
        panic(err)
    }
    fmt.Printf("Networks with Building value: %+v\\n", eaMatches)

    add := newWAPIObject("network", nil, map[string]interface{}{"extattrs+": map[string]interface{}{"Building": map[string]interface{}{"value": eaValue}}})
    if _, err := conn.UpdateObject(add, networkRef); err != nil {
        panic(err)
    }

    remove := newWAPIObject("network", nil, map[string]interface{}{"extattrs-": map[string]interface{}{"Building": map[string]interface{}{}}})
    ref, err := conn.UpdateObject(remove, networkRef)
    if err != nil {
        panic(err)
    }
    fmt.Println(ref)
}`;
}

function rustExtensibleAttributeWorkflowSnippet() {
  return `use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let network_cidr = env::var("WAPI_NETWORK_CIDR")?;
    let network_view = env::var("WAPI_NETWORK_VIEW").unwrap_or_else(|_| "default".to_string());
    let ea_value = env::var("WAPI_EA_VALUE").unwrap_or_else(|_| "Data Center".to_string());
    let base_url = format!("https://{}/wapi/v2.13.7", host);
    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;

    let matches: Value = client.get(format!("{}/network", base_url))
        .basic_auth(&username, Some(&password))
        .query(&[("network", &network_cidr), ("network_view", &network_view), ("_return_fields", &"_ref,network,extattrs".to_string())])
        .send()?.error_for_status()?.json()?;
    let network_ref = matches.as_array().and_then(|items| items.first()).and_then(|item| item.get("_ref")).and_then(Value::as_str).expect("missing network _ref");

    let ea_matches: Value = client.get(format!("{}/network", base_url))
        .basic_auth(&username, Some(&password))
        .query(&[("*Building:=", &ea_value), ("_return_fields", &"network,extattrs".to_string())])
        .send()?.error_for_status()?.json()?;
    println!("{}", serde_json::to_string_pretty(&ea_matches)?);

    let updated: Value = client.put(format!("{}/{}?_return_fields=network,extattrs", base_url, network_ref))
        .basic_auth(&username, Some(&password))
        .json(&json!({"extattrs+": {"Building": {"value": ea_value}}}))
        .send()?.error_for_status()?.json()?;
    println!("{}", serde_json::to_string_pretty(&updated)?);

    let removed: Value = client.put(format!("{}/{}?_return_fields=network,extattrs", base_url, network_ref))
        .basic_auth(username, Some(password))
        .json(&json!({"extattrs-": {"Building": {}}}))
        .send()?.error_for_status()?.json()?;
    println!("{}", serde_json::to_string_pretty(&removed)?);
    Ok(())
}`;
}

function goRequestBodyWorkflowSnippet() {
  return goClientLimitationSnippet("request-body batch workflows");
}

function rustRequestBodyWorkflowSnippet() {
  return `use reqwest::blocking::Client;
use serde_json::{json, Value};
use std::env;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let host_record_name = env::var("WAPI_HOST_RECORD_NAME")?;
    let payload = json!([
        {"method": "STATE:ASSIGN", "data": {"host_name": host_record_name}},
        {"method": "GET", "object": "record:host", "data": {"name": "##STATE:host_name:##"}, "args": {"_return_fields": "_ref,name,comment"}, "assign_state": {"host_ref": "_ref"}, "enable_substitution": true, "discard": true},
        {"method": "PUT", "object": "##STATE:host_ref:##", "data": {"comment": "Updated by WAPI batch workflow"}, "args": {"_return_fields": "comment"}, "assign_state": {"updated_comment": "comment"}, "enable_substitution": true, "discard": true},
        {"method": "STATE:DISPLAY"}
    ]);

    let result: Value = Client::builder().timeout(Duration::from_secs(30)).build()?
        .post(format!("https://{}/wapi/v2.13.7/request", host))
        .basic_auth(username, Some(password))
        .header("Accept", "application/json")
        .json(&payload)
        .send()?.error_for_status()?.json()?;
    println!("{}", serde_json::to_string_pretty(&result)?);
    Ok(())
}`;
}

function networkWorkflowExamples() {
  return codeTabs({
    curl: `set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

WAPI_NETWORK_CIDR="${'${WAPI_NETWORK_CIDR:-192.0.2.0/24}'}"
WAPI_NETWORK_VIEW="${'${WAPI_NETWORK_VIEW:-default}'}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

curl --fail-with-body --show-error --silent --get \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Accept: application/json" \
  --data-urlencode "network=$WAPI_NETWORK_CIDR" \
  --data-urlencode "network_view=$WAPI_NETWORK_VIEW" \
  --data-urlencode "_return_fields=_ref,network,network_view,comment" \
  "$base_url/network"

create_body=$(printf '{"network":"%s","network_view":"%s","comment":"WAPI workflow temporary network"}' "$WAPI_NETWORK_CIDR" "$WAPI_NETWORK_VIEW")
created_response=$(curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data "$create_body" \
  "$base_url/network")
network_ref=$(printf '%s' "$created_response" | python3 -c 'import json,sys; value=json.load(sys.stdin); print(value if isinstance(value, str) else value["_ref"])')

update_body='{"comment":"WAPI workflow temporary network - verified"}'
curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request PUT \
  --data "$update_body" \
  "$base_url/$network_ref?_return_fields=network,comment"

curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --request DELETE \
  "$base_url/$network_ref"`,
    python: `${pythonGiftSetup()}
network_cidr = os.environ.get("WAPI_NETWORK_CIDR", "192.0.2.0/24")
network_view = os.environ.get("WAPI_NETWORK_VIEW", "default")

search = wapi.get(
    "network",
    params={"network": network_cidr, "network_view": network_view, "_return_fields": "_ref,network,network_view,comment"},
)
search.raise_for_status()
print("Existing matches:", search.json())

create = wapi.post(
    "network",
    json={"network": network_cidr, "network_view": network_view, "comment": "WAPI workflow temporary network"},
)
create.raise_for_status()
created = create.json()
network_ref = created if isinstance(created, str) else created["_ref"]

try:
    update = wapi.put(
        network_ref,
        params={"_return_fields": "network,comment"},
        json={"comment": "WAPI workflow temporary network - verified"},
    )
    update.raise_for_status()
    print("Updated object:", update.json())
finally:
    delete = wapi.delete(network_ref)
    delete.raise_for_status()`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

WAPI_NETWORK_CIDR="${'${WAPI_NETWORK_CIDR:-192.0.2.0/24}'}"
WAPI_NETWORK_VIEW="${'${WAPI_NETWORK_VIEW:-default}'}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

parse_ref() {
  python3 -c 'import json,sys; value=json.load(sys.stdin); print(value if isinstance(value, str) else value["_ref"])'
}

search_response=$(curl --fail-with-body --show-error --silent --get \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Accept: application/json" \
  --data-urlencode "network=$WAPI_NETWORK_CIDR" \
  --data-urlencode "network_view=$WAPI_NETWORK_VIEW" \
  --data-urlencode "_return_fields=_ref,network,network_view,comment" \
  "$base_url/network")
printf 'Existing matches: %s\n' "$search_response"

create_body=$(printf '{"network":"%s","network_view":"%s","comment":"WAPI workflow temporary network"}' "$WAPI_NETWORK_CIDR" "$WAPI_NETWORK_VIEW")
created_response=$(curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$create_body" \
  "$base_url/network")
network_ref=$(printf '%s' "$created_response" | parse_ref)

cleanup() {
  curl --fail-with-body --show-error --silent \
    --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
    --request DELETE \
    "$base_url/$network_ref" >/dev/null || true
}
trap cleanup EXIT

update_body='{"comment":"WAPI workflow temporary network - verified"}'
curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request PUT \
  --data "$update_body" \
  "$base_url/$network_ref?_return_fields=network,comment"`,
    powershell: `$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$NetworkCidr = if ($env:WAPI_NETWORK_CIDR) { $env:WAPI_NETWORK_CIDR } else { '192.0.2.0/24' }
$NetworkView = if ($env:WAPI_NETWORK_VIEW) { $env:WAPI_NETWORK_VIEW } else { 'default' }
$BaseUri = "https://$HostName/wapi/v2.13.7"

$SearchUri = "$BaseUri/network?network=$([uri]::EscapeDataString($NetworkCidr))&network_view=$([uri]::EscapeDataString($NetworkView))&_return_fields=_ref,network,network_view,comment"
Invoke-RestMethod -Method Get -Uri $SearchUri -Credential $Credential -Headers @{ Accept = 'application/json' }

$CreateBody = @{ network = $NetworkCidr; network_view = $NetworkView; comment = 'WAPI workflow temporary network' } | ConvertTo-Json
$Created = Invoke-RestMethod -Method Post -Uri "$BaseUri/network" -Credential $Credential -ContentType 'application/json' -Body $CreateBody
$NetworkRef = if ($Created -is [string]) { $Created } else { $Created._ref }

try {
    $UpdateBody = @{ comment = 'WAPI workflow temporary network - verified' } | ConvertTo-Json
    Invoke-RestMethod -Method Put -Uri "$BaseUri/$NetworkRef?_return_fields=network,comment" -Credential $Credential -ContentType 'application/json' -Body $UpdateBody
}
finally {
    Invoke-RestMethod -Method Delete -Uri "$BaseUri/$NetworkRef" -Credential $Credential | Out-Null
}`,
    go: goNetworkWorkflowSnippet(),
    rust: rustNetworkWorkflowSnippet()
  });
}

function dnsRecordWorkflowExamples() {
  return codeTabs({
    curl: `set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_DNS_NAME"

WAPI_DNS_VIEW="${'${WAPI_DNS_VIEW:-default}'}"
WAPI_RECORD_IPV4="${'${WAPI_RECORD_IPV4:-192.0.2.10}'}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

curl --fail-with-body --show-error --silent --get \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Accept: application/json" \
  --data-urlencode "name=$WAPI_DNS_NAME" \
  --data-urlencode "view=$WAPI_DNS_VIEW" \
  --data-urlencode "_return_fields=_ref,name,ipv4addr,view,comment" \
  "$base_url/record:a"

create_body=$(printf '{"name":"%s","ipv4addr":"%s","view":"%s","ttl":300,"use_ttl":true,"comment":"WAPI workflow temporary A record"}' "$WAPI_DNS_NAME" "$WAPI_RECORD_IPV4" "$WAPI_DNS_VIEW")
created_response=$(curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data "$create_body" \
  "$base_url/record:a")
record_ref=$(printf '%s' "$created_response" | python3 -c 'import json,sys; value=json.load(sys.stdin); print(value if isinstance(value, str) else value["_ref"])')

update_body='{"ttl":600,"use_ttl":true,"comment":"WAPI workflow temporary A record - verified"}'
curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request PUT \
  --data "$update_body" \
  "$base_url/$record_ref?_return_fields=name,ipv4addr,ttl,comment"

curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --request DELETE \
  "$base_url/$record_ref"`,
    python: `${pythonGiftSetup()}
dns_name = os.environ["WAPI_DNS_NAME"]
dns_view = os.environ.get("WAPI_DNS_VIEW", "default")
ipv4addr = os.environ.get("WAPI_RECORD_IPV4", "192.0.2.10")

search = wapi.get(
    "record:a",
    params={"name": dns_name, "view": dns_view, "_return_fields": "_ref,name,ipv4addr,view,comment"},
)
search.raise_for_status()
print("Existing matches:", search.json())

create = wapi.post(
    "record:a",
    json={"name": dns_name, "ipv4addr": ipv4addr, "view": dns_view, "ttl": 300, "use_ttl": True, "comment": "WAPI workflow temporary A record"},
)
create.raise_for_status()
created = create.json()
record_ref = created if isinstance(created, str) else created["_ref"]

try:
    update = wapi.put(
        record_ref,
        params={"_return_fields": "name,ipv4addr,ttl,comment"},
        json={"ttl": 600, "use_ttl": True, "comment": "WAPI workflow temporary A record - verified"},
    )
    update.raise_for_status()
    print("Updated object:", update.json())
finally:
    delete = wapi.delete(record_ref)
    delete.raise_for_status()`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_DNS_NAME"

WAPI_DNS_VIEW="${'${WAPI_DNS_VIEW:-default}'}"
WAPI_RECORD_IPV4="${'${WAPI_RECORD_IPV4:-192.0.2.10}'}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

parse_ref() {
  python3 -c 'import json,sys; value=json.load(sys.stdin); print(value if isinstance(value, str) else value["_ref"])'
}

search_response=$(curl --fail-with-body --show-error --silent --get \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Accept: application/json" \
  --data-urlencode "name=$WAPI_DNS_NAME" \
  --data-urlencode "view=$WAPI_DNS_VIEW" \
  --data-urlencode "_return_fields=_ref,name,ipv4addr,view,comment" \
  "$base_url/record:a")
printf 'Existing matches: %s\n' "$search_response"

create_body=$(printf '{"name":"%s","ipv4addr":"%s","view":"%s","ttl":300,"use_ttl":true,"comment":"WAPI workflow temporary A record"}' "$WAPI_DNS_NAME" "$WAPI_RECORD_IPV4" "$WAPI_DNS_VIEW")
created_response=$(curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$create_body" \
  "$base_url/record:a")
record_ref=$(printf '%s' "$created_response" | parse_ref)

cleanup() {
  curl --fail-with-body --show-error --silent \
    --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
    --request DELETE \
    "$base_url/$record_ref" >/dev/null || true
}
trap cleanup EXIT

update_body='{"ttl":600,"use_ttl":true,"comment":"WAPI workflow temporary A record - verified"}'
curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request PUT \
  --data "$update_body" \
  "$base_url/$record_ref?_return_fields=name,ipv4addr,ttl,comment"`,
    powershell: `$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$DnsName = $env:WAPI_DNS_NAME
$DnsView = if ($env:WAPI_DNS_VIEW) { $env:WAPI_DNS_VIEW } else { 'default' }
$Ipv4Addr = if ($env:WAPI_RECORD_IPV4) { $env:WAPI_RECORD_IPV4 } else { '192.0.2.10' }
$BaseUri = "https://$HostName/wapi/v2.13.7"

$SearchUri = "$BaseUri/record:a?name=$([uri]::EscapeDataString($DnsName))&view=$([uri]::EscapeDataString($DnsView))&_return_fields=_ref,name,ipv4addr,view,comment"
Invoke-RestMethod -Method Get -Uri $SearchUri -Credential $Credential -Headers @{ Accept = 'application/json' }

$CreateBody = @{ name = $DnsName; ipv4addr = $Ipv4Addr; view = $DnsView; ttl = 300; use_ttl = $true; comment = 'WAPI workflow temporary A record' } | ConvertTo-Json
$Created = Invoke-RestMethod -Method Post -Uri "$BaseUri/record:a" -Credential $Credential -ContentType 'application/json' -Body $CreateBody
$RecordRef = if ($Created -is [string]) { $Created } else { $Created._ref }

try {
    $UpdateBody = @{ ttl = 600; use_ttl = $true; comment = 'WAPI workflow temporary A record - verified' } | ConvertTo-Json
    Invoke-RestMethod -Method Put -Uri "$BaseUri/$RecordRef?_return_fields=name,ipv4addr,ttl,comment" -Credential $Credential -ContentType 'application/json' -Body $UpdateBody
}
finally {
    Invoke-RestMethod -Method Delete -Uri "$BaseUri/$RecordRef" -Credential $Credential | Out-Null
}`,
    go: goDnsWorkflowSnippet(),
    rust: rustDnsWorkflowSnippet()
  });
}

function extensibleAttributeWorkflowExamples() {
  return codeTabs({
    curl: `set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_NETWORK_CIDR"

WAPI_NETWORK_VIEW="${'${WAPI_NETWORK_VIEW:-default}'}"
WAPI_EA_VALUE="${'${WAPI_EA_VALUE:-Data Center}'}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

search_response=$(curl --fail-with-body --show-error --silent --get \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Accept: application/json" \
  --data-urlencode "network=$WAPI_NETWORK_CIDR" \
  --data-urlencode "network_view=$WAPI_NETWORK_VIEW" \
  --data-urlencode "_return_fields=_ref,network,extattrs" \
  "$base_url/network")
network_ref=$(printf '%s' "$search_response" | python3 -c 'import json,sys; data=json.load(sys.stdin); print(data[0]["_ref"] if data else "")')
test -n "$network_ref"

curl --fail-with-body --show-error --silent --get \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Accept: application/json" \
  --data-urlencode "*Building:=$WAPI_EA_VALUE" \
  --data-urlencode "_return_fields=network,extattrs" \
  "$base_url/network"

update_body=$(printf '{"extattrs+":{"Building":{"value":"%s"}}}' "$WAPI_EA_VALUE")
curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request PUT \
  --data "$update_body" \
  "$base_url/$network_ref?_return_fields=network,extattrs"

remove_body='{"extattrs-":{"Building":{}}}'
curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request PUT \
  --data "$remove_body" \
  "$base_url/$network_ref?_return_fields=network,extattrs"`,
    python: `${pythonGiftSetup()}
network_cidr = os.environ["WAPI_NETWORK_CIDR"]
network_view = os.environ.get("WAPI_NETWORK_VIEW", "default")
ea_value = os.environ.get("WAPI_EA_VALUE", "Data Center")

search = wapi.get(
    "network",
    params={"network": network_cidr, "network_view": network_view, "_return_fields": "_ref,network,extattrs"},
)
search.raise_for_status()
matches = search.json()
if not matches:
    raise SystemExit("No matching network found")
network_ref = matches[0]["_ref"]

ea_search = wapi.get(
    "network",
    params={"*Building:=" : ea_value, "_return_fields": "network,extattrs"},
)
ea_search.raise_for_status()
print("Networks with Building value:", ea_search.json())

update = wapi.put(
    network_ref,
    params={"_return_fields": "network,extattrs"},
    json={"extattrs+": {"Building": {"value": ea_value}}},
)
update.raise_for_status()
print("Updated extattrs:", update.json())

remove = wapi.put(
    network_ref,
    params={"_return_fields": "network,extattrs"},
    json={"extattrs-": {"Building": {}}},
)
remove.raise_for_status()
print("Removed extattr:", remove.json())`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_NETWORK_CIDR"

WAPI_NETWORK_VIEW="${'${WAPI_NETWORK_VIEW:-default}'}"
WAPI_EA_VALUE="${'${WAPI_EA_VALUE:-Data Center}'}"
base_url="https://$WAPI_HOST/wapi/v2.13.7"

search_response=$(curl --fail-with-body --show-error --silent --get \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Accept: application/json" \
  --data-urlencode "network=$WAPI_NETWORK_CIDR" \
  --data-urlencode "network_view=$WAPI_NETWORK_VIEW" \
  --data-urlencode "_return_fields=_ref,network,extattrs" \
  "$base_url/network")
network_ref=$(printf '%s' "$search_response" | python3 -c 'import json,sys; data=json.load(sys.stdin); print(data[0]["_ref"] if data else "")')
test -n "$network_ref"

curl --fail-with-body --show-error --silent --get \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Accept: application/json" \
  --data-urlencode "*Building:=$WAPI_EA_VALUE" \
  --data-urlencode "_return_fields=network,extattrs" \
  "$base_url/network"

update_body=$(printf '{"extattrs+":{"Building":{"value":"%s"}}}' "$WAPI_EA_VALUE")
curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request PUT \
  --data "$update_body" \
  "$base_url/$network_ref?_return_fields=network,extattrs"

remove_body='{"extattrs-":{"Building":{}}}'
curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request PUT \
  --data "$remove_body" \
  "$base_url/$network_ref?_return_fields=network,extattrs"`,
    powershell: `$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$NetworkCidr = $env:WAPI_NETWORK_CIDR
$NetworkView = if ($env:WAPI_NETWORK_VIEW) { $env:WAPI_NETWORK_VIEW } else { 'default' }
$EaValue = if ($env:WAPI_EA_VALUE) { $env:WAPI_EA_VALUE } else { 'Data Center' }
$BaseUri = "https://$HostName/wapi/v2.13.7"

$SearchUri = "$BaseUri/network?network=$([uri]::EscapeDataString($NetworkCidr))&network_view=$([uri]::EscapeDataString($NetworkView))&_return_fields=_ref,network,extattrs"
$Matches = Invoke-RestMethod -Method Get -Uri $SearchUri -Credential $Credential -Headers @{ Accept = 'application/json' }
if (-not $Matches) { throw 'No matching network found' }
$NetworkRef = $Matches[0]._ref

$EaSearchUri = "$BaseUri/network?*Building:=$([uri]::EscapeDataString($EaValue))&_return_fields=network,extattrs"
Invoke-RestMethod -Method Get -Uri $EaSearchUri -Credential $Credential -Headers @{ Accept = 'application/json' }

$UpdateBody = @{ 'extattrs+' = @{ Building = @{ value = $EaValue } } } | ConvertTo-Json -Depth 5
Invoke-RestMethod -Method Put -Uri "$BaseUri/$NetworkRef?_return_fields=network,extattrs" -Credential $Credential -ContentType 'application/json' -Body $UpdateBody

$RemoveBody = @{ 'extattrs-' = @{ Building = @{} } } | ConvertTo-Json -Depth 5
Invoke-RestMethod -Method Put -Uri "$BaseUri/$NetworkRef?_return_fields=network,extattrs" -Credential $Credential -ContentType 'application/json' -Body $RemoveBody`,
    go: goExtensibleAttributeWorkflowSnippet(),
    rust: rustExtensibleAttributeWorkflowSnippet()
  });
}

function requestBodyWorkflowExamples() {
  const body = `[
  {
    "method": "STATE:ASSIGN",
    "data": {
      "host_name": "wapi-workflow.example.com"
    }
  },
  {
    "method": "GET",
    "object": "record:host",
    "data": {
      "name": "##STATE:host_name:##"
    },
    "args": {
      "_return_fields": "_ref,name,comment"
    },
    "assign_state": {
      "host_ref": "_ref"
    },
    "enable_substitution": true,
    "discard": true
  },
  {
    "method": "PUT",
    "object": "##STATE:host_ref:##",
    "data": {
      "comment": "Updated by WAPI batch workflow"
    },
    "args": {
      "_return_fields": "comment"
    },
    "assign_state": {
      "updated_comment": "comment"
    },
    "enable_substitution": true,
    "discard": true
  },
  {
    "method": "STATE:DISPLAY"
  }
]`;
  const shellBody = body.replace(/"wapi-workflow\.example\.com"/g, '"$WAPI_HOST_RECORD_NAME"');
  const pythonBody = body.replace(/"wapi-workflow\.example\.com"/g, 'os.environ["WAPI_HOST_RECORD_NAME"]').replace(/true/g, "True");
  return codeTabs({
    curl: `set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_HOST_RECORD_NAME"

payload=$(cat <<JSON
${shellBody}
JSON
)

curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --header "Accept: application/json" \
  --request POST \
  --data "$payload" \
  "https://$WAPI_HOST/wapi/v2.13.7/request"`,
    python: `${pythonGiftSetup()}
payload = ${pythonBody}

response = wapi.post("request", json=payload)
response.raise_for_status()
print(response.json())`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_HOST_RECORD_NAME"

payload=$(cat <<JSON
${shellBody}
JSON
)

curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$payload" \
  "https://$WAPI_HOST/wapi/v2.13.7/request"`,
    powershell: `$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$HostRecordName = $env:WAPI_HOST_RECORD_NAME

$Body = @'
${body}
'@ -replace 'wapi-workflow.example.com', $HostRecordName

Invoke-RestMethod -Method Post -Uri "https://$HostName/wapi/v2.13.7/request" -Credential $Credential -ContentType 'application/json' -Body $Body`,
    go: goRequestBodyWorkflowSnippet(),
    rust: rustRequestBodyWorkflowSnippet()
  });
}

function readOnlyObjectWorkflowExamples(objectName, returnFields) {
  const encodedFields = encodeURIComponent(returnFields);
  return codeTabs({
    curl: `set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

curl --fail-with-body --show-error --silent --get \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Accept: application/json" \
  --data-urlencode "_return_fields=${returnFields}" \
  --data-urlencode "_max_results=10" \
  "https://$WAPI_HOST/wapi/v2.13.7/${objectName}"`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Accept: application/json" \
  "$base_url/${objectName}?_return_fields=${encodedFields}&_max_results=10"`,
    python: pythonReadSnippet(objectName, returnFields, 10),
    powershell: `$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$Uri = "https://$HostName/wapi/v2.13.7/${objectName}?_return_fields=${encodedFields}&_max_results=10"
Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' }`,
    go: goReadSnippet(`/wapi/v2.13.7/${objectName}`, returnFields),
    rust: rustReadSnippet(`/wapi/v2.13.7/${objectName}`, returnFields)
  });
}

function fileUploadWorkflowExamples() {
  return codeTabs({
    curl: `set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_UPLOAD_FILE"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
upload_filename=$(basename "$WAPI_UPLOAD_FILE")
init_body=$(printf '{"filename":"%s"}' "$upload_filename")
init_response=$(curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$init_body" \
  "$base_url/fileop?_function=uploadinit")

upload_url=$(printf '%s' "$init_response" | python3 -c 'import json,sys; print(json.load(sys.stdin)["url"])')
token=$(printf '%s' "$init_response" | python3 -c 'import json,sys; print(json.load(sys.stdin)["token"])')
curl --fail-with-body --show-error --silent --request POST --form "file=@$WAPI_UPLOAD_FILE" "$upload_url"

finalize_body=$(printf '{"token":"%s","action":"TEST","operation":"REPLACE","doimport":false}' "$token")
# Example finalization for CSV dry-run import. Use the purpose-specific upload function for your file type.
curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$finalize_body" \
  "$base_url/fileop?_function=csv_import"`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"
: "$WAPI_UPLOAD_FILE"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
upload_filename=$(basename "$WAPI_UPLOAD_FILE")
init_body=$(printf '{"filename":"%s"}' "$upload_filename")
init_response=$(curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$init_body" \
  "$base_url/fileop?_function=uploadinit")

read_upload_field() {
  python3 -c 'import json,sys; print(json.load(sys.stdin)[sys.argv[1]])' "$1"
}

upload_url=$(printf '%s' "$init_response" | read_upload_field url)
token=$(printf '%s' "$init_response" | read_upload_field token)
curl --fail-with-body --show-error --silent --request POST --form "file=@$WAPI_UPLOAD_FILE" "$upload_url"

finalize_body=$(printf '{"token":"%s","action":"TEST","operation":"REPLACE","doimport":false}' "$token")
curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request POST \
  --data "$finalize_body" \
  "$base_url/fileop?_function=csv_import"`,
    python: `${pythonGiftSetup()}
# file_upload wraps uploadinit, upload transfer, and token retrieval.
token = wapi.file_upload(os.environ["WAPI_UPLOAD_FILE"])
if not token:
    raise SystemExit("File upload did not return a token")

# Example finalization for CSV dry-run import. Use the purpose-specific upload
# function for your file type.
finalize = wapi.post(
    "fileop",
    params={"_function": "csv_import"},
    json={"token": token, "action": "TEST", "operation": "REPLACE", "doimport": False},
)
finalize.raise_for_status()
print(finalize.json())`,
    powershell: `$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$UploadFile = $env:WAPI_UPLOAD_FILE
$BaseUri = "https://$HostName/wapi/v2.13.7"

$InitBody = @{ filename = [IO.Path]::GetFileName($UploadFile) } | ConvertTo-Json
$Init = Invoke-RestMethod -Method Post -Uri "$BaseUri/fileop?_function=uploadinit" -Credential $Credential -ContentType 'application/json' -Body $InitBody
Invoke-RestMethod -Method Post -Uri $Init.url -Form @{ file = Get-Item $UploadFile }

$FinalizeBody = @{ token = $Init.token; action = 'TEST'; operation = 'REPLACE'; doimport = $false } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "$BaseUri/fileop?_function=csv_import" -Credential $Credential -ContentType 'application/json' -Body $FinalizeBody`,
    go: goClientLimitationSnippet("fileop uploadinit and upload finalization workflow"),
    rust: `use reqwest::blocking::Client;
use serde_json::json;
use std::env;
use std::path::Path;
use std::time::Duration;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let host = env::var("WAPI_HOST")?;
    let username = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    let upload_file = env::var("WAPI_UPLOAD_FILE")?;
    let filename = Path::new(&upload_file).file_name().and_then(|v| v.to_str()).unwrap_or("import_file");

    let client = Client::builder().timeout(Duration::from_secs(30)).build()?;
    let upload: serde_json::Value = client
        .post(format!("https://{}/wapi/v2.13.7/fileop", host))
        .basic_auth(username, Some(password))
        .query(&[("_function", "uploadinit")])
        .json(&json!({"filename": filename}))
        .send()?
        .error_for_status()?
        .json()?;
    println!("Upload URL: {}", upload["url"]);
    println!("Finalize with token: {}", upload["token"]);
    Ok(())
}`
  });
}

function memberDeploymentWorkflowExamples() {
  return codeTabs({
    curl: `set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
curl --fail-with-body --show-error --silent --get \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Accept: application/json" \
  --data-urlencode "_return_fields=_ref,host_name,config_addr_type,service_status" \
  --data-urlencode "_max_results=10" \
  "$base_url/member"

curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request POST \
  --data '{"service":"ALL"}' \
  "$base_url/grid?_function=requestrestartservicestatus"

curl --fail-with-body --show-error --silent --get \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --data-urlencode "_return_fields=_ref,member,service,status" \
  "$base_url/restartservicestatus"`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
curl --fail-with-body --show-error --silent --get \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Accept: application/json" \
  --data-urlencode "_return_fields=_ref,host_name,service_status" \
  --data-urlencode "_max_results=10" \
  "$base_url/member"

curl --fail-with-body --show-error --silent \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --header "Content-Type: application/json" \
  --request POST \
  --data '{"service":"ALL"}' \
  "$base_url/grid?_function=requestrestartservicestatus"

curl --fail-with-body --show-error --silent --get \
  --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
  --data-urlencode "_return_fields=_ref,member,service,status" \
  "$base_url/restartservicestatus"`,
    python: `${pythonGiftSetup()}
members = wapi.get(
    "member",
    params={"_return_fields": "_ref,host_name,service_status", "_max_results": 10},
)
members.raise_for_status()
print(members.json())

status_request = wapi.post(
    "grid",
    params={"_function": "requestrestartservicestatus"},
    json={"service": "ALL"},
)
status_request.raise_for_status()
print(status_request.json())

status = wapi.get(
    "restartservicestatus",
    params={"_return_fields": "_ref,member,service,status"},
)
status.raise_for_status()
print(status.json())`,
    powershell: `$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$BaseUri = "https://$HostName/wapi/v2.13.7"

Invoke-RestMethod -Method Get -Uri "$BaseUri/member?_return_fields=_ref,host_name,service_status&_max_results=10" -Credential $Credential
$Body = @{ service = 'ALL' } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "$BaseUri/grid?_function=requestrestartservicestatus" -Credential $Credential -ContentType 'application/json' -Body $Body
Invoke-RestMethod -Method Get -Uri "$BaseUri/restartservicestatus?_return_fields=_ref,member,service,status" -Credential $Credential`,
    go: goReadSnippet("/wapi/v2.13.7/restartservicestatus", "_ref,member,service,status"),
    rust: rustReadSnippet("/wapi/v2.13.7/restartservicestatus", "_ref,member,service,status")
  });
}

function forwardingWorkflowExamples() {
  return readOnlyObjectWorkflowExamples("zone_forward", "_ref,fqdn,view,forward_to,forwarders_only,ns_group");
}

function rpzWorkflowExamples() {
  return readOnlyObjectWorkflowExamples("zone_rp", "_ref,fqdn,view,rpz_policy,substitute_name,ns_group");
}

function securityRulesWorkflowExamples() {
  return readOnlyObjectWorkflowExamples("threatprotection:ruleset", "_ref,name,comment,is_factory_reset_enabled");
}

function statisticsPollingWorkflowExamples() {
  return codeTabs({
    curl: `set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
for object in dhcp:statistics ipam:statistics threatprotection:statistics; do
  curl --fail-with-body --show-error --silent --get \
    --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
    --header "Accept: application/json" \
    --data-urlencode "_max_results=10" \
    "$base_url/$object"
done`,
    bash: `#!/usr/bin/env bash
set -euo pipefail

: "$WAPI_HOST"
: "$WAPI_USERNAME"
: "$WAPI_PASSWORD"

base_url="https://$WAPI_HOST/wapi/v2.13.7"
for object in dhcp:statistics ipam:statistics threatprotection:statistics; do
  printf 'Polling %s\n' "$object"
  curl --fail-with-body --show-error --silent --get \
    --user "$WAPI_USERNAME:$WAPI_PASSWORD" \
    --header "Accept: application/json" \
    --data-urlencode "_max_results=10" \
    "$base_url/$object"
done`,
    python: `${pythonGiftSetup()}
for object_name in ["dhcp:statistics", "ipam:statistics", "threatprotection:statistics"]:
    response = wapi.get(object_name, params={"_max_results": 10})
    response.raise_for_status()
    print(object_name, response.json())`,
    powershell: `$HostName = $env:WAPI_HOST
$Password = ConvertTo-SecureString $env:WAPI_PASSWORD -AsPlainText -Force
$Credential = [pscredential]::new($env:WAPI_USERNAME, $Password)
$BaseUri = "https://$HostName/wapi/v2.13.7"

foreach ($ObjectName in @('dhcp:statistics', 'ipam:statistics', 'threatprotection:statistics')) {
    Invoke-RestMethod -Method Get -Uri "$BaseUri/$ObjectName?_max_results=10" -Credential $Credential -Headers @{ Accept = 'application/json' }
}`,
    go: goReadSnippet("/wapi/v2.13.7/dhcp:statistics", "_ref"),
    rust: rustReadSnippet("/wapi/v2.13.7/dhcp:statistics", "_ref")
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
    python: `${pythonGiftSetup()}
response = wapi.get(
    "db_objects",
    params={"exclude_deleted": "false", "_return_fields": "${fields}", "_max_results": 25},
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

Invoke-RestMethod -Method Get -Uri $Uri -Credential $Credential -Headers @{ Accept = 'application/json' }`,
    go: goReadSnippet(endpoint, fields),
    rust: rustReadSnippet(endpoint, fields)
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
  if (!rows.length) {
    return `## Endpoints

The legacy reference does not document standard REST operations for this object. Use the object-specific Function Calls section or the parent-object response that returns this object.`;
  }
  return `## Endpoints

| Method | URL | Behavior |
|---|---|---|
${rows.join("\n")}

Collection URLs target the object type. Reference URLs target a specific object reference value returned by WAPI. Unsupported operations are omitted from this table.`;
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

function renderFieldSection(fields, objectName, support, mode, title, emptyMessage) {
  const sectionFields = fields.filter((field) => field.mode === mode);
  if (!sectionFields.length) return `## ${title}\n\n${emptyMessage}`;
  const rows = sectionFields.map((field) => `| [\`${field.name}\`](#${field.anchor}) | ${markdownTableCell(field.type)} | ${field.required ? "Required" : mode === "search-only" ? "Search-only" : mode === "delete-argument" ? "Delete argument" : "Optional/conditional"} | ${field.readable ? "Yes" : "No"} | ${field.writable || field.updateable ? "Yes" : "No"} | ${field.searchable ? "Yes" : "No"} |`).join("\n");
  const details = sectionFields.map((field) => {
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
| Type | ${markdownTableCell(field.type)} |
| Create status | ${field.required ? "Required on create" : field.createHtml ? "See create notes" : "Optional or conditional when writable"} |
| Readable | ${field.readable ? "Yes" : "No"} |
| Writable on update | ${field.writable || field.updateable ? "Yes, when operation restrictions allow it" : "No"} |
| Searchable | ${field.searchable ? "Yes" : "No"} |
${field.defaultValue ? `| Default | ${field.defaultValue} |\n` : ""}

${field.createHtml ? `<div class="field-notes"><strong>Create/default notes:</strong>\n\n${field.createHtml}</div>` : ""}

${field.searchHtml ? `<div class="field-notes"><strong>Search notes:</strong>\n\n${field.searchHtml}</div>` : ""}

${field.notesHtml ? `<div class="field-notes"><strong>Additional notes:</strong>\n\n${field.notesHtml}</div>` : ""}

#### ${field.name} examples

${fieldExample(field, objectName, support)}

</section>`;
  }).join("\n\n");
  return `## ${title}

Every documented legacy ${mode === "field" ? "field" : mode === "search-only" ? "search-only field" : "delete argument"} is listed below with a stable deep link, operational status, and at least one field-level example. Read-only, search-only, and delete-argument distinctions are preserved from the legacy reference.

| Field | Type | Create | Readable | Writable on update | Searchable |
|---|---|---|---|---|---|
${rows}

${details}`;
}

function renderFields(fields, objectName, support) {
  return renderFieldSection(fields, objectName, support, "field", "Fields", "The legacy reference does not document object member fields for this object.");
}

function renderSearchOnlyFields(fields, objectName, support) {
  if (!fields.some((field) => field.mode === "search-only")) return "";
  return renderFieldSection(fields, objectName, support, "search-only", "Search-only fields", "The legacy reference does not document search-only fields for this object.");
}

function renderDeleteArguments(fields, objectName, support) {
  if (!fields.some((field) => field.mode === "delete-argument")) return "";
  return renderFieldSection(fields, objectName, support, "delete-argument", "Delete arguments", "The legacy reference does not document delete arguments for this object.");
}

function demoteHeading(markdown) {
  return markdown.replace(/^## /m, "### ");
}

function successResponseSection(objectName, support, fields) {
  if (support.requestPost) {
    return `## Success response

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
    return `## Success response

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
  const operations = [];
  if (support.collectionGet) operations.push("Successful collection GET requests return matching objects.");
  if (support.create) operations.push("Successful create operations commonly return an object reference string unless return-field options request an object.");
  if (support.update) operations.push("Successful update operations commonly return an object reference string unless return-field options request an object.");
  if (support.delete) operations.push("Successful delete operations commonly return the deleted object reference string.");
  return `## Success response

${operations.join(" ")}

\`\`\`json
[
  ${sampleBody}
]
\`\`\``;
}

function objectReferenceHandlingSection(support) {
  if (!support.referenceGet && !support.update && !support.delete) {
    return `## Object reference handling

The legacy reference does not support standard object-reference read, update, or delete operations for this object. Use the documented collection query, search-only, or request-body behavior instead.`;
  }
  return `## Object reference handling

Object references are installation-specific. Search first, store the returned \`_ref\`, and use that value for read, update, or delete operations where those methods are documented above.`;
}

function pythonLibrariesGuide() {
  return `
Python automation can call WAPI directly with an HTTP client or through a Python library that wraps common connection and object workflows. The libraries below are commonly visible in public Infoblox-related repositories, but this page does not classify either project as officially supported unless the linked repository explicitly states that status.

Use the WAPI reference pages in this documentation set as the source of truth for object names, fields, method support, and function-call behavior. Use each library's repository for library-specific installation, compatibility, and maintenance details.

## Overview

| Library | Evidence-based description | Primary API surface | Source |
|---|---|---|---|
| \`infoblox-client\` | Infoblox open-source NIOS WAPI client. The repository describes it as a "Client for interacting with Infoblox NIOS over WAPI." | Low-level connector methods and higher-level object classes. | [infoblox-client](https://github.com/infobloxopen/infoblox-client) |
| \`ibx-sdk\` | Infoblox Professional Services SDK/utility. The repository is under \`Infoblox-PS\`, includes Professional Services branding, and describes a Python wrapper for Infoblox NIOS WAPI plus tools and scripts. | \`Gift\` session object, WAPI helper methods, and NIOS command-line tools. | [ibx-sdk](https://github.com/Infoblox-PS/ibx-sdk) |

## infoblox-client

\`infoblox-client\` provides a lower-level \`Connector\` interface and higher-level object classes for NIOS WAPI. The repository README shows object retrieval with \`get_object\`, object creation through classes such as \`objects.Network.create\`, and CRUD-style object methods such as \`create\`, \`search\`, \`search_all\`, \`update\`, and \`delete\`.

The project is distributed on PyPI as \`infoblox-client\`. The repository shows release \`v0.6.2\` and setup metadata classifies the development status as alpha. Confirm current version and compatibility in the repository before starting a new integration.

### infoblox-client installation

\`\`\`bash
python -m pip install infoblox-client
\`\`\`

### infoblox-client authentication

The connector accepts Basic authentication with \`username\` and \`password\`, or certificate authentication with \`cert\` and \`key\`. Use environment variables or a secret manager for credentials. This documentation set keeps executable Python examples on \`ibx-sdk\`, so use the repository README if you need runnable \`infoblox-client\` syntax.

### infoblox-client basic usage

Use \`get_object\` with a WAPI object type and optional search arguments. WAPI collection searches return a list of matching objects. For executable examples in this site, use the \`ibx-sdk\` examples below.

### infoblox-client common operations

Create operations target an object collection. Update and delete operations target the object reference returned by a previous search or create call.

### infoblox-client error handling

The connector raises library exceptions for common WAPI failures and wraps request timeout/connection errors. This page does not include executable \`infoblox-client\` Python blocks; see the project README for its exception classes and handling patterns.

### infoblox-client TLS guidance

The connector supports \`ssl_verify\`, which may be a Boolean or CA bundle path depending on the runtime configuration. Prefer a trusted CA bundle or operating-system trust store. Disable certificate verification only for short-lived troubleshooting in a controlled environment.

The connector also includes \`silent_ssl_warnings\`; avoid suppressing TLS warnings unless you have a separate control that confirms certificate trust.

### infoblox-client limitations

- The setup metadata reviewed for \`infoblox-client\` classifies the project as alpha.
- The README states broad NIOS object support for release \`0.6.2\`, but object behavior is still governed by the WAPI version and the appliance configuration.
- Regular-expression search is documented as supported only by the low-level API in the README.
- Confirm current maintenance, supported Python versions, and open issues in the repository before committing to a production integration.

## ibx-sdk

\`ibx-sdk\` provides the \`Gift\` class for NIOS WAPI connections, request helpers, file/service utilities, logging helpers, and command-line tools. The repository documentation shows \`get\`, \`getone\`, \`post\`, \`put\`, and \`delete\` workflows. The project metadata requires Python 3.10 or later and uses \`httpx\`.

### ibx-sdk installation

\`\`\`bash
python -m pip install ibx-sdk
\`\`\`

### ibx-sdk authentication

Instantiate \`Gift\` with a Grid Manager host, WAPI version, TLS setting, and timeout. Then call \`connect\` with Basic authentication credentials or a client certificate.

\`\`\`python
import os

from ibx_sdk.nios.gift import Gift

# ssl_verify can be True, False, or a CA bundle path. Prefer a CA bundle
# or trusted system certificates for production automation.
wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])
\`\`\`

### ibx-sdk basic usage

\`get\` returns an \`httpx.Response\`. Use \`raise_for_status\` to treat non-2xx responses as failures, then parse JSON from the response.

\`\`\`python
import os

from ibx_sdk.nios.gift import Gift

wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

# Query the network collection and request only fields used by this script.
response = wapi.get(
    "network",
    params={
        "network": os.environ.get("WAPI_NETWORK_CIDR", "192.0.2.0/24"),
        "network_view": os.environ.get("WAPI_NETWORK_VIEW", "default"),
        "_return_fields": "_ref,network,network_view,comment",
    },
)
response.raise_for_status()
print(response.json())
\`\`\`

### ibx-sdk common operations

Use \`post\` to create objects on a collection endpoint. Use \`getone\` when an update or delete workflow needs exactly one object reference.

\`\`\`python
import os

from ibx_sdk.nios.gift import Gift

wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

network_cidr = os.environ.get("WAPI_NETWORK_CIDR", "192.0.2.0/24")
network_view = os.environ.get("WAPI_NETWORK_VIEW", "default")

create_response = wapi.post(
    "network",
    json={
        "network": network_cidr,
        "network_view": network_view,
        "comment": "Temporary WAPI example network",
    },
)
create_response.raise_for_status()
network_ref = create_response.json()

try:
    update_response = wapi.put(
        network_ref,
        json={"comment": "Temporary WAPI example network - verified"},
    )
    update_response.raise_for_status()
finally:
    delete_response = wapi.delete(network_ref)
    delete_response.raise_for_status()
\`\`\`

### ibx-sdk file upload

Use \`file_upload\` when a WAPI workflow needs staged file upload. It wraps \`fileop?_function=uploadinit\`, posts the file to the returned upload URL, and returns the upload token. Call the purpose-specific finalization function with that token.

\`\`\`python
import os

from ibx_sdk.nios.gift import Gift

wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

token = wapi.file_upload(os.environ["WAPI_UPLOAD_FILE"])
if not token:
    raise SystemExit("File upload did not return a token")

finalize = wapi.post(
    "fileop",
    params={"_function": "csv_import"},
    json={"token": token, "action": "TEST", "operation": "REPLACE", "doimport": False},
)
finalize.raise_for_status()
print(finalize.json())
\`\`\`

### ibx-sdk error handling

\`Gift\` wraps connection and request setup failures in \`WapiRequestException\`. Because common methods return \`httpx.Response\`, code that calls \`raise_for_status\` should also handle \`httpx.HTTPStatusError\`.

\`\`\`python
import os

import httpx

from ibx_sdk.nios.exceptions import WapiRequestException
from ibx_sdk.nios.gift import Gift

wapi = Gift(
    grid_mgr=os.environ["WAPI_HOST"],
    wapi_ver=os.environ.get("WAPI_VERSION", "2.13.7"),
    ssl_verify=os.environ.get("WAPI_CA_BUNDLE", True),
    timeout=30,
)
wapi.connect(username=os.environ["WAPI_USERNAME"], password=os.environ["WAPI_PASSWORD"])

try:
    response = wapi.get("network", params={"network": "192.0.2.0/24"})
    response.raise_for_status()
except WapiRequestException as exc:
    raise SystemExit(f"WAPI request setup failed: {exc}") from exc
except httpx.HTTPStatusError as exc:
    raise SystemExit(f"WAPI returned HTTP {exc.response.status_code}: {exc.response.text}") from exc
except httpx.TimeoutException as exc:
    raise SystemExit("WAPI request timed out") from exc
\`\`\`

### ibx-sdk TLS guidance

\`Gift\` accepts \`ssl_verify\` as a Boolean or CA bundle path and builds an \`httpx\` TLS context from that value. Prefer certificate verification with a trusted CA bundle. Use \`ssl_verify=False\` only for short-lived troubleshooting in a controlled environment.

### ibx-sdk limitations

- The reviewed documentation focuses on NIOS WAPI and related utilities; verify coverage for any non-NIOS Infoblox API before using it.
- Common request helpers return \`httpx.Response\`, so callers are responsible for calling \`raise_for_status\` or checking \`status_code\` where needed.
- The project requires Python 3.10 or later according to its project metadata.
- Confirm current maintenance, releases, and open issues in the repository before adopting it for production automation.

## Library comparison

| Area | \`infoblox-client\` | \`ibx-sdk\` |
|---|---|---|
| Intended use | NIOS WAPI client with connector and object abstractions. | Professional Services SDK/utility with WAPI helpers and operational tools. |
| API coverage | README states NIOS object support in release \`0.6.2\`; verify object behavior against WAPI docs and appliance version. | Documentation focuses on NIOS WAPI requests, file operations, service operations, and tools. |
| Abstraction level | Offers both low-level connector methods and higher-level object classes. | Exposes a session-like \`Gift\` object around \`httpx\` plus utility mixins and scripts. |
| Authentication | Basic auth or certificate auth through connector options. | Basic auth or certificate auth through \`Gift.connect\`. |
| Error behavior | Raises custom Infoblox exceptions for WAPI, auth, timeout, create, update, delete, and function failures. | Raises \`WapiRequestException\` for wrapped request failures; returned \`httpx.Response\` objects may also raise \`httpx\` exceptions. |
| TLS behavior | \`ssl_verify\` and \`silent_ssl_warnings\` options. | \`ssl_verify\` Boolean or CA bundle path. |
| Logging/debugging | Uses Python logging and has \`log_api_calls_as_info\`. | Documents \`ibx_logger\` helpers and uses Python logging internally. |
| Maintenance evidence | GitHub release \`v0.6.2\` shown in Dec 2024; setup metadata says alpha. | GitHub release \`v0.8.1\` shown in Apr 2026; repository contains MkDocs documentation and tools. |
| Best fit | Choose when you want a NIOS WAPI-focused client with object abstractions. | Choose when you want the Professional Services SDK utilities, \`httpx\` response handling, or included NIOS tools. |

If a requirement cannot be verified in the repository documentation or implementation, treat it as unconfirmed and test it against a non-production Grid before relying on it.`;
}

function niosGoClientGuide() {
  return `
Go automation examples in this documentation use [infoblox-go-client/v2](https://github.com/infobloxopen/infoblox-go-client), the maintained Go client module for NIOS WAPI automation. The examples below show the generic connector pattern used across generated object pages.

Use the WAPI reference pages in this documentation set as the source of truth for WAPI object names, fields, method support, and function-call behavior. Use the Go client repository for client-specific installation, compatibility, release, and issue tracking.

## Overview

| Area | Verified repository evidence |
|---|---|
| Module | \`github.com/infobloxopen/infoblox-go-client/v2\` |
| Reviewed release | \`v2.12.0\` |
| Current Go requirement | \`Go >=1.25.8\` from the reviewed module \`go.mod\`. |
| Authentication | Basic authentication through \`ibclient.AuthConfig\`. |
| Configuration | \`ibclient.HostConfig\`, \`ibclient.AuthConfig\`, \`ibclient.NewTransportConfig\`, \`ibclient.WapiRequestBuilder\`, and \`ibclient.WapiHttpRequestor\`. |
| API shape | Typed \`ObjectManager\` helpers for common NIOS objects plus generic \`Connector\` CRUD methods for \`IBObject\` implementations. |

## Version compatibility

This documentation set targets WAPI \`v2.13.7\`. The reviewed \`infoblox-go-client/v2\` module release is \`v2.12.0\`; verify the selected client release against your appliance and WAPI version before production use.

## Installation

~~~bash
go get github.com/infobloxopen/infoblox-go-client/v2@v2.12.0
~~~

## Authentication and configuration

Read credentials from environment variables or a secret manager instead of hard-coding them. Generated examples use \`WAPI_HOST\`, \`WAPI_USERNAME\`, \`WAPI_PASSWORD\`, optional \`WAPI_VERSION\`, optional \`WAPI_PORT\`, optional \`WAPI_SCHEME\`, and optional \`WAPI_SSL_VERIFY\`.

~~~go
package main

import (
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" {
        return value
    }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{
        Scheme:  envDefault("WAPI_SCHEME", "https"),
        Host:    os.Getenv("WAPI_HOST"),
        Version: envDefault("WAPI_VERSION", "2.13.7"),
        Port:    envDefault("WAPI_PORT", "443"),
    }
    authConfig := ibclient.AuthConfig{
        Username: os.Getenv("WAPI_USERNAME"),
        Password: os.Getenv("WAPI_PASSWORD"),
    }
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}
~~~

## Generic object example

The generic connector methods accept values that implement \`ibclient.IBObject\`. Generated examples use a small local implementation so object names and payloads stay aligned with the WAPI reference pages.

~~~go
package main

import (
    "encoding/json"
    "fmt"
    "os"
    "strings"

    ibclient "github.com/infobloxopen/infoblox-go-client/v2"
)

type wapiObject struct {
    objectType   string
    returnFields []string
    eaSearch     ibclient.EASearch
    payload      map[string]interface{}
}

func (obj *wapiObject) ObjectType() string { return obj.objectType }
func (obj *wapiObject) ReturnFields() []string { return obj.returnFields }
func (obj *wapiObject) EaSearch() ibclient.EASearch { return obj.eaSearch }
func (obj *wapiObject) SetReturnFields(fields []string) { obj.returnFields = fields }
func (obj *wapiObject) MarshalJSON() ([]byte, error) { return json.Marshal(obj.payload) }

func envDefault(name, fallback string) string {
    if value := strings.TrimSpace(os.Getenv(name)); value != "" { return value }
    return fallback
}

func newConnector() (*ibclient.Connector, error) {
    hostConfig := ibclient.HostConfig{Scheme: envDefault("WAPI_SCHEME", "https"), Host: os.Getenv("WAPI_HOST"), Version: envDefault("WAPI_VERSION", "2.13.7"), Port: envDefault("WAPI_PORT", "443")}
    authConfig := ibclient.AuthConfig{Username: os.Getenv("WAPI_USERNAME"), Password: os.Getenv("WAPI_PASSWORD")}
    transportConfig := ibclient.NewTransportConfig(envDefault("WAPI_SSL_VERIFY", "true"), 30, 10)
    return ibclient.NewConnector(hostConfig, authConfig, transportConfig, &ibclient.WapiRequestBuilder{}, &ibclient.WapiHttpRequestor{})
}

func main() {
    conn, err := newConnector()
    if err != nil { panic(err) }
    defer conn.Logout()

    object := &wapiObject{objectType: "record:a", returnFields: []string{"name", "ipv4addr", "view"}}
    query := ibclient.NewQueryParams(false, map[string]string{"_max_results": "25"})

    var result []map[string]interface{}
    if err := conn.GetObject(object, "", query, &result); err != nil { panic(err) }
    fmt.Printf("%+v\\n", result)
}
~~~

## Limitations

- This page is based on repository evidence and compile checks, not a live compatibility certification.
- The generic connector covers object CRUD paths; function calls that require \`?_function=...\`, multipart uploads, and some workflow-specific operations remain documented in other executable languages unless a verified v2-client helper exists.
- Confirm the current release, WAPI compatibility, TLS behavior, and open issues before using the client in production.

Related references: [Methods](/getting-started/methods/), [DNS Record Workflow](/workflows/dns-records/), [record:a](/reference/objects/record-a/), and [OpenAPI Explorer](/openapi/).`;
  return `
Go automation can call WAPI directly with the standard library HTTP client or through the generated Infoblox NIOS Go client. This page summarizes the public repository evidence for [infoblox-nios-go-client](https://github.com/infobloxopen/infoblox-nios-go-client) and shows conservative usage patterns.

Use the WAPI reference pages in this documentation set as the source of truth for WAPI object names, fields, method support, and function-call behavior. Use the Go client repository for client-specific installation, compatibility, generated package coverage, releases, and issue tracking.

## Overview

| Area | Verified repository evidence |
|---|---|
| Module | \`github.com/infobloxopen/infoblox-nios-go-client\` |
| Generation model | Generated with OpenAPI Generator. |
| Current Go requirement | \`Go >=1.25.1\` in the repository README and \`go 1.25.1\` in \`go.mod\`. |
| Authentication | Basic authentication through \`option.WithNIOSUsername\` and \`option.WithNIOSPassword\`; certificate paths are also read from environment variables in the internal client. |
| Configuration | Variadic \`option.ClientOption\` values such as \`WithNIOSHostUrl\`, \`WithNIOSUsername\`, \`WithNIOSPassword\`, \`WithHTTPClient\`, \`WithClientName\`, \`WithDebug\`, and \`WithProxyURL\`. |
| API shape | Aggregated \`client.NewAPIClient\` plus package-specific clients such as \`dns.NewAPIClient\` and \`ipam.NewAPIClient\`. |

## Version compatibility

The repository README currently lists this compatibility matrix:

| Client version | Go version | NIOS version | WAPI version |
|---|---|---|---|
| \`0.2.1\`, \`0.2.0\` | \`>= 1.25.1\` | 9.1.0 or higher | \`v2.14\` |
| \`0.1.2\`, \`0.1.1\`, \`0.1.0\`, \`0.0.1\` | \`>= 1.25.1\` | 9.0.6 or higher | \`v2.13.6\` |

This documentation set targets WAPI \`v2.13.7\`. The current Go client source reviewed for this page includes generated package base paths for WAPI \`v2.13.6\`, while newer client releases in the README target WAPI \`v2.14\`. Treat the older Go 1.18 guidance as stale and verify the client version against your appliance before adopting it.

## Installation

~~~bash
go get github.com/infobloxopen/infoblox-nios-go-client
~~~

## Authentication and configuration

Read credentials from environment variables or a secret manager instead of hard-coding them. The public option package is at \`github.com/infobloxopen/infoblox-nios-go-client/option\`.

~~~go
package main

import (
    "os"

    niosclient "github.com/infobloxopen/infoblox-nios-go-client/client"
    "github.com/infobloxopen/infoblox-nios-go-client/option"
)

func newClient() *niosclient.APIClient {
    return niosclient.NewAPIClient(
        option.WithNIOSHostUrl(os.Getenv("NIOS_HOST_URL")),
        option.WithNIOSUsername(os.Getenv("NIOS_USERNAME")),
        option.WithNIOSPassword(os.Getenv("NIOS_PASSWORD")),
        option.WithClientName("wapi-docs-example"),
    )
}
~~~

## Aggregated client

The aggregated client exposes grouped API clients as fields. Use this when one program needs multiple WAPI object groups.

~~~go
package main

import (
    "context"
    "fmt"
    "os"

    niosclient "github.com/infobloxopen/infoblox-nios-go-client/client"
    "github.com/infobloxopen/infoblox-nios-go-client/option"
)

func main() {
    api := niosclient.NewAPIClient(
        option.WithNIOSHostUrl(os.Getenv("NIOS_HOST_URL")),
        option.WithNIOSUsername(os.Getenv("NIOS_USERNAME")),
        option.WithNIOSPassword(os.Getenv("NIOS_PASSWORD")),
    )

    records, _, err := api.DNSAPI.RecordAAPI.List(context.Background()).MaxResults(25).ReturnFields("_ref,name,ipv4addr,view").Execute()
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\\n", records)
}
~~~

## Package-specific client

Use a package-specific client when a program only needs one WAPI area. The example below follows the verified \`dns.RecordAAPI\` request-builder shape in the generated source.

~~~go
package main

import (
    "context"
    "fmt"
    "os"

    "github.com/infobloxopen/infoblox-nios-go-client/dns"
    "github.com/infobloxopen/infoblox-nios-go-client/option"
)

func main() {
    api := dns.NewAPIClient(
        option.WithNIOSHostUrl(os.Getenv("NIOS_HOST_URL")),
        option.WithNIOSUsername(os.Getenv("NIOS_USERNAME")),
        option.WithNIOSPassword(os.Getenv("NIOS_PASSWORD")),
    )

    record := dns.RecordA{
        Name: dns.PtrString(os.Getenv("WAPI_DNS_NAME")),
        View: dns.PtrString("default"),
        Ipv4addr: &dns.RecordAIpv4addr{
            String: dns.PtrString("192.0.2.10"),
        },
        Ttl:     dns.PtrInt64(300),
        UseTtl:  dns.PtrBool(true),
        Comment: dns.PtrString("Temporary WAPI Go client example"),
    }

    created, _, err := api.RecordAAPI.Create(context.Background()).RecordA(record).ReturnFieldsPlus("name,ipv4addr,ttl,use_ttl,comment").Execute()
    if err != nil {
        panic(err)
    }
    fmt.Printf("%+v\\n", created)
}
~~~

## Error handling

Generated request builders return the decoded response model, the raw \`*http.Response\`, and an \`error\` for read/create/update operations. Delete operations return the raw \`*http.Response\` and an \`error\`. Treat non-nil errors as failed WAPI requests and log sanitized response details only.

~~~go
package main

import (
    "context"
    "fmt"
    "os"

    niosclient "github.com/infobloxopen/infoblox-nios-go-client/client"
    "github.com/infobloxopen/infoblox-nios-go-client/option"
)

func listRecords() error {
    api := niosclient.NewAPIClient(
        option.WithNIOSHostUrl(os.Getenv("NIOS_HOST_URL")),
        option.WithNIOSUsername(os.Getenv("NIOS_USERNAME")),
        option.WithNIOSPassword(os.Getenv("NIOS_PASSWORD")),
    )

    resp, httpResp, err := api.DNSAPI.RecordAAPI.List(context.Background()).MaxResults(25).Execute()
    if err != nil {
        if httpResp != nil {
            return fmt.Errorf("WAPI returned %s: %w", httpResp.Status, err)
        }
        return err
    }
    fmt.Printf("%+v\\n", resp)
    return nil
}

func main() {
    if err := listRecords(); err != nil {
        panic(err)
    }
}
~~~

## TLS and production guidance

The reviewed internal client source initializes its own HTTP client and TLS transport. Prefer a browser, operating system, or Go runtime trust configuration that validates the NIOS appliance certificate. If you need custom transport behavior, inspect the current client source and test it in a non-production Grid before relying on it.

Use \`option.WithDebug(true)\` only for short-lived troubleshooting. Debug logging can include request and response details; do not enable it in normal automation where credentials or object data could be written to logs.

## Limitations

- This page is based on public repository evidence reviewed during documentation generation, not a live compatibility certification.
- Current docs target WAPI \`v2.13.7\`; the reviewed Go client source uses generated WAPI \`v2.13.6\` package base paths and newer listed client versions target WAPI \`v2.14\`.
- Generated package and model names follow OpenAPI Generator conventions and can differ from raw WAPI object names.
- Confirm the current release, generated package coverage, TLS behavior, and open issues before using the client in production.

Related references: [Methods](/getting-started/methods/), [DNS Record Workflow](/workflows/dns-records/), [record:a](/reference/objects/record-a/), and [OpenAPI Explorer](/openapi/).`;
}

function writeStaticGuides() {
  const guidePages = [
    ["index.md", "Infoblox WAPI Documentation", "Offline documentation, examples, and reference material for Infoblox WAPI 2.13.7.", `
Infoblox WAPI is a REST-style web API for automating NIOS operations. Use this site to learn request basics, run safe examples, browse object and structure references, and explore the generated OpenAPI specification.

## Start here

<div class="link-card-grid">
  <a class="link-card" href="/getting-started/overview/">
    <strong>Learn the API model</strong>
    <span>Understand WAPI request structure, versions, object references, and common headers.</span>
  </a>
  <a class="link-card" href="/getting-started/authentication/">
    <strong>Make a safe first request</strong>
    <span>Configure authentication, runtime credentials, and a bounded read-only example.</span>
  </a>
  <a class="link-card" href="/getting-started/methods/">
    <strong>Use HTTP methods</strong>
    <span>Review GET, POST, PUT, DELETE, and function-call behavior.</span>
  </a>
  <a class="link-card" href="/workflows/networks/">
    <strong>Run task workflows</strong>
    <span>Follow guided examples for networks, DNS records, extensible attributes, and batch requests.</span>
  </a>
  <a class="link-card" href="/reference/objects/">
    <strong>Browse object reference</strong>
    <span>Find generated pages for all documented WAPI objects and fields.</span>
  </a>
  <a class="link-card" href="/reference/structs/">
    <strong>Trace structures</strong>
    <span>Browse categorized structures and see which object fields use them.</span>
  </a>
  <a class="link-card" href="/openapi/">
    <strong>Open the API Explorer</strong>
    <span>Inspect the generated OpenAPI file and use Swagger UI with direct or local proxy execution.</span>
  </a>
  <a class="link-card" href="/getting-started/errors/">
    <strong>Troubleshoot requests</strong>
    <span>Review status codes, response handling, transport limits, TLS, and proxy guidance.</span>
  </a>
</div>

## Common paths

| Goal | Start with |
| --- | --- |
| Learn request and response basics | [Overview](/getting-started/overview/) and [Data Formats](/getting-started/data-formats/) |
| Authenticate safely | [Authentication](/getting-started/authentication/) and [Transport and TLS](/getting-started/transport-and-tls/) |
| Query large collections | [Pagination, Filtering, and Sorting](/getting-started/pagination-filtering-sorting/) |
| Reuse object references | [Object References](/getting-started/object-references/) |
| Automate with Python or Go | [Python Libraries](/getting-started/python-libraries/) or [NIOS Go Client](/getting-started/nios-go-client/) |
| Find object fields and restrictions | [Object Index](/reference/objects/) and [Object Restrictions](/reference/restrictions/) |

## Example standards

All examples use placeholders and environment variables. Do not put credentials in scripts, source files, terminal history, or generated output.

Search works best when this documentation is served through a local static server rather than opened directly from \`file://\`. Use \`npm run preview\` from the \`new/\` directory for the most reliable local experience.
`],
    ["getting-started/python-libraries.md", "Python libraries", "Common Python libraries and SDKs for NIOS WAPI automation.", pythonLibrariesGuide()],
    ["getting-started/nios-go-client.md", "NIOS Go client", "Generated Go client guidance for NIOS WAPI automation.", niosGoClientGuide()],
    ["getting-started/overview.md", "WAPI Overview", "How WAPI requests are structured and versioned.", `
WAPI is a REST-style API exposed over HTTPS. The versioned base path for this documentation set is \`/wapi/v2.13.7\`.

Typical requests combine an HTTP method, an object type or object reference, optional query parameters, and optionally a JSON request body.

## Introduction

WAPI uses HTTP methods for operations and supports input and output in JSON and XML. Requests identify the WAPI version in the URL, identify a target resource, and then provide general options, method-specific options, search conditions, or request data.

## Introduction topics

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

## Backward compatibility

WAPI versioning is independent of NIOS versioning. A current WAPI version is backward compatible with releases that have the same major WAPI version or with designated earlier major versions. The server emulates older behavior when required by a supported requested WAPI version.

Clients should rely on HTTP error status codes rather than error text, ignore additional fields returned by later versions, and avoid depending on errors for newly supported syntax or values. Use the WAPI version that matches the behavior expected by the client, and do not mix requests for different WAPI versions in the same session or connection.

## General syntax and options

All WAPI requests consist of a URL, optional query arguments, and optional body data.

The URL starts with the WAPI version path, such as \`/wapi/v2.13.7\`, followed by an object type or object reference. Query arguments after \`?\` can supply general options, method-specific options, search conditions, or atomic data values. General options start with an underscore.

| Option | Description |
|---|---|
| \`_return_type\` | Returned data format. Defaults to \`json\`. Valid values are \`json\`, \`json-pretty\`, \`xml\`, and \`xml-pretty\`. This option overrides the \`Accept\` header. |
| \`_method\` | Overrides the actual HTTP method. Valid values are \`GET\`, \`PUT\`, \`DELETE\`, and \`POST\`. POST with \`_method=GET\` can be used when a search needs body data. |

Argument key/value pairs must be separated with \`&\`. Values in URL or \`application/x-www-form-urlencoded\` contexts must use percent encoding for reserved characters, including \`=\`, \`&\`, \`+\`, \`%\`, and spaces.

Only atomic values such as booleans, integers, and strings can be sent as URL arguments. Use a request body when lists or structures are required. PUT and POST can have input bodies; all methods can return output bodies.

### Scheduling and approval options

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

## Naming and values

WAPI reserves leading underscore names for arguments, fields, and items such as \`_return_type\` and \`_ref\`. Object field names start with a lowercase letter and then use letters, digits, and underscores.

Quote values according to the context: percent encoding for URL/query/form data, JSON quoting for JSON bodies, and XML escaping for XML bodies. Values set in object fields can differ from the effective values used by NIOS when inheritance or use flags apply.

## Use flags

Some fields have a corresponding boolean \`use_*\` flag. For example, \`ttl\` is associated with \`use_ttl\`. The field value takes effect only when its use flag is true; otherwise the effective value is inherited from a higher-level setting.

Use flags can be returned with \`_return_fields\` and written by PUT or POST. If a request writes a field that has a use flag, WAPI automatically sets the use flag to true unless the same request also sets that use flag to false.

## Object reference

<a id="glossary-references"></a>

Object references are returned in the \`_ref\` field and are used as the path suffix for reference-specific GET, PUT, and DELETE requests.

## Common methods

| Method | Purpose |
|---|---|
| GET | Read one object by reference or search an object type. |
| POST | Create an object or execute a function call. |
| PUT | Update an object by reference. |
| DELETE | Delete an object by reference. |

## General headers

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

## Certificate trust

Configure your operating system, Python environment, or automation platform to trust the certificate authority that issued the NIOS appliance certificate.

## Troubleshooting self-signed certificates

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

### GET options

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

### Search conditions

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

### Nested return fields

Some fields contain subobjects and support nested return fields. Request subobject fields by joining the parent and child field names with a period, such as \`ipv4addrs.bootserver\`. Nested fields can also be used with \`_return_fields+\`.

If an empty subobject field is passed and the subobject is reference-only, WAPI returns the standard fields of that subobject. If a field can contain multiple object types, only fields common to all possible object types should be requested; otherwise a result containing an incompatible subobject can return an error.

### Results object and paging

When \`_return_as_object=1\` is set, WAPI returns an object with these fields:

| Field | Present | Description |
|---|---|---|
| \`result\` | Always | Actual search result list. |
| \`next_page_id\` | Optional | ID for the next page when more paged results exist. |

To start paging, set \`_paging=1\`, \`_return_as_object=1\`, and \`_max_results\` to the desired page size. Use the returned \`next_page_id\` as \`_page_id\` on the original object path to fetch the next page. The last page omits \`next_page_id\`. Paging requests are independent, so results can change between requests if objects are added or removed.

### Schema fetching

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

### Inheritance fetching

When \`_inheritance=True\` is specified, WAPI returns inheritance metadata for requested fields that support it. Basic inheritance returns fields such as \`inherited\`, \`multisource\`, \`source\`, and \`value\`. Multiple inheritance returns grouped values and their sources. Inheritance support starts with WAPI 2.10.2.

Inheritance data appears only for fields that were requested and that support inheritance. If data belongs directly to the queried object, \`source\` can be an empty string. For multiple inheritance, WAPI can return a \`values\` list, where each item identifies the inherited \`source\` and the inherited \`value\`. If the inherited object is a list of structs, WAPI groups list items by source; the same item can appear more than once if it is inherited from multiple sources.

~~~text
GET /wapi/v2.10.3/network?_inheritance=True&_return_fields=ipam_threshold_settings
GET /wapi/v2.10.3/network?_inheritance=True&_return_fields=pxe_lease_time
GET /wapi/v2.10.3/network?_inheritance=True&_return_fields=options
~~~

### GET status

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

## Function calls

Functions are associated with particular objects. Use POST with the method-specific \`_function\` option to call a function. Function arguments can be supplied as CGI query key/value pairs or in the request body, but not both.

~~~text
POST WAPI/objref?_function=function_name&argument=value
POST WAPI/objref?_function=function_name
~~~

For example, a network object can call \`next_available_ip\` with \`num=3\` in the query string or with a JSON body containing \`{"num": 3}\`.
`],
    ["getting-started/data-formats.md", "Data Formats", "JSON, XML, content types, and return formats.", `
<h2 id="data-formats">Data Formats</h2>

WAPI request and response bodies default to JSON. PUT and POST request bodies can use JSON, XML, or form-encoded data. Response format is selected with the \`Accept\` header or the \`_return_type\` query option; \`_return_type\` overrides \`Accept\`.

## Input formats

| Content Type | Description |
|---|---|
| \`application/json\` | JSON request body. |
| \`application/xml\` | XML request body using WAPI XML constructs. |
| \`text/xml\` | Alternative way to specify XML. |
| \`application/x-www-form-urlencoded\` | Method arguments encoded in the body. This is equivalent to query arguments after \`?\`, supports longer sequences, and is supported by HTML forms. If arguments are encoded in the body, CGI query arguments are not allowed. |

## Output formats

Responses default to JSON. Valid \`_return_type\` values are \`json\`, \`json-pretty\`, \`xml\`, and \`xml-pretty\`. Pretty variants use the same data format but are formatted for readability.

Error response bodies are always JSON when the HTTP status is 400 or higher, regardless of \`Accept\` or \`_return_type\`.

## XML format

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
Use this workflow to validate the full lifecycle for a temporary network object: search, create, verify, update, and delete. Run it only with a test CIDR that is safe to remove.

## Goal

Create a temporary \`network\` object, update its comment through the returned \`_ref\`, and delete it when validation is complete.

## Before you start

Use a non-production network view and a CIDR reserved for testing. The examples default to \`192.0.2.0/24\`; override that value if your Grid already uses it.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| \`WAPI_HOST\` | Appliance host name or address. |
| \`WAPI_USERNAME\` | WAPI user name. |
| \`WAPI_PASSWORD\` | WAPI password. |
| \`WAPI_NETWORK_CIDR\` | Optional test CIDR. Defaults to \`192.0.2.0/24\`. |
| \`WAPI_NETWORK_VIEW\` | Optional network view. Defaults to \`default\`. |

## Step 1: Search For An Existing Network

Search by \`network\` and \`network_view\` before creating anything. If the search returns an object you did not create for this test, choose a different CIDR.

## Step 2: Create The Temporary Network

Create the network with a clear comment that identifies it as workflow test data. The create response commonly returns the new object reference string.

## Step 3: Update By Object Reference

Use the returned \`_ref\` as the path suffix for \`PUT\`. Do not send updates to the collection endpoint.

## Step 4: Delete The Temporary Network

Delete only the \`_ref\` created by the workflow. The Bash, Python, and PowerShell examples clean up in a finalization path after the update attempt.

## Complete example

${networkWorkflowExamples()}

## Expected result

The update step returns the network and updated comment when \`_return_fields=network,comment\` is accepted. The delete step returns a success response with no reusable object body.

## Troubleshooting

If create fails with an already-exists error, repeat Step 1 and choose a different test CIDR. If delete fails, search for the same network and remove only the object reference created by this workflow.

Related reference: [network](/reference/objects/network/).
`],
    ["workflows/dns-records.md", "DNS Record Workflow", "Common DNS record operations with object references.", `
DNS record objects such as \`record:a\`, \`record:aaaa\`, \`record:cname\`, and \`record:host\` are managed as WAPI objects. Search first, create only in a test zone, then reuse the returned \`_ref\` for updates or deletion.

## Goal

Create a temporary \`record:a\` object in an existing DNS zone, verify the object reference, update TTL/comment fields, and remove the record.

## Before you start

The target DNS zone and view must already exist. Use a disposable host name in that zone so cleanup is safe.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| \`WAPI_HOST\` | Appliance host name or address. |
| \`WAPI_USERNAME\` | WAPI user name. |
| \`WAPI_PASSWORD\` | WAPI password. |
| \`WAPI_DNS_NAME\` | Required host name in an existing authoritative zone. |
| \`WAPI_DNS_VIEW\` | Optional DNS view. Defaults to \`default\`. |
| \`WAPI_RECORD_IPV4\` | Optional IPv4 address. Defaults to \`192.0.2.10\`. |

## Step 1: Confirm The Record Is Disposable

Search for the target \`name\` and \`view\`. If an existing production record is returned, do not continue with the create/update/delete sequence.

## Step 2: Create The A Record

Create \`record:a\` with a short TTL and a comment identifying the record as workflow test data.

## Step 3: Update By Object Reference

Use the returned \`_ref\` for \`PUT\` and request \`name,ipv4addr,ttl,comment\` in the response to verify the update.

## Step 4: Delete The A Record

Delete only the object reference created by this workflow. Do not delete by collection URL.

## Complete example

${dnsRecordWorkflowExamples()}

## Expected result

The create step returns an object reference for the new \`record:a\`. The update step returns the requested fields, including the changed TTL/comment. The cleanup step deletes the temporary record.

## Troubleshooting

If create fails because the zone does not exist, set \`WAPI_DNS_NAME\` to a host name under an authoritative zone already configured in the Grid. If the record already exists, choose a disposable name or stop before Step 2.

Related references: [record:a](/reference/objects/record-a/), [record:aaaa](/reference/objects/record-aaaa/), [record:cname](/reference/objects/record-cname/), and [record:host](/reference/objects/record-host/).
`],
    ["workflows/extensible-attributes.md", "Extensible Attributes", "Search and update extensible attributes.", `
<a id="extensible-attributes"></a>

Extensible attributes are name/value metadata attached to objects through the \`extattrs\` field. Object types that support extensible attributes can return them by including \`extattrs\` in \`_return_fields\`.

Extensible attribute values can be lists when the attribute definition allows multiple values. Search extensible attributes by prefixing the attribute name with \`*\`; supported search suffixes depend on the attribute value type.

## Goal

Find a network, search by the \`Building\` extensible attribute, add or update that attribute with \`extattrs+\`, and remove it with \`extattrs-\`.

## Before you start

An extensible attribute definition named \`Building\` must already exist. The examples update an existing test network and then remove the \`Building\` value from that network.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| \`WAPI_HOST\` | Appliance host name or address. |
| \`WAPI_USERNAME\` | WAPI user name. |
| \`WAPI_PASSWORD\` | WAPI password. |
| \`WAPI_NETWORK_CIDR\` | Required existing test network CIDR. |
| \`WAPI_NETWORK_VIEW\` | Optional network view. Defaults to \`default\`. |
| \`WAPI_EA_VALUE\` | Optional \`Building\` value. Defaults to \`Data Center\`. |

## Step 1: Fetch The Target Object

Search the network by \`network\` and \`network_view\`, returning \`_ref,network,extattrs\`. Keep the returned \`_ref\` for updates.

## Step 2: Search By Extensible Attribute

Search extensible attributes by prefixing the attribute name with \`*\`. For a case-insensitive string match on \`Building\`, send \`*Building:=<value>\` as a query parameter.

## Step 3: Add Or Update With extattrs+

Use a JSON \`PUT\` body with \`extattrs+\` to add the value or update the existing value.

## Step 4: Remove With extattrs-

Use a JSON \`PUT\` body with \`extattrs-\` to remove the value. If you include a specific value under \`extattrs-\`, the appliance rejects the request when the current value differs.

## Complete example

${extensibleAttributeWorkflowExamples()}

Use JSON field suffixes such as \`extattrs+\` and \`extattrs-\` to add/update or remove values when supported. The appliance returns an error when the specified extensible attribute definition does not exist. Extensible attribute add/remove suffixes are supported only when using JSON.

## Expected result

The update step returns the network with \`extattrs\` including \`Building\`. The remove step returns the same network without that value.

## Troubleshooting

If the appliance returns an extensible-attribute definition error, create the \`Building\` definition before running this workflow. If the search returns no network, verify \`WAPI_NETWORK_CIDR\` and \`WAPI_NETWORK_VIEW\`.

See [Extensible Attribute Reference](/reference/extensible-attribute-reference/) for value formats, inheritance behavior, and update examples.
`],
    ["workflows/request-body-batch.md", "Batch Requests", "Use the request object for multi-step workflows.", `
The \`request\` object can execute a sequence of WAPI operations and pass state between steps. Use it when a workflow needs to find a reference and then update that object in one POST to \`/request\`.

## Goal

Use \`STATE:ASSIGN\`, \`GET\`, \`assign_state\`, \`PUT\`, and \`STATE:DISPLAY\` to update the comment on a test \`record:host\` object.

## Before you start

Use a host record that is safe to modify. This workflow updates the record comment and does not delete or restore the previous value.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| \`WAPI_HOST\` | Appliance host name or address. |
| \`WAPI_USERNAME\` | WAPI user name. |
| \`WAPI_PASSWORD\` | WAPI password. |
| \`WAPI_HOST_RECORD_NAME\` | Required existing \`record:host\` name to update. |

## Step 1: Seed Request State

The first request item uses \`STATE:ASSIGN\` to store the host name once. Later items read it with \`##STATE:host_name:##\`.

## Step 2: Find The Host Reference

The \`GET\` item searches \`record:host\`, enables substitution, and copies the returned \`_ref\` into \`host_ref\` with \`assign_state\`. The item uses \`discard: true\` so the intermediate search result does not appear in the final response.

## Step 3: Update Using The Saved Reference

The \`PUT\` item sets \`object\` to \`##STATE:host_ref:##\`, updates the comment, and stores the returned comment in \`updated_comment\`.

## Step 4: Display Final State

The final \`STATE:DISPLAY\` item returns the state object so clients can verify which record was updated.

## Complete example

${requestBodyWorkflowExamples()}

## Expected result

The response contains the state object, including \`host_name\`, \`host_ref\`, and \`updated_comment\`. Intermediate items marked with \`discard: true\` are not returned separately.

## Troubleshooting

If the batch fails at the \`GET\` item, verify \`WAPI_HOST_RECORD_NAME\` exactly matches an existing host record. If substitution does not occur, confirm \`enable_substitution: true\` is present on each item that uses \`##STATE:...:##\` tokens.

Related references: [request](/reference/objects/request/) and [Request Body Samples](/reference/request-body-samples/).
`],
    ["workflows/file-upload.md", "File Upload Workflow", "Upload a file with uploadinit and a purpose-specific fileop function.", `
Use this workflow when a WAPI operation requires a staged file upload. The common pattern is \`fileop?_function=uploadinit\`, upload the file to the returned URL as-is, then call the purpose-specific upload function with the returned token.

## Goal

Initialize an upload, transfer the local file to the appliance-provided URL, and finalize the upload with a safe CSV import dry run.

## Before you start

Use a disposable file and choose the finalization function that matches the file purpose. The examples use \`csv_import\` with \`action=TEST\`, \`operation=REPLACE\`, and \`doimport=false\` for the documented dry-run combination. Confirm the file format and function-specific parameters before using another upload function.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| \`WAPI_HOST\` | Appliance host name or address. |
| \`WAPI_USERNAME\` | WAPI user name. |
| \`WAPI_PASSWORD\` | WAPI password. |
| \`WAPI_UPLOAD_FILE\` | Local file to upload. Use a non-production test file. |

## Step 1: Initialize The Upload

Call \`fileop?_function=uploadinit\` and parse the returned \`token\` and \`url\` fields.

## Step 2: Upload To The Returned URL

Send the file to the returned upload URL exactly as provided by the appliance. Do not decode, rewrite, or rebuild the URL.

## Step 3: Finalize With The Target Function

Call the purpose-specific function, such as \`csv_import\`, \`update_licenses\`, \`uploadcertificate\`, \`setfiledest\`, \`setmemberdata\`, or \`update_atp_ruleset\`, and pass the token field expected by that function.

## Step 4: Verify Completion Or Cleanup

For import-style workflows, poll the returned task object when the function returns one. For download-style workflows, call \`downloadcomplete\` after retrieving the returned file URL.

## Complete example

${fileUploadWorkflowExamples()}

## Expected result

The initialization call returns a temporary upload URL and token. The final function consumes the token; upload functions do not reuse the token after completion.

## Troubleshooting

If finalization fails, confirm that the uploaded file type matches the selected function and that the token field name matches that function's documentation. Some functions use names other than \`token\`, such as \`client_credentials_token\`.

Related references: [fileop](/reference/objects/fileop/), [csvimporttask](/reference/objects/csvimporttask/), and [Legacy cURL Samples](/reference/legacy-curl-samples/#samplecode-upload).
`],
    ["workflows/member-deployment.md", "Member Deployment", "Stage member deployment data and poll service restart status.", `
Member deployment workflows combine \`member\` object configuration, optional staged file data, and restart-status polling. Treat member creation and service restart calls as service-impacting operations.

## Goal

Review existing members, understand the staged member-create payload shape, request restart service status, and poll \`restartservicestatus\` safely.

## Before you start

Run read-only checks first. Do not call \`restartservices\` or create a member unless the maintenance window, target member values, and rollback plan are approved.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| \`WAPI_HOST\` | Appliance host name or address. |
| \`WAPI_USERNAME\` | WAPI user name. |
| \`WAPI_PASSWORD\` | WAPI password. |
| \`WAPI_MEMBER_HOST_NAME\` | Optional member name when preparing a create payload. |
| \`WAPI_MEMBER_MGMT_IP\` | Optional member management address for approved deployment tests. |

## Step 1: Inventory Existing Members

Search \`member\` for \`_ref\`, \`host_name\`, address type, and service status before making changes.

## Step 2: Prepare Deployment Data

A deployment payload commonly includes \`host_name\`, \`config_addr_type\`, \`vip_setting\`, \`ipv6_setting\`, and \`pre_provisioning\`. Use \`fileop\` upload helpers when the workflow requires staged member data through \`setmemberdata\`.

## Step 3: Request Restart Status

Call \`grid?_function=requestrestartservicestatus\` or \`member?_function=requestrestartservicestatus\` to refresh restart requirements without restarting services.

## Step 4: Poll restartservicestatus

Poll \`restartservicestatus\` until the affected services show the expected state. Execute \`restartservices\` only in a controlled maintenance window.

## Complete example

${memberDeploymentWorkflowExamples()}

## Expected result

The read-only member search returns existing Grid members. The restart-status request updates status metadata, and \`restartservicestatus\` returns service restart requirements without directly restarting services.

## Troubleshooting

If restart status is empty, verify the service argument and member scope. If a member create test is approved, create only one disposable or lab member definition and record the returned \`_ref\` for cleanup.

Related references: [member](/reference/objects/member/), [grid](/reference/objects/grid/), [restartservicestatus](/reference/objects/restartservicestatus/), and [fileop](/reference/objects/fileop/).
`],
    ["workflows/zone-forwarding.md", "Zone Forwarding", "Model delegated and multi-tier forwarding with forwarding zones and name-server groups.", `
Forwarding workflows use \`zone_forward\` with direct \`forward_to\` servers or a reusable forwarding name-server group through \`nsgroup:forwardingmember\`.

## Goal

Inspect forwarding members, inspect existing forwarding zones, and model a multi-tier forwarding configuration without deleting production zones.

## Before you start

Create or change forwarding zones only in a lab DNS view unless the DNS forwarding design is approved.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| \`WAPI_HOST\` | Appliance host name or address. |
| \`WAPI_USERNAME\` | WAPI user name. |
| \`WAPI_PASSWORD\` | WAPI password. |
| \`WAPI_FORWARD_ZONE\` | Optional forwarding zone FQDN for targeted tests. |
| \`WAPI_DNS_VIEW\` | Optional DNS view. Defaults to \`default\`. |

## Step 1: Inspect Forwarding Members

Read \`nsgroup:forwardingmember\` to identify reusable forwarding member groups and forwarding servers.

## Step 2: Inspect zone_forward

Read \`zone_forward\` with \`forward_to\`, \`forwarders_only\`, \`forwarding_servers\`, and \`ns_group\` return fields.

## Step 3: Choose Direct Or Grouped Forwarders

Use \`forward_to\` for direct target servers, or set \`ns_group\` when the forwarding policy should be shared by multiple zones.

## Step 4: Verify DNS View Behavior

Check \`view\`, \`grid:dns\`, and member DNS settings when forwarding differs by view or member tier.

## Complete example

${forwardingWorkflowExamples()}

## Expected result

The read query returns existing forwarding zones with direct or grouped forwarding settings. A create or update test should return a \`zone_forward\` object reference.

## Troubleshooting

If a forwarded zone does not resolve as expected, verify the DNS view, \`forwarders_only\`, recursion settings, and upstream server reachability from the serving member.

Related references: [zone_forward](/reference/objects/zone-forward/), [nsgroup:forwardingmember](/reference/objects/nsgroup-forwardingmember/), [view](/reference/objects/view/), [grid:dns](/reference/objects/grid-dns/), and [member:dns](/reference/objects/member-dns/).
`],
    ["workflows/rpz-zones.md", "RPZ Zones", "Inspect response policy zones and RPZ record objects.", `
Response Policy Zone workflows use \`zone_rp\` for the policy zone and \`record:rpz:*\` objects for policy entries.

## Goal

Inspect existing RPZ zones, identify policy behavior, choose the appropriate \`record:rpz:*\` type, and verify the resulting zone state.

## Before you start

Create RPZ records only in a test RPZ zone. RPZ entries can intentionally alter DNS answers for clients.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| \`WAPI_HOST\` | Appliance host name or address. |
| \`WAPI_USERNAME\` | WAPI user name. |
| \`WAPI_PASSWORD\` | WAPI password. |
| \`WAPI_RPZ_ZONE\` | Optional RPZ zone FQDN for targeted tests. |
| \`WAPI_DNS_VIEW\` | Optional DNS view. Defaults to \`default\`. |

## Step 1: Inspect zone_rp

Read \`zone_rp\` and return policy fields such as \`rpz_policy\`, \`substitute_name\`, and \`ns_group\`.

## Step 2: Choose The RPZ Record Type

Select the \`record:rpz:*\` object that matches the trigger type, such as name, IP address, client IP address, or CNAME response.

## Step 3: Create Or Update A Test Rule

Create a disposable RPZ record with a clear comment and keep the returned \`_ref\` for cleanup.

## Step 4: Verify And Remove Test Entries

Search \`allrpzrecords\` or the specific \`record:rpz:*\` type, then delete only the test object reference.

## Complete example

${rpzWorkflowExamples()}

## Expected result

The read query returns configured response policy zones. Test RPZ record changes return object references under the selected \`record:rpz:*\` type.

## Troubleshooting

If a policy is not applied, verify zone ordering, DNS view selection, member assignment, and whether the client is using a resolver covered by the RPZ policy.

Related references: [zone_rp](/reference/objects/zone-rp/), [allrpzrecords](/reference/objects/allrpzrecords/), [record:rpz:a:ipaddress](/reference/objects/record-rpz-a-ipaddress/), and [record:rpz:cname:clientipaddressdn](/reference/objects/record-rpz-cname-clientipaddressdn/).
`],
    ["workflows/security-rules.md", "Security Rules", "Inspect threat protection rules, rulesets, profiles, and update workflows.", `
Security-rule automation in this WAPI version is represented by \`threatprotection:*\` objects and \`fileop\` functions for staged rule updates. Avoid assuming direct ADP rule creation unless the target object's method support confirms it.

## Goal

Inspect rulesets and rules, identify grid/member overrides, stage approved rule-update files, and verify profile/member assignment.

## Before you start

Threat protection rule changes can affect production traffic handling. Use read-only inspection unless the update file, maintenance window, and rollback process are approved.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| \`WAPI_HOST\` | Appliance host name or address. |
| \`WAPI_USERNAME\` | WAPI user name. |
| \`WAPI_PASSWORD\` | WAPI password. |
| \`WAPI_RULESET_NAME\` | Optional ruleset name for targeted searches. |
| \`WAPI_TP_UPDATE_FILE\` | Optional approved update file for \`update_atp_ruleset\`. |

## Step 1: Inspect Rulesets

Read \`threatprotection:ruleset\` to understand which rulesets exist and which one should be reviewed.

## Step 2: Inspect Rules And Overrides

Read \`threatprotection:rule\` and \`threatprotection:grid:rule\` for rule metadata and Grid-level behavior.

## Step 3: Stage Approved Updates

Use \`fileop?_function=uploadinit\` and \`update_atp_ruleset\` only with an approved update bundle.

## Step 4: Verify Profiles And Member Assignment

Read \`threatprotection:profile\` and \`member:threatprotection\` to confirm applied policy scope.

## Complete example

${securityRulesWorkflowExamples()}

## Expected result

The read query returns ruleset metadata. Approved update workflows should be validated through ruleset/profile/member reads after the file operation completes.

## Troubleshooting

If rule data is absent, confirm that the Grid has the relevant security features licensed and enabled. If an update file is rejected, verify the bundle version and use the exact function fields documented under \`fileop\`.

Related references: [threatprotection:ruleset](/reference/objects/threatprotection-ruleset/), [threatprotection:rule](/reference/objects/threatprotection-rule/), [threatprotection:grid:rule](/reference/objects/threatprotection-grid-rule/), [threatprotection:profile](/reference/objects/threatprotection-profile/), [member:threatprotection](/reference/objects/member-threatprotection/), and [fileop](/reference/objects/fileop/).
`],
    ["workflows/statistics-polling.md", "Statistics Polling", "Poll DHCP, IPAM, and threat protection statistics safely.", `
Statistics workflows are read-only polling patterns. This documentation set includes \`dhcp:statistics\`, \`ipam:statistics\`, and \`threatprotection:statistics\`; use \`member:dns\` and \`grid:dns\` for DNS service configuration/health context when a dedicated DNS statistics object is not available.

## Goal

Poll documented statistics objects with bounded result sizes and stable return handling.

## Before you start

Statistics objects may be empty when the related service or feature is disabled. Keep polling intervals conservative to avoid unnecessary appliance load.

Required environment variables:

| Variable | Purpose |
| --- | --- |
| \`WAPI_HOST\` | Appliance host name or address. |
| \`WAPI_USERNAME\` | WAPI user name. |
| \`WAPI_PASSWORD\` | WAPI password. |

## Step 1: Poll dhcp:statistics

Use a small \`_max_results\` value and request only the fields required by the monitoring system.

## Step 2: Poll ipam:statistics

Read IPAM statistics on the same cadence as address-management reporting needs.

## Step 3: Poll threatprotection:statistics

Poll threat protection statistics only when the feature is enabled and monitored.

## Step 4: Add DNS Context When Needed

Use \`grid:dns\` and \`member:dns\` for DNS service state context if no dedicated \`dns:statistics\` object is present in the appliance schema.

## Complete example

${statisticsPollingWorkflowExamples()}

## Expected result

Each supported statistics object returns zero or more records. Empty arrays are valid when the feature has no data or is not enabled.

## Troubleshooting

If a statistics object returns an unsupported-object error, confirm the appliance WAPI schema and feature licensing. Prefer schema discovery before adding polling to production monitoring.

Related references: [dhcp:statistics](/reference/objects/dhcp-statistics/), [ipam:statistics](/reference/objects/ipam-statistics/), [threatprotection:statistics](/reference/objects/threatprotection-statistics/), [grid:dns](/reference/objects/grid-dns/), and [member:dns](/reference/objects/member-dns/).
`]
  ];

  guidePages.forEach(([relative, title, description, body]) => {
    writeFile(path.join(contentRoot, relative), `${frontmatter({ layout: "layouts/page.njk", title, description, section: relative === "index.md" ? "Home" : "Guide" })}${body.trim()}\n`);
  });
}

function parseStructures() {
  const html = fs.readFileSync(path.join(currentRoot, "additional", "structs.html"), "utf8");
  const body = extractBody(html);
  const sections = topLevelSections(body);
  return sections.map((section, index) => {
    const anchor = (section.html.match(/<span id="(struct-[^"]+)"/) || [])[1] || "";
    const title = stripTags((section.html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || "").replace(/¶$/, "").trim();
    const description = stripTags((section.html.match(/<h1[\s\S]*?<\/h1>\s*<p>([\s\S]*?)<\/p>/i) || [])[1] || "");
    const name = title.split(" : ")[0].trim() || anchor.replace(/^struct-/, "").replace(/-/g, ":");
    const nestedRefs = structRefsFromHtml(section.html).filter((ref) => ref !== anchor);
    const fieldCount = [...section.html.matchAll(/<dl class="wapi strattribute">/g)].length;
    const structure = { anchor, name, title, description, order: index + 1, fieldCount, nestedRefs };
    const categoryId = categorizeStructure(structure);
    return {
      ...structure,
      categoryId,
      category: categoryById.get(categoryId)?.label || categoryById.get("uncategorized").label
    };
  }).filter((structure) => structure.anchor);
}

function buildStructureData(structures, objects) {
  const structureMap = new Map(structures.map((structure) => [structure.anchor, { ...structure, usedBy: [] }]));

  for (const object of objects) {
    for (const field of object.structureFields || []) {
      for (const anchor of field.structureRefs) {
        const structure = structureMap.get(anchor);
        if (!structure) continue;
        structure.usedBy.push({
          objectName: object.objectName,
          objectSlug: object.slug,
          fieldName: field.name,
          fieldAnchor: field.anchor,
          mode: field.mode,
          href: `/reference/objects/${object.slug}/#${field.anchor}`
        });
      }
    }
  }

  const enrichedStructures = [...structureMap.values()].map((structure) => ({
    ...structure,
    usedBy: structure.usedBy.sort((a, b) => `${a.objectName}.${a.fieldName}`.localeCompare(`${b.objectName}.${b.fieldName}`))
  }));
  const byAnchor = new Map(enrichedStructures.map((structure) => [structure.anchor, structure]));
  const categories = structureCategories.map((category) => ({
    ...category,
    structures: enrichedStructures
      .filter((structure) => structure.categoryId === category.id)
      .map((structure) => ({ anchor: structure.anchor, name: structure.name, title: structure.title }))
  })).filter((category) => category.structures.length);

  return {
    total: enrichedStructures.length,
    categories,
    structures: enrichedStructures.map((structure) => ({
      ...structure,
      nestedStructures: structure.nestedRefs.map((anchor) => {
        const nested = byAnchor.get(anchor);
        return { anchor, name: nested?.name || anchor.replace(/^struct-/, ""), title: nested?.title || anchor };
      })
    }))
  };
}

function structureUsageSummary(structure) {
  const parts = [`<strong>Category:</strong> ${structure.category}`];
  if (structure.usedBy.length) {
    const shown = structure.usedBy.slice(0, 12).map((usage) => `<a href="${usage.href}"><code>${usage.objectName}.${usage.fieldName}</code></a>`);
    const remaining = structure.usedBy.length - shown.length;
    parts.push(`<strong>Used by:</strong> ${shown.join(", ")}${remaining > 0 ? `, and ${remaining} more` : ""}`);
  }
  if (structure.nestedStructures.length) {
    parts.push(`<strong>Nested structures:</strong> ${structure.nestedStructures.map((nested) => `<a href="/reference/structs/#${nested.anchor}"><code>${nested.name}</code></a>`).join(", ")}`);
  }
  return `<div class="structure-usage" aria-label="Structure relationship summary">${parts.join("<br>")}</div>`;
}

function structureCategoryIndex(structureData) {
  return `<section class="structure-category-index" aria-labelledby="structure-categories-heading">
<h2 id="structure-categories-heading">Structure categories</h2>
<p>Structures are grouped conservatively from their documented names, titles, descriptions, and direct object references. Ambiguous entries remain in <em>Uncategorized / needs review</em> instead of being guessed.</p>
${structureData.categories.map((category) => `<details class="structure-category-panel" open>
<summary>${category.label} <span>(${category.structures.length})</span></summary>
<ul>
${category.structures.map((structure) => `<li><a href="/reference/structs/#${structure.anchor}"><code>${structure.name}</code></a></li>`).join("\n")}
</ul>
</details>`).join("\n")}
</section>`;
}

function injectStructureSummaries(body, structureData) {
  let output = body;
  for (const structure of structureData.structures) {
    const marker = new RegExp(`(<a id="${structure.anchor}"><\/a>\s*<h1[^>]*>[\\s\\S]*?<\/h1>)`);
    output = output.replace(marker, `$1\n${structureUsageSummary(structure)}`);
  }
  return output;
}

function generateAdditionalPages(structureData) {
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
    let body = cleanHtml(extractBody(html));
    if (file === "structs.html") {
      body = `${structureCategoryIndex(structureData)}\n\n${injectStructureSummaries(body, structureData)}`;
    }
    writeFile(path.join(contentRoot, target), `${frontmatter({ layout: "layouts/page.njk", title, description: `Migrated reference material from ${file}.`, section: "Reference" })}<div class="callout warning"><strong>Legacy source:</strong> This section preserves migrated reference material from the original generated documentation. New workflow pages use placeholder credentials and modern example standards.</div>\n\n${body}\n`);
  }
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function objectListItems(objects) {
  return objects.map((object) => `<li><a href="/reference/objects/${object.slug}/"><code>${escapeHtml(object.objectName)}</code></a><span>${escapeHtml(object.objectTitle || object.description)}</span></li>`).join("\n");
}

function renderObjectIndex(objects) {
  const grouped = new Map(objectCategories.map((category) => [category.id, objects.filter((object) => object.categoryId === category.id)]));
  const summary = `<section class="object-category-summary" aria-labelledby="object-categories-heading">
<h2 id="object-categories-heading">Object categories</h2>
<p>Objects are grouped into product-oriented domains. Ambiguous objects remain visible in <em>Other / Needs Review</em> instead of being hidden.</p>
<ul>
${objectCategories.map((category) => `<li><a href="#objects-${category.id}">${category.label}</a> <span>(${(grouped.get(category.id) || []).length})</span></li>`).join("\n")}
</ul>
</section>`;

  const sections = objectCategories.map((category) => {
    const categoryObjects = grouped.get(category.id) || [];
    if (category.id === "cloud") {
      const cloudPanels = cloudSubcategories.map((subcategory) => {
        const subcategoryObjects = categoryObjects.filter((object) => object.subcategoryId === subcategory.id);
        return `<section class="object-subcategory-panel" aria-labelledby="objects-cloud-${subcategory.id}">
<h3 id="objects-cloud-${subcategory.id}">${subcategory.label} <span>(${subcategoryObjects.length})</span></h3>
<ul class="object-index object-index-detailed">
${objectListItems(subcategoryObjects)}
</ul>
</section>`;
      }).join("\n");
      return `<section class="object-category-panel" aria-labelledby="objects-${category.id}">
<h2 id="objects-${category.id}">${category.label} <span>(${categoryObjects.length})</span></h2>
<p>${category.description}</p>
${cloudPanels}
</section>`;
    }
    return `<section class="object-category-panel" aria-labelledby="objects-${category.id}">
<h2 id="objects-${category.id}">${category.label} <span>(${categoryObjects.length})</span></h2>
<p>${category.description}</p>
<ul class="object-index object-index-detailed">
${objectListItems(categoryObjects)}
</ul>
</section>`;
  }).join("\n\n");

  return `${frontmatter({ layout: "layouts/page.njk", title: "WAPI object index", description: "All migrated and enriched WAPI object reference pages grouped by domain.", section: "Reference" })}${summary}\n\n${sections}\n`;
}

function generateObjectPages() {
  // Tab IDs are page-local; keep object-page IDs stable when guide/workflow examples change.
  tabCounter = 5;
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
    const pageAliasMatch = body.match(/<span class="target" id="([^"]+)"[^>]*><\/span>\s*<section id="([^"]+)">/i);
    const pageAliases = pageAliasMatch ? [...new Set(pageAliasMatch.slice(1))].map((id) => `<span id="${id}"></span>`).join("") : "";
    const firstFunction = parseFirstFunction(body);
    const functionStructureRefs = structRefsFromHtml(sectionById(body, "function-calls")).sort();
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
      ? `### Function call example\n\nThis object exposes function calls rather than standard CRUD operations. The example calls \`${firstFunction.name}\`; replace placeholder values with the function-specific input documented below.\n\n${functionCallExamples(objectName, firstFunction)}\n`
      : "";
    const legacySections = topLevelSections(objectBody);
    const appendixSections = new Set(["fields-list", "search-only-fields-list", "delete-arguments-list"]);
    const renderedLegacyIds = new Set();
    const legacyOrderedSections = [];
    const appendixContent = [];
    const functionGuidance = functionCallGuidance(body);
    const objectReferenceSection = () => `## Object reference

${objectReference || "The legacy reference does not provide additional object-reference guidance for this object."}

${endpointSection(objectName, support)}

## Authentication and security

Use HTTPS with Basic authentication or certificate authentication. The examples below use environment variables and never embed real credentials.

<div class="callout security"><strong>Security:</strong> Set <code>WAPI_HOST</code>, <code>WAPI_USERNAME</code>, and <code>WAPI_PASSWORD</code> at runtime. Avoid writing credentials to files, command history, logs, or generated output.</div>`;
    const restrictionsSection = () => `## Restrictions

${restrictions || "The legacy reference does not list object-level restrictions for this object."}

## Required fields for create

${requiredFields.length ? requiredFields.map((field) => `- \`${field}\``).join("\n") : "This object has no required create fields documented in the source reference, or creation is not supported."}`;
    const ensureObjectReference = () => {
      if (renderedLegacyIds.has("object-reference")) return;
      legacyOrderedSections.push(objectReferenceSection());
      renderedLegacyIds.add("object-reference");
    };
    const ensureRestrictions = () => {
      if (renderedLegacyIds.has("restrictions")) return;
      legacyOrderedSections.push(restrictionsSection());
      renderedLegacyIds.add("restrictions");
    };

    for (const section of legacySections) {
      if (appendixSections.has(section.id)) {
        appendixContent.push(cleanHtml(section.html));
        continue;
      }
      if (section.id === "object-reference") {
        ensureObjectReference();
        continue;
      }
      if (section.id === "restrictions") {
        ensureRestrictions();
        continue;
      }
      if (section.id === "fields") {
        ensureObjectReference();
        ensureRestrictions();
        legacyOrderedSections.push(renderFields(fields, objectName, support));
        renderedLegacyIds.add("fields");
        continue;
      }
      if (section.id === "search-only-fields") {
        ensureObjectReference();
        ensureRestrictions();
        const searchOnlyFields = renderSearchOnlyFields(fields, objectName, support);
        if (searchOnlyFields) legacyOrderedSections.push(searchOnlyFields);
        renderedLegacyIds.add("search-only-fields");
        continue;
      }
      if (section.id === "delete-arguments") {
        ensureObjectReference();
        ensureRestrictions();
        const deleteArguments = renderDeleteArguments(fields, objectName, support);
        if (deleteArguments) legacyOrderedSections.push(deleteArguments);
        renderedLegacyIds.add("delete-arguments");
        continue;
      }
      if (section.id === "function-calls") {
        ensureObjectReference();
        ensureRestrictions();
        legacyOrderedSections.push(`${functionGuidance}\n\n${cleanHtml(section.html)}`.trim());
        renderedLegacyIds.add("function-calls");
        continue;
      }
      legacyOrderedSections.push(cleanHtml(section.html));
    }

    ensureObjectReference();
    ensureRestrictions();
    if (!renderedLegacyIds.has("fields")) legacyOrderedSections.push(renderFields(fields, objectName, support));
    if (!renderedLegacyIds.has("search-only-fields")) {
      const searchOnlyFields = renderSearchOnlyFields(fields, objectName, support);
      if (searchOnlyFields) legacyOrderedSections.push(searchOnlyFields);
    }
    if (!renderedLegacyIds.has("delete-arguments")) {
      const deleteArguments = renderDeleteArguments(fields, objectName, support);
      if (deleteArguments) legacyOrderedSections.push(deleteArguments);
    }

    const examplesSection = `## Examples

${support.create || support.requestPost || support.update || support.delete ? '<div class="callout warning"><strong>Mutation warning:</strong> Create, update, delete, or request-batch examples can change Grid data. Run them only against disposable or explicitly approved test objects, and verify cleanup before using them in automation.</div>\n' : ''}
### Read or search example

${readExample}

${regexSearchGuidance(objectName, fields, support)}

### Create example

${createExample}

### Update example

${support.update ? updateExamples(objectName, fields) : "This object is documented as not supporting update operations in the current WAPI reference."}

### Delete example

${deleteExamples(support.delete)}

${functionExample}`;

    const usageGuidanceSection = `## Usage guidance

${demoteHeading(successResponseSection(objectName, support, fields))}

### Error guidance

| Status | Common Cause | Action |
|---|---|---|
| 400 | Invalid field, invalid search modifier, malformed JSON, or unsupported operation. | Check field names, required fields, and object restrictions. |
| 401 | Missing or incorrect credentials. | Verify authentication variables and account status. |
| 403 | User lacks permission for this object or operation. | Review WAPI user permissions. |
| 404 | Object reference was not found. | Search again and use the returned \`_ref\`. |
| 500 | Appliance-side failure. | Retry if safe and collect the returned error body for troubleshooting. |

### Pagination, filtering, and return fields

Use \`_return_fields\` to restrict fields, \`_return_fields+\` to add fields, \`_max_results\` to limit results, and \`_paging=1&_return_as_object=1\` for large result sets.

${demoteHeading(objectReferenceHandlingSection(support))}`;

    const structureFields = fields
      .filter((field) => field.structureRefs.length)
      .map((field) => ({ name: field.name, anchor: field.anchor, mode: field.mode, structureRefs: field.structureRefs }));
    if (functionStructureRefs.length) {
      structureFields.push({ name: "Function calls", anchor: "function-calls", mode: "function-call", structureRefs: functionStructureRefs });
    }
    const structureRefs = uniqueValues(structureFields.flatMap((field) => field.structureRefs)).sort();

    const objectCategoryInfo = categorizeObject(objectName);
    objects.push({ title, objectName, objectTitle, slug, description, sourcePath: `objects/${file}`, canCreate: support.create || support.requestPost, canUpdate: support.update, canDelete: support.delete, requiredFields, fieldCount: fields.length, structureRefs, structureFields, ...objectCategoryInfo });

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

${legacyOrderedSections.filter(Boolean).join("\n\n")}

${examplesSection}

${usageGuidanceSection}

${appendixContent.join("\n\n")}
`;

    writeFile(path.join(contentRoot, "reference/objects", `${slug}.md`), `${content.trimEnd()}\n`);
  }

  writeFile(path.join(contentRoot, "reference/objects/index.md"), renderObjectIndex(objects));
  writeFile(path.join(dataRoot, "objects.json"), `${JSON.stringify(objects, null, 2)}\n`);
  return objects;
}

function writeData(objects, structureData) {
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
    objectCount: objects.length,
    structureCount: structureData.total,
    structureCategoryCount: structureData.categories.length
  }, null, 2)}\n`);
  writeFile(path.join(dataRoot, "structures.json"), `${JSON.stringify(structureData, null, 2)}\n`);
}

ensureDir(contentRoot);
ensureDir(dataRoot);
const parsedStructures = parseStructures();
writeStaticGuides();
const objects = generateObjectPages();
const structureData = buildStructureData(parsedStructures, objects);
generateAdditionalPages(structureData);
writeData(objects, structureData);
console.log(`Generated ${objects.length} object pages, ${structureData.total} structures, and supporting guides.`);
