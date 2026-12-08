import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { readActiveEnumBaseline } from "./active-enum-baseline.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const hash = (s) => crypto.createHash("sha256").update(s).digest("hex");
const proposalSha256 = "1d392ca9c71cb2fc4102917e0caf8f5b2fce04309cc8a18003febc32cffbe700";
const preservedProposal = path.join(root, "new/test-results/java-date-enum-repair-proposal.immutable.json");
const recorded = JSON.parse(read("new/sources/wapi-2.13.7-date-enum-approval.json"));
assert.equal(recorded.proposalSha256, proposalSha256);
let proposal;
if (fs.existsSync(preservedProposal)) {
  const text = fs.readFileSync(preservedProposal, "utf8");
  assert.equal(hash(text), proposalSha256);
  proposal = JSON.parse(text);
} else {
  // A clean checkout uses the reviewed, tracked approval inventory.
  proposal = {
    activeSpecSha256: recorded.schemaBaselineSha256,
    generatorSha256: recorded.generatorBaselineSha256,
    targets: recorded.targets.map((target) => ({ pointer: target.pointer, enum: target.sourceEnum }))
  };
}
const generator = readActiveEnumBaseline("generator").toString("utf8");
// Historical proof: reconstruct the exact pre-date-repair generator from
// sealed date-repaired history, not from today's approval-hook generator.
const generatorBaseline = generator.replace(/  \/\/ Normal fields declare "String";[\s\S]*?    delete schema\.format;\n  }\n/, "");
assert.equal(hash(generatorBaseline), proposal.generatorSha256);
function load(source) {
  const code = source.replace(/^import .*;\n/gm, "")
    .replace('const __dirname = path.dirname(fileURLToPath(import.meta.url));', `const __dirname = ${JSON.stringify(path.join(root, "new/scripts"))};`)
    .replace(/fs.writeFileSync\(path.join\(srcRoot, "openapi.json"\)[^\n]+/, "")
    .replace(/console.log\(`Generated[^\n]+/, "");
  return vm.runInNewContext(`${code}\n;({schemaForType, parsedObjects, objectSchemas, functionSchemas, enumValues, openapi});`, { fs, path, process });
}
// "current" below is the historical date-repaired side of this sealed proof.
// Current generated-artifact retention is tested in approved-active-enum-output.
const current = load(generator);
const old = load(generatorBaseline);
const baselineText = `${JSON.stringify(old.openapi, null, 2)}\n`;
assert.equal(hash(baselineText), proposal.activeSpecSha256);
const plain = (x) => JSON.parse(JSON.stringify(x));
for (const [type, desc] of [
  ["Timestamp", "Valid values are: NOW, LATER."],
  ["String", "The timestamp."],
  ["Integer", "Valid values are: UPDATE, TIME."],
  ["List of String", "Valid values are: UPDATE, TIME."],
  ["String or null", "Optional value."],
  ["Date-time", "A date-time enum. Valid values are: NOW, LATER."]
]) assert.deepEqual(plain(current.schemaForType(type, desc)), plain(old.schemaForType(type, desc)));
assert.deepEqual(plain(current.schemaForType("String", "Valid values are: TIME, UPDATE.")), { type: "string", enum: ["TIME", "UPDATE"] });
assert.deepEqual(plain(current.schemaForType("( String. Valid values are: TIME, UPDATE. )")), { type: "string", enum: ["TIME", "UPDATE"] });
assert.deepEqual(plain(current.schemaForType("String or null", "Valid values are: TIME, UPDATE.")), { type: "string", enum: ["TIME", "UPDATE"] });
const at = (obj, pointer) => pointer.slice(2).split("/").reduce((v, k) => v[k.replace(/~1/g, "/").replace(/~0/g, "~")], obj);
const evidence = [];
for (const target of proposal.targets) {
  const [, , schema, , fieldName] = target.pointer.slice(2).split("/");
  const matches = [];
  for (const object of current.parsedObjects) {
    const schemas = current.objectSchemas(object, object);
    if (schemas[schema]?.properties[fieldName]) {
      for (const field of object.fields.filter((f) => f.name === fieldName)) {
        matches.push({ object, field, group: field.mode, direction: null, func: null });
      }
    }
    for (const func of object.functions) {
      const schemas = current.functionSchemas(object, func);
      if (!schemas[schema]?.properties[fieldName]) continue;
      const direction = schema.endsWith("Input") ? "input" : "output";
      for (const field of func[direction].filter((f) => f.name === fieldName)) {
        matches.push({ object, field, group: "function-calls", direction, func });
      }
    }
  }
  assert.equal(matches.length, 1, target.pointer);
  const { object, field, group, direction, func } = matches[0];
  const sourcePath = `current/10.113.21.71/wapidoc/${object.sourcePath}`;
  const html = read(sourcePath);
  const declaredType = direction ? field.text : field.type;
  const sourceEnums = plain(current.enumValues(direction ? field.text : `${field.type} ${field.description}`));
  assert.match(declaredType, /^(?:String\b|\(\s*String\s*\.)/i);
  assert.deepEqual(sourceEnums, target.enum);
  // Read the canonical signature/section anchor from the matching source,
  // rather than constructing one from an OpenAPI schema name.
  const anchor = direction ? func.id : [...html.matchAll(/<dt class="sig sig-object wapi" id="([^"]+)"/g)]
    .map((m) => m[1]).find((id) => id === `${object.objectName}.${field.name}`);
  assert.ok(anchor && html.includes(`id="${anchor}"`), target.pointer);
  const node = at(JSON.parse(baselineText), target.pointer);
  assert.equal(node.format, "date-time");
  evidence.push({ pointer: target.pointer, status: "confirmed-literal-string-enum", object: object.objectName,
    field: field.name, group, function: func?.name ?? null, direction, sourcePath, anchor,
    sourceSha256: hash(html), declaredType, sourceEnum: sourceEnums, enumMatch: true,
    preFormatNodeSha256: hash(JSON.stringify(node)) });
}
const before = JSON.parse(baselineText);
const after = plain(current.openapi);
for (const target of evidence) delete at(before, target.pointer).format;
assert.deepEqual(after, before, "Only approved format deletions may change the full contract");
assert.equal(after.info.version, "2.13.7");
const computedEvidence = {
  proposalSha256, schemaBaselineSha256: hash(baselineText),
  generatorBaselineSha256: hash(generatorBaseline), generatorSha256: hash(generator),
  nodeHashEncoding: "SHA-256 of JSON.stringify(node), before format deletion",
  unsupported: [], targets: evidence
};
assert.deepEqual(recorded, computedEvidence, "Recorded historical approval evidence must remain immutable");
console.log(`Verified ${evidence.length} historical source-backed format deletions; full historical contract comparison passed.`);
