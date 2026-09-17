import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
export const repoRoot = path.resolve(scriptDir, "../..");
export const newRoot = path.join(repoRoot, "new");
export const legacyRelativePath = "current/10.113.21.71/wapidoc";
export const provenanceSourcePath = "current/<legacy-baseline>/wapidoc";
export const legacyRoot = path.join(repoRoot, legacyRelativePath);
export const provenancePath = path.join(newRoot, "dist/provenance.json");
const normalizedSourceRoot = path.join(newRoot, "src");

function sha256(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function filesUnder(root) {
  if (!fs.existsSync(root)) return [];
  const files = [];
  const visit = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) visit(fullPath);
      else if (entry.isFile()) files.push(fullPath);
    }
  };
  visit(root);
  return files;
}

function fileRecord(filePath, baseRoot) {
  const relativePath = path.relative(baseRoot, filePath).split(path.sep).join("/");
  const content = fs.readFileSync(filePath);
  return { path: relativePath, sha256: sha256(content), bytes: content.byteLength };
}

function manifestHash(records) {
  return sha256(records.map(({ path: filePath, sha256: hash }) => `${filePath}\0${hash}`).join("\n"));
}

function recordsFor(root, baseRoot = root, exclude = () => false) {
  return filesUnder(root).filter((filePath) => !exclude(filePath)).map((filePath) => fileRecord(filePath, baseRoot));
}

function configuredFiles() {
  return [
    "new/package.json",
    "new/eleventy.config.mjs",
    "new/openapitools.json",
    "new/redocly.yaml"
  ].filter((filePath) => fs.existsSync(path.join(repoRoot, filePath)));
}

export function buildProvenance() {
  const sourceFiles = recordsFor(legacyRoot);
  const normalizedSourceFiles = recordsFor(normalizedSourceRoot);
  const generatorFiles = recordsFor(path.join(newRoot, "scripts"), path.join(newRoot, "scripts"));
  const configurationFiles = configuredFiles().map((filePath) => fileRecord(path.join(repoRoot, filePath), newRoot));
  const outputFiles = recordsFor(path.join(newRoot, "dist"), path.join(newRoot, "dist"), (filePath) => filePath === provenancePath);
  const packageLock = fileRecord(path.join(newRoot, "package-lock.json"), newRoot);

  return {
    schema: "nios-documentation/provenance-v1",
    wapiVersion: "2.13.7",
    source: {
      path: provenanceSourcePath,
      exportDate: null,
      applianceBuild: null,
      archiveIdentity: null,
      treeSha256: manifestHash(sourceFiles),
      files: sourceFiles
    },
    normalizedSource: {
      path: "new/src",
      treeSha256: manifestHash(normalizedSourceFiles),
      files: normalizedSourceFiles
    },
    generator: {
      treeSha256: manifestHash(generatorFiles),
      files: generatorFiles
    },
    configuration: {
      treeSha256: manifestHash(configurationFiles),
      files: configurationFiles
    },
    packageLock: packageLock,
    output: {
      treeSha256: manifestHash(outputFiles),
      files: outputFiles
    }
  };
}

export function serializedProvenance() {
  return `${JSON.stringify(buildProvenance(), null, 2)}\n`;
}

export function writeProvenance() {
  fs.mkdirSync(path.dirname(provenancePath), { recursive: true });
  fs.writeFileSync(provenancePath, serializedProvenance(), "utf8");
}

export function checkProvenance() {
  if (!fs.existsSync(provenancePath)) throw new Error(`Missing ${path.relative(repoRoot, provenancePath)}`);
  const expected = serializedProvenance();
  const actual = fs.readFileSync(provenancePath, "utf8");
  if (actual !== expected) throw new Error(`${path.relative(repoRoot, provenancePath)} is stale`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const mode = process.argv[2] || "write";
  if (mode === "check") checkProvenance();
  else if (mode === "write") writeProvenance();
  else throw new Error(`Unknown provenance mode: ${mode}`);
}
