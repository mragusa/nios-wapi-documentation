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
  for (const section of ["Methods", "OpenAPI Explorer", "Objects", "Structs"]) {
    if (!new RegExp(`<details class="[^"]*nav-section[^"]*"[^>]*>\\s*<summary>${section}<\\/summary>`).test(html)) {
      failures.push(`${home}: missing collapsible ${section} navigation`);
    }
  }
  if (!html.includes('href="./reference/objects/index.html"')) failures.push(`${home}: missing Object Index navigation link`);
  if (!html.includes('Use the Object Index to browse all documented objects.')) failures.push(`${home}: missing concise object-navigation guidance`);
}

const methods = path.join(dist, "getting-started", "methods", "index.html");
if (fs.existsSync(methods)) {
  const html = fs.readFileSync(methods, "utf8");
  if (/<details class="nav-section" open>\s*<summary>Getting Started<\/summary>/.test(html)) {
    failures.push(`${methods}: Getting Started navigation should not auto-open on the Methods page`);
  }
  if (!/<details class="nav-section nav-primary" open>\s*<summary>Methods<\/summary>/.test(html)) {
    failures.push(`${methods}: Methods navigation should auto-open on the Methods page`);
  }
  if (!/<a href="\.\/index\.html" class="active" aria-current="page">Methods Overview<\/a>/.test(html)) {
    failures.push(`${methods}: Methods Overview should be marked as the current page`);
  }
  const methodHeadingOrder = [...html.matchAll(/<h2 id="(get|post|put|delete|function-calls)"/g)].map((match) => match[1]);
  const expectedMethodHeadingOrder = ["get", "post", "put", "delete", "function-calls"];
  if (methodHeadingOrder.join(",") !== expectedMethodHeadingOrder.join(",")) {
    failures.push(`${methods}: Methods headings should be ordered ${expectedMethodHeadingOrder.join(" -> ")}, found ${methodHeadingOrder.join(" -> ")}`);
  }
}

const niosGoClient = path.join(dist, "getting-started", "nios-go-client", "index.html");
if (fs.existsSync(niosGoClient)) {
  const html = fs.readFileSync(niosGoClient, "utf8");
  if (!/<a href="\.\/index\.html" class="active" aria-current="page">NIOS Go Client<\/a>/.test(html)) {
    failures.push(`${niosGoClient}: NIOS Go Client should be marked as the current Getting Started page`);
  }
  if (!/<details class="nav-section" open>\s*<summary>Getting Started<\/summary>/.test(html)) {
    failures.push(`${niosGoClient}: Getting Started navigation should auto-open on the NIOS Go Client page`);
  }
}

const openapi = path.join(dist, "openapi", "index.html");
if (fs.existsSync(openapi)) {
  const html = fs.readFileSync(openapi, "utf8");
  for (const id of ["explorer-settings-heading", "explorer-api-url", "explorer-results", "explorer-allow-insecure-tls", "swagger-ui"]) {
    if (!html.includes(`id="${id}"`)) failures.push(`${openapi}: missing OpenAPI explorer element #${id}`);
  }
}

const docsCss = path.join(dist, "assets", "css", "docs.css");
if (fs.existsSync(docsCss)) {
  const css = fs.readFileSync(docsCss, "utf8");
  if (/h[23]:focus-within\s+\.heading-link/.test(css)) {
    failures.push(`${docsCss}: heading permalink markers should not appear solely because a hash target receives focus`);
  }
}

if (failures.length) {
  failures.slice(0, 50).forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log("HTML smoke checks passed.");
