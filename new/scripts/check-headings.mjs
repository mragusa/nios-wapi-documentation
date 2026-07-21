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
    if (entry.isFile() && entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

function relative(file) {
  return path.relative(root, file);
}

function stripTags(html) {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

if (!fs.existsSync(dist)) {
  console.error("dist directory does not exist. Run npm run build first.");
  process.exit(1);
}

for (const file of walk(dist)) {
  const html = fs.readFileSync(file, "utf8");
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const seenIds = new Set();
  const duplicateIds = [...new Set(ids.filter((id) => {
    if (seenIds.has(id)) return true;
    seenIds.add(id);
    return false;
  }))];
  if (duplicateIds.length) failures.push(`${relative(file)}: duplicate IDs ${duplicateIds.slice(0, 8).join(", ")}`);

  const headings = [...html.matchAll(/<h([1-6])([^>]*)>([\s\S]*?)<\/h\1>/gi)].map((match) => ({
    level: Number(match[1]),
    attrs: match[2],
    inner: match[3],
    text: stripTags(match[3]).replace(/#$/, "").trim()
  }));

  const h1Count = headings.filter((heading) => heading.level === 1).length;
  if (h1Count !== 1) failures.push(`${relative(file)}: expected exactly one H1, found ${h1Count}`);

  for (let index = 1; index < headings.length; index += 1) {
    const previous = headings[index - 1];
    const current = headings[index];
    if (current.level - previous.level > 1) {
      failures.push(`${relative(file)}: heading level jumps from H${previous.level} to H${current.level} at "${current.text}"`);
    }
  }

  const tocHeadingIds = [];
  for (const heading of headings.filter((item) => item.level === 2 || item.level === 3)) {
    const id = heading.attrs.match(/\sid="([^"]+)"/);
    if (!id) {
      failures.push(`${relative(file)}: H${heading.level} "${heading.text}" is missing an ID`);
      continue;
    }
    tocHeadingIds.push(id[1]);
    if (!/class="[^"]*heading-link[^"]*"/.test(heading.inner)) {
      failures.push(`${relative(file)}: H${heading.level} "${heading.text}" is missing a heading link`);
    }
    if (!/aria-label="Link to /.test(heading.inner)) {
      failures.push(`${relative(file)}: H${heading.level} "${heading.text}" heading link is missing an accessible label`);
    }
  }

  if (tocHeadingIds.length && !/data-toc/.test(html)) {
    failures.push(`${relative(file)}: has H2/H3 headings but no TOC container`);
  }
}

const mainJs = fs.readFileSync(path.join(root, "src/assets/js/main.js"), "utf8");
if (!/\.doc-page h2, \.doc-page h3/.test(mainJs)) {
  failures.push("src/assets/js/main.js: TOC is not generated from actual H2/H3 headings");
}

if (failures.length) {
  console.error(`Heading checks failed: ${failures.length}`);
  failures.slice(0, 80).forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log("Heading and TOC checks passed.");
