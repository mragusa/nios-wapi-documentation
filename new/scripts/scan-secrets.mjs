import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const targets = ["src", "scripts", "dist", "README.md", "package.json", "index.html"].map((entry) => path.join(root, entry));
const patterns = [
  /admin:testpw/i,
  /admin:infoblox/i,
  /XjarTlx1NcM/i,
  /password\s*[:=]\s*["'][^"'<>]{6,}["']/i,
  /-----BEGIN (?:RSA |OPENSSH |EC |DSA )?PRIVATE KEY-----/
];
const failures = [];

function walk(filePath, files = []) {
  if (!fs.existsSync(filePath)) return files;
  const stat = fs.statSync(filePath);
  if (stat.isDirectory()) {
    for (const entry of fs.readdirSync(filePath)) walk(path.join(filePath, entry), files);
  } else if (stat.isFile()) {
    files.push(filePath);
  }
  return files;
}

for (const target of targets) {
  for (const file of walk(target)) {
    if (path.basename(file) === "scan-secrets.mjs") continue;
    if (path.relative(root, file).startsWith("dist/assets/swagger-ui/")) continue;
    if (/\.(png|jpg|jpeg|gif|ico|svg|woff2?)$/i.test(file)) continue;
    const text = fs.readFileSync(file, "utf8");
    patterns.forEach((pattern) => {
      if (pattern.test(text)) failures.push(`${path.relative(root, file)} matched ${pattern}`);
    });
  }
}

if (failures.length) {
  console.error("Potential secrets found:");
  failures.forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log("Secret scan passed for new documentation files.");
