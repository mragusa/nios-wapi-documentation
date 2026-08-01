import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const content = path.join(root, "src/content");
const failures = [];
const allowedFenceLanguages = new Set(["bash", "shell", "sh", "curl", "go", "golang", "json", "python", "powershell", "ps1", "rust", "rs", "xml", "http", "text"]);
const allowedRenderedLanguages = new Set(["bash", "go", "json", "python", "powershell", "rust", "markup", "http", "text"]);

function walk(dir, predicate, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, predicate, files);
    if (entry.isFile() && predicate(full)) files.push(full);
  }
  return files;
}

function relative(file) {
  return path.relative(root, file);
}

for (const file of walk(content, (entry) => entry.endsWith(".md"))) {
  const lines = fs.readFileSync(file, "utf8").split(/\n/);
  let inFence = false;
  let marker = "";
  for (let index = 0; index < lines.length; index += 1) {
    const match = lines[index].match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (!match) continue;
    if (!inFence) {
      inFence = true;
      marker = match[1][0];
      const language = match[2].trim().split(/\s+/)[0] || "";
      if (!language) failures.push(`${relative(file)}:${index + 1}: fenced code block is missing a language`);
      else if (!allowedFenceLanguages.has(language)) failures.push(`${relative(file)}:${index + 1}: unsupported fenced code language "${language}"`);
    } else if (match[1][0] === marker) {
      inFence = false;
      marker = "";
    }
  }
}

if (!fs.existsSync(dist)) {
  console.error("dist directory does not exist. Run npm run build first.");
  process.exit(1);
}

for (const file of walk(dist, (entry) => entry.endsWith(".html"))) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(/<pre([^>]*)>/g)) {
    const classes = match[1].match(/class="([^"]*)"/);
    const language = classes ? (classes[1].match(/\blanguage-([^\s"]+)/) || [])[1] : "";
    if (!language) failures.push(`${relative(file)}: <pre> block is missing a language class`);
    else if (!allowedRenderedLanguages.has(language)) failures.push(`${relative(file)}: unsupported rendered code language "${language}"`);
  }
  if (/https?:\/\/(?:cdn|unpkg|jsdelivr)\./i.test(html)) {
    failures.push(`${relative(file)}: contains an external CDN reference`);
  }
}

const pythonLibrariesPage = path.join(dist, "getting-started/python-libraries/index.html");
if (!fs.existsSync(pythonLibrariesPage)) {
  failures.push("dist/getting-started/python-libraries/index.html: missing Python libraries page");
} else {
  const html = fs.readFileSync(pythonLibrariesPage, "utf8");
  for (const required of [
    "Python libraries",
    "infoblox-client",
    "ibx-sdk",
    "https://github.com/infobloxopen/infoblox-client",
    "https://github.com/Infoblox-PS/ibx-sdk",
    "Library comparison"
  ]) {
    if (!html.includes(required)) failures.push(`${relative(pythonLibrariesPage)}: missing required content "${required}"`);
  }
}

const niosGoClientPage = path.join(dist, "getting-started/nios-go-client/index.html");
if (!fs.existsSync(niosGoClientPage)) {
  failures.push("dist/getting-started/nios-go-client/index.html: missing NIOS Go client page");
} else {
  const html = fs.readFileSync(niosGoClientPage, "utf8");
  for (const required of [
    "NIOS Go client",
    "infoblox-nios-go-client",
    "Go &gt;=1.25.1",
    "https://github.com/infobloxopen/infoblox-nios-go-client",
    "v2.13.6",
    "v2.13.7",
    "v2.14"
  ]) {
    if (!html.includes(required)) failures.push(`${relative(niosGoClientPage)}: missing required content "${required}"`);
  }
}

if (failures.length) {
  console.error(`Code block checks failed: ${failures.length}`);
  failures.slice(0, 80).forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log("Code block and Python library checks passed.");
