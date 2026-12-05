import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { invalidEnum, sourceLocation, operationContexts, reconcile, main, attachLive, pairedAssociation, attachHtml } from "./reconcile-wapi214-contract.mjs";
import { indexDocument } from "./official-wapi-source.mjs";

function fixture() {
  const document = { paths: { "/exact": { post: { requestBody: { content: { "application/json": { schema: { oneOf: [{ $ref: "#/components/schemas/A~1B" }, { $ref: "#/components/schemas/Other" }] } } } } } } },
    components: { schemas: { "A/B": { type: "object", properties: { "x~y": { type: "array", enum: ["one", "two"], items: { type: "string" } }, single: { type: "array", enum: ["label"], items: { type: "string", enum: ["label"] } }, vlan: { type: "object", enum: ["VLAN"] } } }, Other: { type: "object", properties: { "x~y": { type: "string", enum: ["ok"] } } } } } };
  const source = { lock: { category: "cat", sha256: "fixture", url: "fixture" }, document, index: indexDocument(document, "cat") };
  const candidate = { components: { schemas: Object.fromEntries(Object.entries(document.components.schemas).map(([k, v]) => [`cat__${k}`, v])) } };
  const problems = [["A~1B/properties/x~0y", 0], ["A~1B/properties/x~0y", 1], ["A~1B/properties/single", 0], ["A~1B/properties/vlan", 0]].map(([p, i]) => ({ ruleId: "no-enum-type-mismatch", severity: "error", location: [{ pointer: `#/components/schemas/cat__${p}/enum/${i}` }] }));
  return { source, candidate, lint: { problems } };
}
test("type mismatches are detected without inferring scalar enum semantics", () => {
  for (const node of [{ type: "array", enum: ["string"] }, { type: "array", enum: ["a", "b"] }, { type: "object", enum: ["VLAN"] }]) assert.equal(invalidEnum(node), true);
  assert.equal(invalidEnum({ type: "array", enum: [["a"]] }), false);
  assert.equal(invalidEnum({ type: "integer", enum: [1] }), false);
});
test("all nodes and diagnostics map exactly, escaping survives and source stays immutable", () => {
  const { source, candidate, lint } = fixture(), before = JSON.stringify(source);
  const result = reconcile([source], [source], candidate, lint);
  assert.equal(result.counts.nodes, 3);
  assert.equal(result.counts.mappedDiagnosticLocations, 4);
  assert.equal(result.counts.unmappedDiagnosticLocations, 0);
  assert.equal(JSON.stringify(source), before);
  assert.deepEqual(result, reconcile([source], [source], candidate, lint));
  assert.equal(sourceLocation(lint.problems[0].location[0].pointer, [source]).rawPointer, "#/components/schemas/A~1B/properties/x~0y/enum/0");
});
test("unrecognized locations remain explicit and wrong category never cross-matches", () => {
  const { source, candidate, lint } = fixture();
  lint.problems.push({ location: [{ pointer: "#/components/schemas/notcat__A~1B/enum/0" }] });
  const result = reconcile([source], [source], candidate, lint);
  assert.equal(result.unmappedDiagnostics.length, 1);
  assert.throws(() => reconcile([source], [source], candidate, {}), /problems array/);
});
test("alternatives remain separate and identical nested names do not cross-match", () => {
  const { source } = fixture();
  const targets = ["#/components/schemas/A~1B/properties/x~0y", "#/components/schemas/Other/properties/x~0y"];
  const { contexts } = operationContexts(source, targets);
  assert.equal(contexts.get(targets[0]).length, 1);
  assert.equal(contexts.get(targets[1]).length, 1);
  assert.ok(contexts.get(targets[0])[0].traversal.includes("0"));
  assert.ok(contexts.get(targets[1])[0].traversal.includes("1"));
  assert.equal(contexts.get(targets[0])[0].object, "exact");
  assert.ok(operationContexts(source, targets, { limit: 1 }).gaps.length);
});
test("stale enum values are explicit mapping errors", () => {
  const { source, candidate, lint } = fixture();
  const stale = structuredClone(candidate);
  stale.components.schemas["cat__A/B"].properties["x~y"].enum[0] = "stale";
  assert.equal(reconcile([source], [source], stale, lint).unmappedDiagnostics.length, 1);
});
test("pinned real inventory is 74 nodes / 314 diagnostics", { skip: !process.env.RECONCILE_REAL }, async () => {
  const report = await main([
    "--lint-meta", new URL("../test-results/wapi214-preview/reconciliation/lint-meta.json", import.meta.url).pathname,
    "--live-json", new URL("../test-results/live-wapi214/schedule-schemas.json", import.meta.url).pathname,
  ]);
  assert.equal(report.counts.nodes, 74);
  assert.equal(report.counts.diagnostics, 314);
  assert.equal(report.counts.mappedDiagnosticLocations, 314);
  assert.equal(report.counts.unmappedDiagnosticLocations, 0);
  assert.equal(report.counts.nodesWithoutDiagnostics, 0);
  assert.equal(report.counts.nodesWithoutOperationContexts, 0);
  assert.equal(report.traversalGaps.length, 0);
});
test("cached schema joins require exact object and whole property chain, preserving alternatives", async () => {
  const base = new URL("../test-results/wapi214-preview/reconciliation/", import.meta.url);
  await fs.mkdir(base, { recursive: true });
  const directory = await fs.mkdtemp(new URL("fixture-", base).pathname);
  const filename = `${directory}/result.json`;
  const context = (object, names, alternative = "0") => ({ object, traversal: ["requestBody", "content", "application/json", "schema", "oneOf", alternative, ...names.flatMap(n => ["properties", n])] });
  const report = { rows: [{ operationContexts: [context("network", ["settings", "weekdays"]), context("network", ["settings", "weekdays"], "1"), context("other", ["settings", "weekdays"]), context("network", ["result", "settings", "weekdays"])] }] };
  const before = JSON.stringify(report.rows[0].operationContexts);
  try {
    await fs.writeFile(filename, JSON.stringify({ version: "v2.14", tlsVerification: false, probes: [
      { object: "(root)", versionConfirmed: true, keys: ["supported_objects"] },
      { object: "network", schema: { status: "parsed", fields: [{ name: "settings", schema: { fields: [{ name: "weekdays", type: ["enum"], is_array: true, enum_values: ["MON"] }] } }] } },
    ], inventory: { advertised: ["network"] } }));
    await attachLive(report, filename);
    assert.equal(report.liveArtifact.matchedNodes, 1);
    assert.equal(report.liveArtifact.objectFieldMatches, 1);
    assert.deepEqual(report.rows[0].live.matches[0].contextIndices, [0, 1]);
    assert.equal(report.rows[0].live.unmatchedContexts.length, 2);
    assert.equal(report.rows[0].live.matches[0].field.is_array, true);
    assert.equal(JSON.stringify(report.rows[0].operationContexts), before);
    const absent = { rows: [] };
    await attachLive(absent, `${directory}/absent.json`);
    assert.equal(absent.liveArtifact.status, "unavailable");
  } finally { await fs.rm(directory, { recursive: true }); }
});
test("paired metadata rejects stale hashes/version/exit", () => {
  const expected = { candidateSha256: "a", lintSha256: "b", configSha256: "c", version: "2.39.0", exitCode: 1 };
  assert.match(pairedAssociation(expected, expected), /locked by supplied/);
  for (const key of Object.keys(expected)) assert.throws(() => pairedAssociation({ ...expected, [key]: "wrong" }, expected), /mismatch/);
});
test("HTML joins require exact normal-group signatures and canonical nested Type links", async () => {
  const base = new URL("../test-results/wapi214-preview/reconciliation/", import.meta.url);
  await fs.mkdir(base, { recursive: true });
  const directory = await fs.mkdtemp(new URL("html-fixture-", base).pathname);
  const field = (id, type, prose = "Authored description.") => `<section id="${id}-section"><h3>field</h3><dl><dt id="${id}">field</dt><dd></dd></dl><p>${prose}</p><p><strong>Type</strong></p>${type}<p><strong>Create</strong></p><p>The default is empty.</p></section>`;
  const link = '<p><a href="../additional/structs.html#struct-canonical">Canonical</a></p>';
  const fields = [
    field("exact.settings", link),
    field("exact.ambiguous", link + link),
    field("exact.external", '<p><a href="https://example.com/structs.html#struct-canonical">Bad</a></p>'),
    field("exact.traversal", '<p><a href="../../additional/structs.html#struct-canonical">Bad</a></p>'),
    field("exact.plain", "<p>String.</p>"),
  ].join("");
  const objectHtml = `<section id="object"><h1>exact : Exact object.</h1><section id="fields"><h2>Fields</h2>${fields}</section><section id="search-only-fields">${field("exact.searchonly", "<p>String.</p>")}</section></section>`;
  const structHtml = `<section id="canonical"><span id="struct-canonical"></span><h1>canonical:type : Canonical.</h1>${field("canonical.type.weekdays", "<p>Enum values array.</p><dl><dt>Valid values are:</dt><dd><ul><li><p>MON</p></li><li><p>TUE</p></li></ul></dd></dl>")}</section><section id="unrelated"><span id="struct-unrelated"></span><h1>unrelated:type : Other.</h1>${field("unrelated.type.onlyelsewhere", "<p>String.</p>")}</section>`;
  const context = (names, object = "exact", kind = "collection") => ({ object, kind, route: kind === "function" ? `/${object}/{ref}/do` : `/${object}`, traversal: names.flatMap(n => ["properties", n]) });
  const contexts = [
    context(["settings", "weekdays"]), context(["settings", "weekdays"]),
    context(["settings", "onlyelsewhere"]), context(["ambiguous", "weekdays"]),
    context(["searchonly"]), context(["result", "settings", "weekdays"]),
    context(["external", "weekdays"]), context(["traversal", "weekdays"]),
    context(["plain"], "wrong"), context(["plain"], "exact", "function"),
    context(["missing"]),
  ];
  try {
    await fs.mkdir(`${directory}/objects`); await fs.mkdir(`${directory}/additional`);
    await fs.writeFile(`${directory}/index.html`, "<title>Infoblox WAPI 2.14 documentation</title>");
    await fs.writeFile(`${directory}/objects/exact.html`, objectHtml);
    await fs.writeFile(`${directory}/objects/wrong.html`, objectHtml);
    await fs.writeFile(`${directory}/additional/structs.html`, structHtml);
    const report = { rows: [{ current: { enum: ["TUE", "MON"] }, operationContexts: contexts }] }, before = JSON.stringify(contexts);
    await attachHtml(report, directory);
    assert.equal(report.htmlArtifact.matchedNodes, 1);
    assert.equal(report.rows[0].html.matches.length, 1);
    assert.deepEqual(report.rows[0].html.matches[0].contextIndices, [0, 1]);
    assert.equal(report.rows[0].html.unmatchedContexts.length, contexts.length - 2);
    assert.equal(report.rows[0].html.matches[0].sourceEnumSetEquality, true);
    assert.equal(report.rows[0].html.matches[0].chain[1].signature, "canonical.type.weekdays");
    assert.equal(report.rows[0].html.matches[0].prose, "Authored description.");
    assert.equal(JSON.stringify(contexts), before);
    const rerun = { rows: [{ current: { enum: ["TUE", "MON"] }, operationContexts: contexts }] };
    await attachHtml(rerun, directory);
    assert.deepEqual(rerun, report);
    const conflict = { rows: [{ current: { enum: ["MON"] }, operationContexts: [context(["settings", "weekdays"]), context(["plain"])] }] };
    await attachHtml(conflict, directory);
    assert.equal(conflict.rows[0].html.status, "conflicting");
    assert.equal(conflict.rows[0].html.matches.length, 2);
    assert.match(conflict.rows[0].html.conflict, /no winner/);
    assert.equal(await fs.readFile(`${directory}/objects/exact.html`, "utf8"), objectHtml);
  } finally { await fs.rm(directory, { recursive: true }); }
});
