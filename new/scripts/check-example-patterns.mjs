import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const targets = ["src/content", "dist"].map((entry) => path.join(root, entry));
const failures = [];
const requiredLanguages = ["curl", "bash", "python", "powershell", "go", "rust"];
const objects = JSON.parse(fs.readFileSync(path.join(root, "src/data/objects.json"), "utf8"));
const objectBySlug = new Map(objects.map((object) => [object.slug, object]));
let deleteCapableObjectsSeen = 0;
let nonDeleteObjectsSeen = 0;

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    if (entry.isFile() && /\.(?:md|html)$/.test(entry.name)) files.push(full);
  }
  return files;
}

function relative(file) {
  return path.relative(root, file);
}

function htmlSectionByHeadingId(text, id) {
  const headingStart = text.search(new RegExp(`<h3[^>]*id="${id}"[^>]*>`, "i"));
  if (headingStart < 0) return "";
  const headingEndMatch = text.slice(headingStart).match(/<\/h3>/i);
  const contentStart = headingEndMatch ? headingStart + headingEndMatch.index + headingEndMatch[0].length : headingStart;
  const nextHeading = text.slice(contentStart).search(/<h[23]\b/i);
  return text.slice(headingStart, nextHeading < 0 ? undefined : contentStart + nextHeading);
}

