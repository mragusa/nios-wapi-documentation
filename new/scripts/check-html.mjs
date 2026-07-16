import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(__dirname, "../dist");
const objects = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../src/data/objects.json"), "utf8"));
const failures = [];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    if (entry.isFile() && entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

if (!fs.existsSync(dist)) {
  console.error("dist directory does not exist. Run npm run build first.");
  process.exit(1);
}

for (const file of walk(dist)) {
  const html = fs.readFileSync(file, "utf8");
  if (!html.toLowerCase().startsWith("<!doctype html>")) failures.push(`${file}: missing doctype`);
  if (!/<main\s[^>]*id="main-content"/.test(html)) failures.push(`${file}: missing main landmark`);
  if (!/<title>[^<]+<\/title>/.test(html)) failures.push(`${file}: missing title`);
  if (/<script[\s\S]*admin:/.test(html)) failures.push(`${file}: possible credential in script`);
}

const home = path.join(dist, "index.html");
if (fs.existsSync(home)) {
  const html = fs.readFileSync(home, "utf8");
  const objectLinks = [...html.matchAll(/href="\.\/reference\/objects\/[^"#?]+\/index\.html"/g)].length;
  for (const section of ["Methods", "OpenAPI Explorer", "Objects", "Structs"]) {
    if (!new RegExp(`<details class="[^"]*nav-section[^"]*"[^>]*>\\s*<summary>${section}<\\/summary>`).test(html)) {
      failures.push(`${home}: missing collapsible ${section} navigation`);
    }
  }
  if (objectLinks < objects.length) failures.push(`${home}: expected ${objects.length} object navigation links, found ${objectLinks}`);
}

if (failures.length) {
  failures.slice(0, 50).forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log("HTML smoke checks passed.");
