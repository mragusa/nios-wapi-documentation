import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(__dirname, "../dist");
const htmlFiles = [];
const failures = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    if (entry.isFile() && entry.name.endsWith(".html")) htmlFiles.push(full);
  }
}

function ids(html) {
  return new Set([...html.matchAll(/\s(?:id|name)="([^"]+)"/g)].map((match) => match[1]));
}

if (!fs.existsSync(dist)) {
  console.error("dist directory does not exist. Run npm run build first.");
  process.exit(1);
}

walk(dist);
const idCache = new Map();

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const links = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
  for (const raw of links) {
    if (/^(https?:|mailto:|tel:|#|data:)/.test(raw)) continue;
    const [targetRaw, hash] = raw.split("#");
    if (!targetRaw) continue;
    const target = targetRaw.startsWith("/") ? path.join(dist, targetRaw) : path.resolve(path.dirname(file), targetRaw);
    const normalized = fs.existsSync(target) && fs.statSync(target).isDirectory() ? path.join(target, "index.html") : target;
    if (!fs.existsSync(normalized)) {
      failures.push(`${path.relative(dist, file)} -> ${raw}`);
      continue;
    }
    if (hash && normalized.endsWith(".html")) {
      if (!idCache.has(normalized)) idCache.set(normalized, ids(fs.readFileSync(normalized, "utf8")));
      if (!idCache.get(normalized).has(decodeURIComponent(hash))) failures.push(`${path.relative(dist, file)} -> missing anchor ${raw}`);
    }
  }
}

if (failures.length) {
  console.error(`Broken links found: ${failures.length}`);
  failures.slice(0, 50).forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} HTML files. No broken internal links found.`);