function markdownSectionByHeading(text, heading) {
  const headingMatch = text.match(new RegExp(`^### ${heading}$`, "m"));
  if (!headingMatch) return "";
  const contentStart = (headingMatch.index || 0) + headingMatch[0].length;
  const nextHeading = text.slice(contentStart).search(/^#{2,3} /m);
  return text.slice(headingMatch.index || 0, nextHeading < 0 ? undefined : contentStart + nextHeading);
}

function goCodeBlocks(text) {
  return [...text.matchAll(/(?:```|~~~)go\n([\s\S]*?)\n(?:```|~~~)/g)].map((match) => match[1]);
}

function pythonCodeBlocks(text) {
  const markdownBlocks = [...text.matchAll(/(?:```|~~~)python\n([\s\S]*?)\n(?:```|~~~)/g)].map((match) => match[1]);
  const htmlBlocks = [...text.matchAll(/<code[^>]*class="[^"]*language-python[^"]*"[^>]*>([\s\S]*?)<\/code>/g)].map((match) => match[1]
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&"));
  return [...markdownBlocks, ...htmlBlocks];
}

for (const target of targets) {
  for (const file of walk(target)) {
    const text = fs.readFileSync(file, "utf8");
    if (/admin:(?:testpw|infoblox)/i.test(text)) failures.push(`${relative(file)} contains legacy sample credentials`);
    if (/curl\s+-k1\b/i.test(text)) failures.push(`${relative(file)} contains legacy curl -k1 usage`);
    if (/10\.113\.21\.71/.test(text)) failures.push(`${relative(file)} contains lab appliance IP`);
    if (/PUT\s+https:\/\/(?:\$\{WAPI_HOST\}|<host>)\/wapi\/v2\.13\.7\/[a-z0-9:_-]+(?:\s|["'`<])/i.test(text)) failures.push(`${relative(file)} contains PUT against an object collection endpoint`);
    if (/DELETE\s+https:\/\/(?:\$\{WAPI_HOST\}|<host>)\/wapi\/v2\.13\.7\/[a-z0-9:_-]+(?:\s|["'`<])/i.test(text)) failures.push(`${relative(file)} contains DELETE against an object collection endpoint`);
    for (const block of pythonCodeBlocks(text)) {
      if (/\bimport\s+requests\b|requests\.|requests\.Session\b|from\s+infoblox_client\b|import\s+infoblox_client\b/.test(block)) failures.push(`${relative(file)} contains raw requests or infoblox-client Python example code`);
      if (!/from\s+ibx_sdk\.nios\.gift\s+import\s+Gift\b/.test(block)) failures.push(`${relative(file)} contains Python code block without ibx-sdk Gift import`);
      if (!/\bGift\s*\(/.test(block)) failures.push(`${relative(file)} contains Python code block without Gift initialization`);
    }
    for (const block of goCodeBlocks(text)) {
      if (/\bnet\/http\b|http\.DefaultClient|http\.NewRequest|NewRequestWithContext/i.test(block)) failures.push(`${relative(file)} contains raw Go HTTP WAPI code`);
      if (/github\.com\/infobloxopen\/infoblox-nios-go-client/.test(block)) failures.push(`${relative(file)} contains obsolete infoblox-nios-go-client Go example`);
      if (/package\s+main\b/.test(block) && !block.includes("github.com/infobloxopen/infoblox-go-client/v2")) failures.push(`${relative(file)} contains executable Go without infoblox-go-client/v2`);
    }
  }
}

const objectPagesDir = path.join(root, "dist/reference/objects");
if (fs.existsSync(objectPagesDir)) {
  for (const entry of fs.readdirSync(objectPagesDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const file = path.join(objectPagesDir, entry.name, "index.html");
    if (!fs.existsSync(file)) continue;
    const object = objectBySlug.get(entry.name);
    if (!object) {
      failures.push(`${relative(file)} does not match generated object metadata`);
      continue;
    }
    const text = fs.readFileSync(file, "utf8");
    const sourceFile = path.join(root, "src/content/reference/objects", `${entry.name}.md`);
    const sourceText = fs.existsSync(sourceFile) ? fs.readFileSync(sourceFile, "utf8") : "";
    if (!/class="code-tabs"/.test(text)) {
      failures.push(`${relative(file)} does not contain object-level language examples`);
      continue;
    }
    if (object.canCreate || object.canUpdate || object.canDelete) {
      if (!/Mutation warning:/i.test(text)) failures.push(`${relative(file)} mutation-capable object is missing a mutation warning`);
    }
    if (!/<h2[^>]*id="examples"[^>]*>/i.test(text)) failures.push(`${relative(file)} missing visible Examples heading for TOC generation`);
    for (const headingId of ["read-or-search-example", "create-example", "update-example", "delete-example"]) {
      if (!new RegExp(`<h3[^>]*id="${headingId}"[^>]*>`, "i").test(text)) failures.push(`${relative(file)} missing visible ${headingId} heading for TOC generation`);
    }
    if (!/data-toc/.test(text)) failures.push(`${relative(file)} missing on-page TOC container`);
    for (const language of requiredLanguages) {
      if (!text.includes(`data-language="${language}"`)) failures.push(`${relative(file)} missing ${language} example tab`);
    }

    const deleteSection = htmlSectionByHeadingId(text, "delete-example");
    const sourceDeleteSection = markdownSectionByHeading(sourceText, "Delete example");
    if (!deleteSection) {
      failures.push(`${relative(file)} missing Delete example section`);
    } else if (object.canDelete) {
      deleteCapableObjectsSeen += 1;
      if (!/class="code-tabs"/.test(deleteSection)) failures.push(`${relative(file)} delete-capable object missing delete code tabs`);
      for (const language of requiredLanguages) {
        if (!deleteSection.includes(`data-language="${language}"`)) failures.push(`${relative(file)} delete example missing ${language} tab`);
      }
      for (const pattern of [/--request DELETE/i, /wapi\.delete\(/, /Invoke-RestMethod -Method Delete/i, /github\.com\/infobloxopen\/infoblox-go-client\/v2|Go client limitation/, /\.delete\(url\)/]) {
        if (!pattern.test(sourceDeleteSection)) failures.push(`${relative(sourceFile)} delete example missing ${pattern}`);
      }
      if (/DELETE\s+https:\/\/(?:\$\{WAPI_HOST\}|<host>)\/wapi\/v2\.13\.7\/[a-z0-9:_-]+(?:\s|["'`<])/i.test(sourceDeleteSection)) failures.push(`${relative(sourceFile)} delete example targets a collection endpoint`);
    } else {
      nonDeleteObjectsSeen += 1;
      if (/class="code-tabs"/.test(deleteSection) || /--request DELETE|wapi\.delete\(|Invoke-RestMethod -Method Delete|http\.MethodDelete|\.delete\(url\)/i.test(sourceDeleteSection)) {
        failures.push(`${relative(file)} non-delete object contains executable delete example`);
      }
    }
  }
}

const expectedDeleteCapable = objects.filter((object) => object.canDelete).length;
const expectedNonDelete = objects.length - expectedDeleteCapable;
if (deleteCapableObjectsSeen !== expectedDeleteCapable) failures.push(`delete-capable object example count ${deleteCapableObjectsSeen} does not equal expected ${expectedDeleteCapable}`);
if (nonDeleteObjectsSeen !== expectedNonDelete) failures.push(`non-delete object example count ${nonDeleteObjectsSeen} does not equal expected ${expectedNonDelete}`);

const workflowPages = [
  "networks",
  "dns-records",
  "extensible-attributes",
  "request-body-batch",
  "file-upload",
  "member-deployment",
  "zone-forwarding",
  "rpz-zones",
  "security-rules",
  "statistics-polling"
];

const workflowMarkers = {
  "file-upload": ["uploadinit", "csv_import", "downloadcomplete", "update_atp_ruleset"],
  "member-deployment": ["requestrestartservicestatus", "restartservicestatus", "restartservices"],
  "zone-forwarding": ["zone_forward", "nsgroup:forwardingmember", "forward_to", "forwarders_only"],
  "rpz-zones": ["zone_rp", "record:rpz", "allrpzrecords"],
  "security-rules": ["threatprotection:ruleset", "threatprotection:rule", "threatprotection:grid:rule", "member:threatprotection"],
  "statistics-polling": ["dhcp:statistics", "ipam:statistics", "threatprotection:statistics", "grid:dns", "member:dns"]
};

function checkWorkflowPage(file, slug) {
  if (!fs.existsSync(file)) {
    failures.push(`${relative(file)} workflow page is missing`);
    return;
  }
  const text = fs.readFileSync(file, "utf8");
  if (!/class="code-tabs"/.test(text)) failures.push(`${relative(file)} does not contain workflow language examples`);
  for (const language of requiredLanguages) {
    if (!text.includes(`data-language="${language}"`)) failures.push(`${relative(file)} missing ${language} workflow tab`);
  }
  for (const step of ["Step 1:", "Step 2:", "Step 3:", "Step 4:"]) {
    if (!text.includes(step)) failures.push(`${relative(file)} missing ${step} workflow heading`);
  }
  if (slug === "request-body-batch") {
    if (!text.includes("STATE:ASSIGN")) failures.push(`${relative(file)} missing request state assignment example`);
    if (!text.includes("assign_state")) failures.push(`${relative(file)} missing request assign_state example`);
    if (!text.includes("STATE:DISPLAY")) failures.push(`${relative(file)} missing request state display example`);
    if (/\/wapi\/v2\.13\.7\/request\?_return_fields/.test(text)) failures.push(`${relative(file)} uses GET-style request object example`);
  }
  if (slug === "file-upload") {
    if (!text.includes("operation=REPLACE") && !text.includes('"operation": "REPLACE"') && !text.includes("operation = 'REPLACE'")) failures.push(`${relative(file)} file-upload dry-run must use operation=REPLACE`);
    if (text.includes("operation=INSERT") || text.includes('"operation": "INSERT"') || text.includes("operation = 'INSERT'")) failures.push(`${relative(file)} file-upload dry-run contains invalid operation=INSERT combination`);
  }
  if (slug === "extensible-attributes") {
    if (!text.includes("extattrs+")) failures.push(`${relative(file)} missing extattrs+ workflow example`);
    if (!text.includes("extattrs-")) failures.push(`${relative(file)} missing extattrs- workflow example`);
    if (!text.includes("*Building:=")) failures.push(`${relative(file)} missing extensible attribute search example`);
  }
  for (const marker of workflowMarkers[slug] || []) {
    if (!text.includes(marker)) failures.push(`${relative(file)} missing ${marker} workflow marker`);
  }
}

for (const slug of workflowPages) {
  checkWorkflowPage(path.join(root, "src/content/workflows", `${slug}.md`), slug);
  checkWorkflowPage(path.join(root, "dist/workflows", slug, "index.html"), slug);
}

if (failures.length) {
  console.error(`Example pattern checks failed: ${failures.length}`);
  failures.slice(0, 80).forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log("Example pattern checks passed.");
