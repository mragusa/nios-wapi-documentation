import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = path.resolve(__dirname, "../src");
const structuresPath = path.join(srcRoot, "data/structures.json");
const objectsPath = path.join(srcRoot, "data/objects.json");
const objectContentDir = path.join(srcRoot, "content/reference/objects");
const failures = [];

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function walkMarkdown(dir) {
  return fs.readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => path.join(dir, file));
}

if (!fs.existsSync(structuresPath)) failures.push("src/data/structures.json does not exist. Run npm run generate first.");
if (!fs.existsSync(objectsPath)) failures.push("src/data/objects.json does not exist. Run npm run generate first.");

if (!failures.length) {
  const structures = readJson(structuresPath);
  const objects = readJson(objectsPath);
  const anchors = new Set(structures.structures.map((structure) => structure.anchor));
  const categoryAnchors = new Set(structures.categories.flatMap((category) => category.structures.map((structure) => structure.anchor)));
  const objectStructureRefs = objects.flatMap((object) => object.structureRefs || []);
  const objectStructureEdges = objects.flatMap((object) => object.structureFields || []).flatMap((field) => field.structureRefs || []);
  let markdownLinkCount = 0;

  if (structures.total !== 254) failures.push(`expected 254 structures, found ${structures.total}`);
  if (anchors.size !== structures.total) failures.push("structure anchors must be unique");
  for (const structure of structures.structures) {
    if (!categoryAnchors.has(structure.anchor)) failures.push(`${structure.anchor}: missing from category navigation data`);
    for (const ref of structure.nestedRefs || []) {
      if (!anchors.has(ref)) failures.push(`${structure.anchor}: nested reference ${ref} does not exist`);
    }
    for (const usage of structure.usedBy || []) {
      if (!usage.href || !usage.href.includes("#")) failures.push(`${structure.anchor}: usage missing deep link`);
    }
  }
  for (const ref of objectStructureRefs) {
    if (!anchors.has(ref)) failures.push(`object metadata references missing structure ${ref}`);
  }

  for (const file of walkMarkdown(objectContentDir)) {
    const markdown = fs.readFileSync(file, "utf8");
    for (const match of markdown.matchAll(/\/reference\/structs\/#(struct-[A-Za-z0-9._:-]+)/g)) {
      markdownLinkCount += 1;
      if (!anchors.has(match[1])) failures.push(`${path.relative(srcRoot, file)}: missing structure target ${match[1]}`);
    }
  }

  if (objectStructureEdges.length < 550) failures.push(`expected at least 550 object/function structure relationships, found ${objectStructureEdges.length}`);
  if (markdownLinkCount < 500) failures.push(`expected at least 500 object Markdown structure links, found ${markdownLinkCount}`);
}

if (failures.length) {
  failures.slice(0, 80).forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log("Structure relationship checks passed.");
