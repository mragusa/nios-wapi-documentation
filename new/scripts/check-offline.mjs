import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const failures = [];

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    if (entry.isFile()) files.push(full);
  }
  return files;
}

function relative(file) {
  return path.relative(root, file);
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

if (!fs.existsSync(dist)) {
  console.error("dist directory does not exist. Run npm run build first.");
  process.exit(1);
}

for (const file of walk(dist)) {
  if (/\.(png|jpg|jpeg|gif|ico|svg|woff2?|wasm|pagefind|pf_index|pf_fragment|pf_meta)$/i.test(file)) continue;
  const text = fs.readFileSync(file, "utf8");

  for (const match of text.matchAll(/\s(href|src)="([^"]+)"/g)) {
    const attribute = match[1];
    const value = match[2];
    if (value.startsWith("/")) failures.push(`${relative(file)} uses root-relative URL ${value}`);
    if (/^https?:\/\//.test(value) && !(attribute === "href" && allowedExternalHref(value))) failures.push(`${relative(file)} uses external URL ${value}`);
  }

  if (/import\(\s*['"]\//.test(text)) failures.push(`${relative(file)} uses a root-relative dynamic import`);
  if (/10\.113\.21\.71/.test(text)) failures.push(`${relative(file)} contains the lab appliance IP address`);

  if (file.endsWith(".css")) {
    for (const match of text.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
      const value = match[2];
      if (/^(?:https?:)?\/\//.test(value)) failures.push(`${relative(file)} uses external CSS URL ${value}`);
      if (value.startsWith("/")) failures.push(`${relative(file)} uses root-relative CSS URL ${value}`);
    }
  }
}

if (failures.length) {
  console.error(`Offline portability checks failed: ${failures.length}`);
  failures.slice(0, 50).forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log("Offline portability checks passed.");
