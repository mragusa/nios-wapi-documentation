import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(__dirname, "../dist");
const checks = [
  ["skip link", /class="skip-link"/],
  ["theme button label", /aria-label="Color theme: (?:system|light|dark)\./],
  ["navigation label", /aria-label="Documentation navigation"/],
  ["search label", /for="site-search"/]
];

const representative = [
  path.join(dist, "index.html"),
  path.join(dist, "getting-started/authentication/index.html"),
  path.join(dist, "getting-started/nios-go-client/index.html"),
  path.join(dist, "reference/objects/record-a/index.html")
].filter((file) => fs.existsSync(file));

if (!representative.length) {
  console.error("No representative HTML files found for accessibility smoke checks.");
  process.exit(1);
}

const failures = [];
for (const file of representative) {
  const html = fs.readFileSync(file, "utf8");
  for (const [name, pattern] of checks) {
    if (!pattern.test(html)) failures.push(`${path.relative(dist, file)}: missing ${name}`);
  }
}

if (!representative.some((file) => /role="tablist"/.test(fs.readFileSync(file, "utf8")))) {
  failures.push("representative pages: missing code-example tablist");
}

if (failures.length) {
  failures.forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log("Accessibility smoke checks passed.");
