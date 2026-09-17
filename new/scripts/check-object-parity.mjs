import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../..");
const distObjects = path.resolve(__dirname, "../dist/reference/objects");
const failures = [];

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

function slugFromFilename(filename) {
  return filename.replace(/\.html$/, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase();
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function fieldAnchor(fieldName) {
  return `field-${slugify(fieldName.replace(/\./g, "-")) || "unnamed"}`;
}

function stripTags(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
}

function body(html) {
  const match = html.match(/<div class="body" role="main">([\s\S]*?)<div class="clearer"><\/div>/);
  return match ? match[1].trim() : html;
}

function sectionAt(html, index) {
  const start = html.lastIndexOf("<section", index);
  if (start < 0) return html.slice(index);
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

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function sectionById(html, id) {
  const match = new RegExp(`<section id="${escapeRegex(id)}"[^>]*>`, "i").exec(html);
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

function ids(html) {
  return [...html.matchAll(/\s(?:id|name)="([^"]+)"/g)].map((match) => match[1]);
}

function normalizedText(html) {
  return stripTags(html).toLowerCase().replace(/[^a-z0-9_:+<>=~!.-]+/g, " ").replace(/\ba an\b/g, "an").replace(/\s+/g, " ").trim();
}

function normalizedHeading(value) {
  return stripTags(value).toLowerCase().replace(/¶|#/g, "").replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}

function h2Headings(html) {
  return [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((heading) => normalizedHeading(heading[1])).filter(Boolean);
}

function hasRelativeHeadingOrder(expected, actual) {
  let start = 0;
  for (const heading of expected) {
    const index = actual.findIndex((candidate, candidateIndex) => candidateIndex >= start && candidate === heading);
    if (index < 0) return false;
    start = index + 1;
  }
  return true;
}

function significantSnippet(text, limit = 120) {
  const normalized = normalizedText(text);
  return normalized.length > limit ? normalized.slice(0, limit).trim() : normalized;
}

function metadataSnippets(text, label) {
  const snippet = significantSnippet(text);
  if (snippet.length < 24) return [];
  if (label !== "type") return [snippet];
  return [snippet, snippet.replace(/^(?:a )?an /, "")];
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

function legacyFields(html) {
  const dtMatches = [...html.matchAll(/<dt class="sig sig-object wapi" id="([^"]+)"/g)];
  return dtMatches.map((match) => {
    const full = match[1];
    const before = html.slice(0, match.index);
    const heading = [...before.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].pop();
    const name = heading ? stripTags(heading[1]).replace(/¶$/, "").trim() : full.split(".").pop();
    const span = [...before.matchAll(/<span class="target" id="([^"]+)"/g)].pop();
    const section = sectionAt(html, match.index);
    return {
      full,
      name,
      target: span ? span[1] : full.replace(/[.:]/g, "-"),
      type: strongSection(section, "Type"),
      create: strongSection(section, "Create"),
      search: strongSection(section, "Search"),
      notes: strongSection(section, "Notes")
    };
  });
}

function functionFieldNames(section, label) {
  const marker = new RegExp(`<p><strong>${label}<\\/strong><\\/p>`, "i");
  const match = marker.exec(section);
  if (!match) return { present: false, names: [] };
  const rest = section.slice(match.index + match[0].length);
  const next = rest.search(/<p><strong>(?:Input fields|Output fields)<\/strong><\/p>|<\/section>|<section\b/i);
  const block = next >= 0 ? rest.slice(0, next) : rest;
  const names = [...block.matchAll(/<p><strong>([^<]+)<\/strong>/gi)]
    .map((field) => stripTags(field[1]))
    .filter((field) => field && !/^none$/i.test(field));
  return { present: true, names };
}

function functionSections(html) {
  const functionCalls = sectionById(html, "function-calls");
  if (!functionCalls) return [];
  const matches = [...functionCalls.matchAll(/<section id="([^"]+)"[^>]*>\s*(?:<(?:a|span)[^>]*><\/(?:a|span)>\s*)*<h3([^>]*)>([\s\S]*?)<\/h3>/gi)];
  return matches.map((match, index) => {
    const end = index + 1 < matches.length ? matches[index + 1].index : functionCalls.length;
    const section = functionCalls.slice(match.index, end);
    const headingId = /\sid="([^"]+)"/i.exec(match[2]);
    return {
      id: match[1],
      headingId: headingId ? headingId[1] : "",
      name: stripTags(match[3]).replace(/¶$/, "").trim(),
      section,
      input: functionFieldNames(section, "Input fields"),
      output: functionFieldNames(section, "Output fields")
    };
  });
}

function restrictions(html) {
  const match = html.match(/<section id="restrictions">([\s\S]*?)<\/section>/i);
  return match ? stripTags(match[1]).toLowerCase() : "";
}

function requiredFields(html) {
  const required = html.match(/The following fields are required to create this object:[\s\S]*?<table[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/i);
  if (!required) return [];
  return [...required[1].matchAll(/<tr[\s\S]*?<td><p>([\s\S]*?)<\/p><\/td>/gi)].map((row) => stripTags(row[1])).filter(Boolean);
}

function legacyIds(html) {
  const allIds = ids(html);
  const ignored = new Set(["search-only-fields", "delete-arguments-list"]);
  return allIds.filter((id) => !ignored.has(id));
}

const legacyObjectsDir = path.join(findCurrentRoot(), "objects");
const legacyFiles = fs.readdirSync(legacyObjectsDir).filter((file) => file.endsWith(".html")).sort();

for (const file of legacyFiles) {
  const slug = slugFromFilename(file);
  const modernPath = path.join(distObjects, slug, "index.html");
  if (!fs.existsSync(modernPath)) {
    failures.push(`${file}: missing generated page ${slug}/index.html`);
    continue;
  }

  const legacy = body(fs.readFileSync(path.join(legacyObjectsDir, file), "utf8"));
  const modern = fs.readFileSync(modernPath, "utf8");
  const modernIds = ids(modern);
  const modernIdSet = new Set(modernIds);
  const modernText = normalizedText(modern);
  const duplicates = modernIds.filter((id, index) => modernIds.indexOf(id) !== index);
  if (duplicates.length) failures.push(`${file}: duplicate generated IDs ${[...new Set(duplicates)].slice(0, 5).join(", ")}`);

  const legacyH2 = h2Headings(legacy);
  const modernH2 = h2Headings(modern);
  if (legacyH2.length && !hasRelativeHeadingOrder(legacyH2, modernH2)) {
    failures.push(`${file}: generated H2 order does not preserve legacy relative order (${legacyH2.join(" > ")})`);
  }

  for (const id of legacyIds(legacy)) {
    if (!modernIdSet.has(id)) failures.push(`${file}: missing legacy anchor #${id}`);
  }

  for (const field of requiredFields(legacy)) {
    if (!modernText.includes(normalizedText(field))) failures.push(`${file}: missing required create field ${field}`);
  }

  for (const field of legacyFields(legacy)) {
    const anchor = fieldAnchor(field.name);
    if (!modernIdSet.has(anchor)) failures.push(`${file}: missing field anchor #${anchor}`);
    if (!modern.includes(`data-field-example="${anchor}"`)) failures.push(`${file}: missing field example for ${field.name}`);
    if (!modernIdSet.has(field.target)) failures.push(`${file}: missing legacy target alias #${field.target}`);
    if (!modernIdSet.has(field.full)) failures.push(`${file}: missing legacy definition alias #${field.full}`);
    for (const [label, content] of [["type", field.type], ["create", field.create], ["search", field.search], ["notes", field.notes]]) {
      const snippets = metadataSnippets(content, label);
      if (snippets.length && !snippets.some((snippet) => modernText.includes(snippet))) failures.push(`${file}: missing ${label} metadata text for ${field.name}`);
    }
  }

  const legacyFunctions = functionSections(legacy);
  const modernFunctions = functionSections(modern);
  const modernFunctionsById = new Map(modernFunctions.map((func) => [func.id, func]));
  const legacyFunctionIds = new Set(legacyFunctions.map((func) => func.id));

  for (const func of legacyFunctions) {
    const modernFunc = modernFunctionsById.get(func.id);
    if (!modernFunc) {
      failures.push(`${file}: missing function section #${func.id}`);
      continue;
    }
    if (!modernFunc.headingId && !modernFunc.id) failures.push(`${file}: function ${func.name} is not targetable by the generated TOC`);
    if (!normalizedText(modernFunc.section).includes(normalizedText(func.name))) failures.push(`${file}: missing function name ${func.name}`);
    for (const [label, fields] of [["input", func.input], ["output", func.output]]) {
      if (fields.present && !normalizedText(modernFunc.section).includes(`${label} fields`)) failures.push(`${file}: missing ${label} fields label for function ${func.name}`);
      for (const field of fields.names) {
        if (!normalizedText(modernFunc.section).includes(normalizedText(field))) failures.push(`${file}: missing ${label} field ${field} for function ${func.name}`);
      }
    }
  }

  for (const func of modernFunctions) {
    if (!legacyFunctionIds.has(func.id)) failures.push(`${file}: generated unsupported function section #${func.id}`);
  }

  const restrict = restrictions(legacy);
  const text = stripTags(modern).toLowerCase();
  if (/read by object reference/.test(restrict) && /get\s+https:\/\/<host>\/wapi\/v2\.13\.7\/<object-reference>/.test(text)) failures.push(`${file}: documents reference GET despite legacy restriction`);
  if (/modify \(update\)/.test(restrict) && /put\s+https:\/\/<host>\/wapi\/v2\.13\.7\/<object-reference>/.test(text)) failures.push(`${file}: documents PUT despite legacy restriction`);
  if (/delete/.test(restrict) && /delete\s+https:\/\/<host>\/wapi\/v2\.13\.7\/<object-reference>/.test(text)) failures.push(`${file}: documents DELETE despite legacy restriction`);
  if (/create \(insert\)/.test(restrict) && /post\s+https:\/\/<host>\/wapi\/v2\.13\.7\/[a-z0-9:_-]+/.test(text) && file !== "request.html") failures.push(`${file}: documents create POST despite legacy restriction`);
  if (/put\s+https:\/\/<host>\/wapi\/v2\.13\.7\/[a-z0-9:_-]+\s+/.test(text)) failures.push(`${file}: PUT appears to target collection endpoint`);
  if (/delete\s+https:\/\/<host>\/wapi\/v2\.13\.7\/[a-z0-9:_-]+\s+/.test(text)) failures.push(`${file}: DELETE appears to target collection endpoint`);
}

if (failures.length) {
  console.error(`Object parity checks failed: ${failures.length}`);
  failures.slice(0, 80).forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log(`Object parity checks passed for ${legacyFiles.length} object pages.`);
