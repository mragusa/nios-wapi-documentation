import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const targets = ["src/content", "dist"].map((entry) => path.join(root, entry));
const failures = [];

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

for (const target of targets) {
  for (const file of walk(target)) {
    const text = fs.readFileSync(file, "utf8");
    if (/admin:(?:testpw|infoblox)/i.test(text)) failures.push(`${relative(file)} contains legacy sample credentials`);
    if (/curl\s+-k1\b/i.test(text)) failures.push(`${relative(file)} contains legacy curl -k1 usage`);
    if (/10\.113\.21\.71/.test(text)) failures.push(`${relative(file)} contains lab appliance IP`);
    if (/PUT\s+https:\/\/(?:\$\{WAPI_HOST\}|<host>)\/wapi\/v2\.13\.7\/[a-z0-9:_-]+(?:\s|["'`<])/i.test(text)) failures.push(`${relative(file)} contains PUT against an object collection endpoint`);
    if (/DELETE\s+https:\/\/(?:\$\{WAPI_HOST\}|<host>)\/wapi\/v2\.13\.7\/[a-z0-9:_-]+(?:\s|["'`<])/i.test(text)) failures.push(`${relative(file)} contains DELETE against an object collection endpoint`);
  }
}

const objectPagesDir = path.join(root, "dist/reference/objects");
if (fs.existsSync(objectPagesDir)) {
  const requiredLanguages = ["curl", "python", "bash", "powershell"];
  for (const entry of fs.readdirSync(objectPagesDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const file = path.join(objectPagesDir, entry.name, "index.html");
    if (!fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, "utf8");
    if (!/class="code-tabs"/.test(text)) {
      failures.push(`${relative(file)} does not contain object-level language examples`);
      continue;
    }
    if (!/<h2[^>]*id="examples"[^>]*>/i.test(text)) failures.push(`${relative(file)} missing visible Examples heading for TOC generation`);
    if (!/<h3[^>]*id="(?:read-or-search-example|create-example|update-example|function-call-example)"[^>]*>/i.test(text)) failures.push(`${relative(file)} missing visible operation example heading for TOC generation`);
    if (!/data-toc/.test(text)) failures.push(`${relative(file)} missing on-page TOC container`);
    for (const language of requiredLanguages) {
      if (!text.includes(`data-language="${language}"`)) failures.push(`${relative(file)} missing ${language} example tab`);
    }
  }
}

if (failures.length) {
  console.error(`Example pattern checks failed: ${failures.length}`);
  failures.slice(0, 80).forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log("Example pattern checks passed.");
