import test from "node:test";
import assert from "node:assert/strict";
import { quotedClauses, compareNode, buildAudit, checkBytes, pointerEscape } from "./audit-active-enum-impact.mjs";
import { hash, validateVersion, safeObjectPath, readSafe } from "./inventory-active-search.mjs";
import { plainText } from "./render-appliance-field-reference.mjs";
import { serialize } from "./compare-appliance-snapshot.mjs";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseAuditArgs } from "./audit-active-enum-impact.mjs";

test("quoted lists preserve spelling, punctuation and order", () => {
  for (const text of [
    "Valid values are: 'A', 'Unknown', 'SubstituteCName'.",
    "Valid values are: “A”, “Unknown”, or “SubstituteCName” ). prose",
    plainText("Valid values are: &quot;A&quot;, &#39;Unknown&#39; and ‘SubstituteCName’.")
  ]) assert.deepEqual(quotedClauses([text]).values, ["A", "Unknown", "SubstituteCName"]);
  assert.deepEqual(quotedClauses(["Valid values are: 'a.b', 'A/~/B'."]).values, ["a.b", "A/~/B"]);
});

test("explicit historical CLI mode rejects writes and ambiguous flags before generation", () => {
  assert.deepEqual(parseAuditArgs(["--check", "--baseline-snapshot"]), { check: true, write: false, baselineSnapshot: true });
  assert.deepEqual(parseAuditArgs([]), { check: false, write: false, baselineSnapshot: false });
  for (const args of [["--write", "--baseline-snapshot"], ["--check", "--write"], ["--check", "--check"], ["--unknown"]]) {
    assert.throws(() => parseAuditArgs(args));
  }
  const cli = fileURLToPath(new URL("./audit-active-enum-impact.mjs", import.meta.url));
  const result = spawnSync(process.execPath, [cli, "--baseline-snapshot", "--write"], { encoding: "utf8", timeout: 5000 });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Historical --baseline-snapshot refuses --write/);
});
test("historical audit check preserves canonical sealed report bytes", () => {
  const report = new URL("../sources/wapi-2.13.7.enum-extraction-impact.json", import.meta.url);
  const before = readFileSync(report);
  const cli = fileURLToPath(new URL("./audit-active-enum-impact.mjs", import.meta.url));
  const output = JSON.parse(execFileSync(process.execPath, [cli, "--baseline-snapshot", "--check"], { encoding: "utf8", timeout: 30000 }));
  assert.equal(output.mode, "historical-baseline-snapshot");
  assert.equal(output.sha256, "8d1ebd3dbe78ee2b9a8c479ffb11e1cff1e57a38d253a3007de3e336e17b2449");
  assert.deepEqual(readFileSync(report), before);
});
test("current audit explicitly fails closed after approved generator changes", () => {
  const cli = fileURLToPath(new URL("./audit-active-enum-impact.mjs", import.meta.url));
  const result = spawnSync(process.execPath, [cli, "--check"], { encoding: "utf8", timeout: 30000 });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /generator hash mismatch.*current audit fails closed.*--baseline-snapshot/);
  assert.equal(result.stdout, "");
});
test("ambiguous clauses are not invented values", () => {
  for (const text of ["Valid values are: A, B.", "Valid values are: 'A", "Valid values are: 'A' plus other values",
    "Valid values are: '&mystery;'.", "Valid values are:\n\nA", "Valid values are: 'A',"])
    assert.equal(quotedClauses([text]).classification, "manual-review", text);
  assert.equal(quotedClauses(["Other restrictions apply"]).classification, "no-valid-values-clause");
  assert.equal(quotedClauses(["Valid values are: 'A'. Valid values are: 'B'."]).classification, "manual-review");
  assert.equal(quotedClauses(["Valid values are: 'A'.", "Valid values are: 'B'."]).classification, "manual-review");
  assert.equal(quotedClauses(["Valid values are: 'A'.", "Valid values are: 'A'."]).clauses.length, 1);
});
test("missing enums and non-string nodes are distinct", () => {
  const evidence = quotedClauses(["Valid values are: 'A'."]);
  assert.equal(compareNode(evidence, { type: "string" }), "missing-enum");
  assert.equal(compareNode(evidence, { type: "array", enum: ["A"] }), "non-string-node");
  assert.equal(compareNode(evidence, { type: "string", enum: ["A"] }), "exact-match");
  assert.equal(compareNode(evidence, { type: "string", enum: ["B"] }), "enum-mismatch");
  assert.equal(pointerEscape("a~/b"), "a~0~1b");
});
function fixture() {
  const field = `<section id="f"><h3>x</h3><dl><dt class="sig-object" id="thing.x">x</dt></dl><p>Valid values are: 'A'.</p><p><strong>Type</strong></p><p>String.</p></section>`;
  const page = `Infobox Infoblox WAPI 2.13.7 documentation<h1>thing : thing</h1><section id="fields">${field}</section><section id="search-only-fields">${field}</section><section id="function-calls"><section id="run"><h3>run</h3><p><strong>Input fields</strong></p><p><strong>x</strong>String. Valid values are: ‘A’.</p><p><strong>Output fields</strong></p><p><strong>y</strong>String. Valid values are: ‘B’.</p></section></section>`;
  const contract = { info: { version: "2.13.7" }, paths: { "/thing": { post: { "x-wapi-functions": [{ name: "run", inputSchema: "#/components/schemas/ThingRunInput", outputSchema: "#/components/schemas/ThingRunOutput" }] } } },
    components: { schemas: {
      ThingResponse: { properties: { x: { type: "string" }, orphan: { type: "string", enum: ["Q"] }, nested: { items: { type: "string", enum: ["R"] } } } },
      ThingCreate: { properties: { x: { type: "string", enum: ["A"] } } },
      ThingRunInput: { properties: { x: { type: "string", enum: ["A"] } } },
      ThingRunOutput: { properties: { y: { type: "integer", enum: [1] } } },
      Control: { enum: ["Z"] }
    } } };
  const input = { label: "fixture", indexBytes: Buffer.from("Infoblox WAPI 2.13.7 documentation"),
    metadataBytes: Buffer.from(JSON.stringify([{ objectName: "thing", slug: "thing", sourcePath: "objects/thing.html" }])),
    pages: { "objects/thing.html": Buffer.from(page) }, generatorBytes: Buffer.from("fixture"),
    contractBytes: Buffer.from(JSON.stringify(contract)) };
  return { input, hashes: { generator: hash(input.generatorBytes), contract: hash(input.contractBytes) } };
}
test("ordinary and function direction joins, name dedup, reverse accounting and determinism", () => {
  const { input, hashes } = fixture(), report = buildAudit(input, hashes);
  assert.equal(report.occurrences.length, 4);
  assert.equal(report.occurrences[1].nodes.length, 0);
  assert.equal(report.occurrences[1].generatorSelection, "generator-name-dedup-selection");
  assert.equal(report.occurrences[2].nodes[0].classification, "exact-match");
  assert.equal(report.occurrences[3].nodes[0].classification, "non-string-node");
  assert.equal(report.totals.byNodeClassification["missing-enum"], 1);
  assert.equal(report.totals.enumInventory.unjoined, 2);
  assert.equal(report.totals.enumInventory["out-of-scope"], 1);
  const bytes = serialize(report);
  checkBytes(bytes, serialize(buildAudit(input, hashes)));
  assert.throws(() => checkBytes(bytes + " ", bytes), /drift/);
});
test("version, missing file, hash and path failures are explicit", async () => {
  const { input, hashes } = fixture();
  assert.throws(() => buildAudit(input), /hash mismatch/);
  assert.throws(() => buildAudit({ ...input, pages: {} }, hashes), /Missing source/);
  assert.throws(() => buildAudit({ ...input, indexBytes: Buffer.from("Infoblox WAPI 2.14 documentation") }, hashes), /2.13.7/);
  const wrongContract = JSON.parse(input.contractBytes);
  wrongContract.info.version = "2.14";
  const contractBytes = Buffer.from(JSON.stringify(wrongContract));
  assert.throws(() => buildAudit({ ...input, contractBytes }, { ...hashes, contract: hash(contractBytes) }), /contract-version-mismatch/);
  assert.throws(() => buildAudit({ ...input, pages: { "objects/thing.html": Buffer.from(input.pages["objects/thing.html"].toString().replace("2.13.7", "2.14")) } }, hashes), /2.13.7/);
  assert.throws(() => validateVersion("Infoblox WAPI 2.13.7 documentation Infoblox WAPI 2.14 documentation"));
  for (const p of ["../objects/x.html", "objects/../x.html", "/objects/x.html"]) assert.throws(() => safeObjectPath(p));
  await assert.rejects(readSafe("/definitely-not-existing-enum-audit-fixture", "objects/x.html"), /ENOENT/);
});
test("safe source refuses symlink components", async () => {
  const approved = "/private/var/folders/6y/ndp9mb5927d8nkh9blv96vfh0000gp/T/opencode";
  const base = await fs.stat(approved).then(() => approved).catch(error => { if (error.code !== "ENOENT") throw error; return os.tmpdir(); });
  const directory = await fs.mkdtemp(path.join(base, "enum-impact-test-"));
  try {
    await fs.mkdir(path.join(directory, "actual"));
    await fs.symlink(path.join(directory, "actual"), path.join(directory, "objects"));
    await assert.rejects(readSafe(directory, "objects/x.html"), /Symlink/);
  } finally { await fs.rm(directory, { recursive: true }); }
});
test("multiply joined contexts preserve source IDs and expose conflicting classifications", () => {
  for (const conflicting of [false, true]) {
    const { input, hashes } = fixture();
    const page = input.pages["objects/thing.html"].toString();
    const extra = `<p><strong>x</strong>String. Valid values are: ‘${conflicting ? "B" : "A"}’.</p>`;
    input.pages["objects/thing.html"] = Buffer.from(page.replace("<p><strong>Output fields</strong>", `${extra}<p><strong>Output fields</strong>`));
    const report = buildAudit(input, hashes);
    const diagnostic = report.joinDiagnostics.find(d => d.pointer.includes("ThingRunInput"));
    assert.equal(diagnostic.sourceOccurrenceIDs.length, 2);
    assert.equal(new Set(diagnostic.sourceOccurrenceIDs).size, 2);
    assert.equal(diagnostic.classification, conflicting ? "ambiguous-source-join" : "exact-match");
    assert.equal(report.totals.nodeContexts, 4);
    assert.equal(report.gaps.some(g => g.reason === "ambiguous-source-join"), conflicting);
    if (conflicting) assert.equal(report.totals.byNodeClassification["ambiguous-source-join"], 1);
    checkBytes(serialize(report), serialize(buildAudit(input, hashes)));
  }
});
