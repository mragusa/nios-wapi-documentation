import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(__dirname, "../dist");
const failures = [];

const pages = {
  overview: path.join(dist, "getting-started/overview/index.html"),
  authentication: path.join(dist, "getting-started/authentication/index.html"),
  transport: path.join(dist, "getting-started/transport-and-tls/index.html"),
  methods: path.join(dist, "getting-started/methods/index.html"),
  dataFormats: path.join(dist, "getting-started/data-formats/index.html"),
  errors: path.join(dist, "getting-started/errors/index.html"),
  objectReferences: path.join(dist, "getting-started/object-references/index.html"),
  extattrs: path.join(dist, "reference/extensible-attribute-reference/index.html"),
  samples: path.join(dist, "reference/legacy-curl-samples/index.html")
};

const checks = [
  ["overview", "introduction", "rest-style api"],
  ["overview", "introduction-topics", "legacy topic"],
  ["overview", "notation", "objref"],
  ["overview", "backward-compatibility", "do not mix requests for different wapi versions"],
  ["overview", "general-syntax-and-options", "_method"],
  ["overview", "naming-and-values", "percent encoding"],
  ["overview", "object-reference", "object references are returned"],
  ["overview", "glossary-references", "object references are returned"],
  ["overview", "use-flags", "automatically sets the use flag to true"],
  ["authentication", null, "ibapauth"],
  ["authentication", null, "/wapi/v2.13.7/logout"],
  ["transport", "transport-and-authentication", "same certificate used by nios"],
  ["methods", "methods", "function-call behavior"],
  ["methods", "get", "_max_results"],
  ["methods", "search-conditions", "conditions are combined with and"],
  ["methods", "subreturnfields", "nested return fields"],
  ["methods", "schema-fetching", "supports_inline_funccall"],
  ["methods", "inheritance-fetching", "inheritance support starts with wapi 2.10.2"],
  ["methods", "post", "required fields"],
  ["methods", "function-calls", "_function"],
  ["methods", "put", "object reference can change"],
  ["methods", "delete", "object-specific delete arguments"],
  ["dataFormats", "data-formats", "_return_type overrides"],
  ["dataFormats", "xml-format", "illegal xml tag name"],
  ["errors", "error-handling", "error response bodies are json"],
  ["objectReferences", "object-reference", "name components are returned only"],
  ["extattrs", "extattrs-inheritance", "descendants_action"],
  ["samples", "samplecode-paging", "_return_as_object=1"]
];

const visibleHeadingChecks = [
  ["overview", "backward-compatibility"],
  ["overview", "general-syntax-and-options"],
  ["overview", "naming-and-values"],
  ["overview", "object-reference"],
  ["overview", "use-flags"],
  ["methods", "function-calls"],
  ["dataFormats", "data-formats"],
  ["dataFormats", "xml-format"],
  ["errors", "error-handling"],
  ["objectReferences", "object-reference"]
];

const overviewTopicLinks = [
  "#backward-compatibility",
  "#general-syntax-and-options",
  "#naming-and-values",
  "#object-reference",
  "../methods/index.html#function-calls",
  "#use-flags",
  "../data-formats/index.html#data-formats",
  "../data-formats/index.html#xml-format",
  "../errors/index.html#error-handling"
];

function ids(html) {
  return new Set([...html.matchAll(/\s(?:id|name)="([^"]+)"/g)].map((match) => match[1]));
}

function text(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").toLowerCase();
}

function hasVisibleHeading(html, id) {
  return new RegExp(`<h[23][^>]*id="${id}"[^>]*>`, "i").test(html);
}

for (const [pageKey, anchor, phrase] of checks) {
  const file = pages[pageKey];
  if (!fs.existsSync(file)) {
    failures.push(`${pageKey}: missing generated page ${path.relative(dist, file)}`);
    continue;
  }
  const html = fs.readFileSync(file, "utf8");
  if (anchor && !ids(html).has(anchor)) failures.push(`${pageKey}: missing core legacy anchor #${anchor}`);
  if (phrase && !text(html).includes(phrase.toLowerCase())) failures.push(`${pageKey}: missing core behavior phrase "${phrase}"`);
}

for (const [pageKey, anchor] of visibleHeadingChecks) {
  const file = pages[pageKey];
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, "utf8");
  if (!hasVisibleHeading(html, anchor)) failures.push(`${pageKey}: #${anchor} is not a visible h2/h3 heading for TOC generation`);
}

const overviewHtml = fs.existsSync(pages.overview) ? fs.readFileSync(pages.overview, "utf8") : "";
for (const href of overviewTopicLinks) {
  if (!overviewHtml.includes(`href="${href}"`)) failures.push(`overview: introduction topic table missing link ${href}`);
}

if (failures.length) {
  console.error(`Core guide parity checks failed: ${failures.length}`);
  failures.forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log(`Core guide parity checks passed for ${checks.length} required anchors and behavior phrases.`);
