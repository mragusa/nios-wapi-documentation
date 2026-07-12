import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../..");
const dist = path.resolve(__dirname, "../dist");
const failures = [];

const pages = {
  "extattrsearch.html": "reference/extensible-attribute-reference/index.html",
  "glossary.html": "reference/glossary/index.html",
  "restrictions.html": "reference/restrictions/index.html",
  "sample.html": "reference/legacy-curl-samples/index.html",
  "samplebodyrequests.html": "reference/request-body-samples/index.html"
};

function findCurrentRoot() {
  if (process.env.LEGACY_WAPI_DOCS_DIR) return path.resolve(process.env.LEGACY_WAPI_DOCS_DIR);
  const currentDir = path.join(repoRoot, "current");
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const candidate = path.join(currentDir, entry.name, "wapidoc");
    if (fs.existsSync(path.join(candidate, "additional"))) return candidate;
  }
  throw new Error("Unable to find legacy WAPI docs.");
}

function stripTags(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#8217;|&rsquo;/g, "'").replace(/&#8220;|&ldquo;|&#8221;|&rdquo;/g, '"').replace(/\s+/g, " ").trim();
}

function body(html) {
  const match = html.match(/<div class="body" role="main">([\s\S]*?)<div class="clearer"><\/div>/);
  return match ? match[1] : html;
}

function ids(html) {
  return [...html.matchAll(/\s(?:id|name)="([^"]+)"/g)].map((match) => match[1]);
}

function headings(html) {
  return [...html.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/g)].map((match) => stripTags(match[1]).replace(/¶$/, "").trim()).filter(Boolean);
}

const legacyAdditional = path.join(findCurrentRoot(), "additional");

for (const [legacyFile, modernRelative] of Object.entries(pages)) {
  const legacyPath = path.join(legacyAdditional, legacyFile);
  const modernPath = path.join(dist, modernRelative);
  if (!fs.existsSync(modernPath)) {
    failures.push(`${legacyFile}: missing generated page ${modernRelative}`);
    continue;
  }
  const legacy = body(fs.readFileSync(legacyPath, "utf8"));
  const modern = fs.readFileSync(modernPath, "utf8");
  const modernIds = new Set(ids(modern));
  const modernText = stripTags(modern).toLowerCase();

  for (const id of ids(legacy)) {
    if (!modernIds.has(id)) failures.push(`${legacyFile}: missing legacy anchor #${id}`);
  }

  for (const heading of headings(legacy)) {
    if (!modernText.includes(heading.toLowerCase())) failures.push(`${legacyFile}: missing heading text ${heading}`);
  }
}

if (failures.length) {
  console.error(`Additional page parity checks failed: ${failures.length}`);
  failures.slice(0, 80).forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log(`Additional page parity checks passed for ${Object.keys(pages).length} supplemental pages.`);
