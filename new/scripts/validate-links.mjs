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

function stripQueryAndHash(raw) {
  return raw.split("#")[0].split("?")[0];
}

function allowedExternalHref(value) {
  const citations = [
    "https://docs.infoblox.com/space/nios91x/2290974818/Supported+Expressions+for+Search+Parameters",
    "https://docs.infoblox.com/space/nios91x/2290877349/Inheriting+DNS+Properties",
    "https://docs.infoblox.com/space/nios91x/2290942581/DHCP+Inheritance",
    "https://docs.infoblox.com/space/nios91x/2291564566/Changes+to+Default+Behavior",
    "https://docs.infoblox.com/space/nios91x/2292482084/9.1.0+-+What's+New",
    "https://docs.infoblox.com/space/nios91x/2322333880/Managing+DNS+Traffic+Control+LBDNs",
    "https://docs.infoblox.com/space/nios91x/2291368372/About+HSM+Signing",
    "https://docs.infoblox.com/space/nios91x/2291566184/Enabling+DNS+Fault+Tolerant+Caching",
    "https://docs.infoblox.com/space/nios91x/2291565404/Configuring+Local+RPZs",
    "https://docs.infoblox.com/space/nios91x/2291925918/Enabling+Recursion+for+RPZs",
    "https://docs.infoblox.com/space/nios91x/2290943041/Adding+Host+Records",
    ...["v2.13.7", "v2.14"].map((version) => `https://github.com/infobloxopen/nios-swagger/tree/316cc8017f562d7672894f0018781d6a5b85d513/swagger-ui/openspec/${version}`)
  ];
  if (citations.includes(value)) return true;
  return [
    "https://github.com/infobloxopen/infoblox-client",
    "https://github.com/infobloxopen/infoblox-go-client",
    "https://github.com/Infoblox-PS/ibx-sdk"
  ].some((allowed) => value === allowed || value.startsWith(`${allowed}/`));
}

function normalizeTarget(file, raw) {
  const targetRaw = stripQueryAndHash(raw);
  if (!targetRaw) return null;
  const target = path.resolve(path.dirname(file), targetRaw);
  return fs.existsSync(target) && fs.statSync(target).isDirectory() ? path.join(target, "index.html") : target;
}

if (!fs.existsSync(dist)) {
  console.error("dist directory does not exist. Run npm run build first.");
  process.exit(1);
}

walk(dist);
const idCache = new Map();

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const links = [...html.matchAll(/(href|src)="([^"]+)"/g)].map((match) => ({ attribute: match[1], value: match[2] }));
  const currentIds = ids(html);
  for (const { attribute, value: raw } of links) {
    if (/^(mailto:|tel:|data:)/.test(raw)) continue;
    if (/^https?:/.test(raw)) {
      if (attribute === "href" && allowedExternalHref(raw)) continue;
      failures.push(`${path.relative(dist, file)} -> external URL ${raw}`);
      continue;
    }
    if (raw.startsWith("/")) {
      failures.push(`${path.relative(dist, file)} -> root-relative URL ${raw}`);
      continue;
    }
    const [targetRaw, hash] = raw.split("#");
    if (!targetRaw) {
      if (hash && !currentIds.has(decodeURIComponent(hash))) failures.push(`${path.relative(dist, file)} -> missing same-page anchor ${raw}`);
      continue;
    }
    const normalized = normalizeTarget(file, raw);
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
