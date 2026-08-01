import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.resolve(__dirname, "../src/data/structures.json");
const htmlPath = path.resolve(__dirname, "../dist/reference/structs/index.html");
const failures = [];

if (!fs.existsSync(dataPath)) failures.push("src/data/structures.json does not exist. Run npm run generate first.");
if (!fs.existsSync(htmlPath)) failures.push("dist/reference/structs/index.html does not exist. Run npm run build first.");

if (!failures.length) {
  const structures = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const html = fs.readFileSync(htmlPath, "utf8");
  const navLinks = [...html.matchAll(/data-structure-anchor="([^"]+)"/g)].map((match) => match[1]);
  const categoryControls = [...html.matchAll(/data-structure-category="([^"]+)"/g)].map((match) => match[1]);
  const expectedCategoryIds = structures.categories.map((category) => category.id);

  if (!/data-structure-nav/.test(html)) failures.push("Structures page is missing data-structure-nav sidebar marker");
  if (!/data-structure-nav-expand/.test(html)) failures.push("Structures page is missing Expand all control");
  if (!/data-structure-nav-collapse/.test(html)) failures.push("Structures page is missing Collapse all control");
  if (!/id="structure-categories-heading"/.test(html)) failures.push("Structures page is missing category index heading");
  if (navLinks.length !== structures.total) failures.push(`expected ${structures.total} sidebar structure links, found ${navLinks.length}`);
  for (const id of expectedCategoryIds) {
    if (!categoryControls.includes(id)) failures.push(`missing structure category control ${id}`);
  }
  for (const structure of structures.structures) {
    if (!navLinks.includes(structure.anchor)) failures.push(`missing sidebar link for ${structure.anchor}`);
    if (!html.includes(`href="./index.html#${structure.anchor}"`)) failures.push(`missing rendered canonical structure link for ${structure.anchor}`);
  }
}

if (failures.length) {
  failures.slice(0, 80).forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log("Structure navigation checks passed.");
