import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { invalidEnum, sourceLocation, operationContexts, reconcile, main, attachLive, pairedAssociation, attachHtml, attachFunctionHtml } from "./reconcile-wapi214-contract.mjs";
import { indexDocument } from "./official-wapi-source.mjs";
import { COPY_SELECTOR_TARGETS, COPY_SELECTOR_EVIDENCE_SHA256 } from "./overlay-official-openapi.mjs";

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
test("resolved copy selectors retain both exact approval contexts and evidence", () => {
  const { source, candidate, lint } = fixture();
  const report = reconcile([source], [source], candidate, lint);
  const copies = report.resolvedFunctionEnums.filter(r => r.evidence === "wapi-2.14.copy-selector-approval-evidence.json");
  assert.equal(copies.length, 2);
  for (const [i, row] of copies.entries()) {
    assert.deepEqual(row.operationContexts, [COPY_SELECTOR_TARGETS[i].operationContext]);
    assert.deepEqual(row.functionEvidence, COPY_SELECTOR_TARGETS[i]);
    assert.equal(row.evidenceSha256, COPY_SELECTOR_EVIDENCE_SHA256);
  }
  assert.equal(report.resolvedFunctionEnums.reduce((n, r) => n + r.operationContexts.length, 0), 3);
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
test("unresolved shape quarantine persists independently of enum lint without traversing provenance", () => {
  const { source, candidate } = fixture();
  const derived = { ...source, document: structuredClone(source.document) };
  // Keep one shape target and no remaining invalid enum nodes.
  const schemas = derived.document.components.schemas;
  for (const schema of Object.values(schemas)) for (const node of Object.values(schema.properties)) delete node.enum;
  const node = schemas["A/B"].properties["x~y"];
  node["x-wapi-unresolved-shape"] = true;
  node["x-wapi-original-structural-schema"] = structuredClone(source.document.components.schemas["A/B"].properties["x~y"]);
  const before = JSON.stringify({ source, derived });
  const report = reconcile([source], [derived], candidate, { problems: [] });
  assert.equal(report.rows.length, 0);
  assert.equal(report.unresolvedShapes.length, 1);
  assert.deepEqual(report.shapeCounts, { nodes: 1, arrays: 1, objects: 0, operationContexts: 1 });
  assert.equal(report.status, "blocked");
  assert.equal(report.contractBlockers.blocked, true);
  assert.equal(report.contractBlockers.lintDiagnostics, 0);
  assert.equal(report.unresolvedShapes[0].rawPointer, "#/components/schemas/A~1B/properties/x~0y");
  assert.equal(report.unresolvedShapes[0].current.items.type, "string");
  assert.deepEqual(report.unresolvedShapes[0].originalProvenance.node.enum, ["one", "two"]);
  assert.deepEqual(reconcile([source], [derived], candidate, { problems: [] }), report);
  assert.equal(JSON.stringify({ source, derived }), before);
  node.enum = ["one", "two"];
  const mixed = reconcile([source], [derived], candidate, { problems: [] });
  assert.equal(mixed.rows.length, 1);
  assert.equal(mixed.unresolvedShapes.length, 1);
  assert.equal(mixed.shapeCounts.operationContexts, 1);
  assert.deepEqual(mixed.rows[0].operationContexts, mixed.unresolvedShapes[0].operationContexts);
  delete node["x-wapi-original-structural-schema"];
  assert.throws(() => reconcile([source], [derived], candidate, { problems: [] }), /inconsistent unresolved shape/);
  node["x-wapi-original-structural-schema"] = [];
  assert.throws(() => reconcile([source], [derived], candidate, { problems: [] }), /inconsistent unresolved shape/);
  node["x-wapi-original-structural-schema"] = {};
  assert.throws(() => reconcile([source], [derived], candidate, { problems: [] }), /original differs/);
  delete node["x-wapi-unresolved-shape"];
  delete node["x-wapi-original-structural-schema"];
  delete node.enum;
  const clear = reconcile([source], [derived], candidate, { problems: [] });
  assert.equal(clear.status, "not-established");
  assert.match(clear.contractBlockers.publicationReadiness, /other release gates/);
});
test("pinned real inventory is 1 enum node / 5 diagnostics plus unchanged 58 shape blockers", { skip: !process.env.RECONCILE_REAL }, async () => {
  const report = await main([
    "--lint-meta", new URL("../test-results/wapi214-preview/reconciliation/paired-lint-metadata.json", import.meta.url).pathname,
    "--live-json", new URL("../test-results/live-wapi214/schedule-schemas.json", import.meta.url).pathname,
  ]);
  assert.equal(report.counts.nodes, 1);
  assert.equal(report.counts.diagnostics, 5);
  assert.equal(report.counts.mappedDiagnosticLocations, 5);
  assert.deepEqual(report.shapeCounts, { nodes: 58, arrays: 56, objects: 2, operationContexts: 341 });
  assert.equal(report.unresolvedShapes.filter(r => r.functionEvidence).length, 9);
  assert.equal(report.contractBlockers.blocked, true);
  assert.equal(report.status, "blocked");
  assert.equal(report.counts.unmappedDiagnosticLocations, 0);
  assert.equal(report.counts.nodesWithoutDiagnostics, 0);
  assert.equal(report.counts.nodesWithoutOperationContexts, 0);
  assert.equal(report.traversalGaps.length, 0);
  assert.equal(report.functionHtmlArtifact.matchedNodes, 1);
  assert.equal(report.functionHtmlArtifact.typeConflicts, 1);
  assert.equal(report.resolvedFunctionEnums.length, 3);
  assert.equal([...report.rows, ...report.unresolvedShapes, ...report.resolvedFunctionEnums]
    .reduce((n, row) => n + row.operationContexts.length, 0), 345);
  const syslog = report.resolvedFunctionEnums[0].functionEvidence;
  assert.equal(syslog.explicitTypeEnumLists[0].length, 44);
  assert.equal(syslog.sourceEnumSetEquality, true);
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
test("cached schema excludes function input and response collisions before deduplication", async () => {
  const base = new URL("../test-results/wapi214-preview/reconciliation/", import.meta.url);
  await fs.mkdir(base, { recursive: true });
  const directory = await fs.mkdtemp(new URL("function-fixture-", base).pathname);
  const filename = `${directory}/result.json`;
  const context = (route, kind, response = false, names = ["vlans"], method = "post") => ({
    object: "network", route, ...(kind ? { kind } : {}), method,
    traversal: [...(response ? ["responses", "200", "content", "application/json", "schema"] : ["requestBody", "content", "application/json", "schema"]), ...names.flatMap(name => ["properties", name])],
  });
  const functions = [
    context("/network/{ref}/next_available_vlan", "function"),
    context("/network/{ref}/next_available_vlan", "function", true),
    context("/network", "function"),
    context("/network/{ref}/next_available_vlan", undefined, true),
    context("/network/next_available_vlan", undefined),
  ];
  const normal = [
    context("/network", "collection", true, ["vlans"], "get"),
    context("/network/{ref}", "reference", false, ["vlans"], "put"),
  ];
  const artifact = { version: "v2.14", probes: [
    { object: "(root)", versionConfirmed: true },
    { object: "network", schema: { status: "parsed", fields: [{ name: "vlans", type: ["vlanlink"] }] } },
  ] };
  try {
    await fs.writeFile(filename, JSON.stringify(artifact));
    for (const functionFirst of [true, false]) {
      const contexts = functionFirst ? [...functions, ...normal] : [...normal, ...functions];
      const report = { rows: [{ operationContexts: contexts }] }, before = JSON.stringify(contexts);
      await attachLive(report, filename);
      const live = report.rows[0].live;
      assert.equal(live.matches.length, 1);
      assert.deepEqual(live.matches[0].contextIndices, functionFirst ? [5, 6] : [0, 1]);
      assert.equal(live.unmatchedContexts.length, functions.length);
      for (const unmatched of live.unmatchedContexts) {
        assert.match(unmatched.reason, /function context/);
        assert.ok(functions.includes(contexts[unmatched.contextIndex]));
      }
      assert.equal(JSON.stringify(contexts), before);
    }
    const onlyFunctions = { rows: [{ operationContexts: functions }] };
    await attachLive(onlyFunctions, filename);
    assert.equal(onlyFunctions.rows[0].live.status, "unmapped");
    assert.deepEqual(onlyFunctions.rows[0].live.matches, []);
    assert.equal(onlyFunctions.liveArtifact.objectFieldMatches, 0);
    const wrapped = { rows: [{ operationContexts: [context("/network", "collection", true, ["result", "vlans"])] }] };
    await attachLive(wrapped, filename);
    assert.deepEqual(wrapped.rows[0].live.matches, []);
    assert.match(wrapped.rows[0].live.unmatchedContexts[0].reason, /whole exact field chain/);
    for (const invalid of [{ ...artifact, version: "v2.13" }, { ...artifact, probes: artifact.probes.slice(1) }]) {
      await fs.writeFile(filename, JSON.stringify(invalid));
      const report = { rows: [{ operationContexts: normal }] };
      await attachLive(report, filename);
      assert.equal(report.liveArtifact.status, "unavailable");
      assert.equal(report.rows[0].live.status, "unavailable");
    }
  } finally { await fs.rm(directory, { recursive: true }); }
});
test("function HTML uses exact owner, direction and bounded parameters without ordinary fallback", async () => {
  const base = new URL("../test-results/wapi214-preview/reconciliation/", import.meta.url);
  const directory = await fs.mkdtemp(new URL("function-html-fixture-", base).pathname);
  const parameter = '<p><strong>values</strong> ( String. Valid values are: “A”, “B” ) Authored prose.</p>';
  const section = body => `<section id="run"><h3>run</h3><p><strong>Input fields</strong></p>${body}<p><strong>Output fields</strong></p><p><strong>values</strong> ( Object array. ) Output prose.</p></section>`;
  const page = body => `<section id="owner"><h1>exact : Object.</h1>${body}</section>`;
  const context = (response = false, names = ["values"]) => ({ object: "exact", kind: "function", route: "/exact/{ref}/run", traversal: [response ? "responses" : "requestBody", ...names.flatMap(n => ["properties", n])] });
  const report = contexts => ({ rows: [{ current: { type: "array", enum: ["B", "A"] }, operationContexts: contexts }] });
  try {
    await fs.mkdir(`${directory}/objects`); await fs.mkdir(`${directory}/additional`);
    await fs.writeFile(`${directory}/index.html`, "Infoblox WAPI 2.14 documentation");
    await fs.writeFile(`${directory}/objects/exact.html`, page(section(parameter)));
    const result = report([context(), context()]);
    await attachFunctionHtml(result, directory);
    assert.equal(result.functionHtmlArtifact.matchedNodes, 1);
    assert.equal(result.functionHtmlArtifact.typeConflicts, 1);
    assert.equal(result.rows[0].functionHtml.matches[0].sourceEnumSetEquality, true);
    assert.deepEqual(result.rows[0].functionHtml.matches[0].contextIndices, [0, 1]);
    const output = report([context(true)]);
    await attachFunctionHtml(output, directory);
    assert.equal(output.rows[0].functionHtml.matches[0].documentationTypingHint, "object-array");
    for (const body of [section(parameter + parameter), section(parameter) + section(parameter), '<section id="fields">' + parameter + '</section>', section(parameter).replace("Input fields", "Output fields"), section(parameter).replace("String. Valid values are: “A”, “B”", '<a href="https://example.com/struct">Struct</a>')]) {
      await fs.writeFile(`${directory}/objects/exact.html`, page(body));
      const rejected = report([context()]);
      await attachFunctionHtml(rejected, directory);
      assert.equal(rejected.rows[0].functionHtml.status, "unmapped");
    }
    await fs.writeFile(`${directory}/objects/exact.html`, page(section('<p><strong>values</strong> ( A/An <a href="../additional/structs.html#struct-syslogserver">Syslog</a> struct. ) Nested prose.</p>')));
    await fs.writeFile(`${directory}/additional/structs.html`, '<section id="struct"><span id="struct-syslogserver"></span><h1>syslogserver : Struct.</h1><section id="category"><dl><dt id="syslogserver.category_list">category_list</dt></dl><p>Categories.</p><p><strong>Type</strong></p><p>Enum array.</p><dl><dt>Valid values are:</dt><dd><ul><li>A</li><li>B</li></ul></dd></dl></section></section>');
    const nested = report([context(false, ["values", "category_list"])]);
    await attachFunctionHtml(nested, directory);
    assert.equal(nested.rows[0].functionHtml.matches[0].chain.length, 2);
    assert.equal(nested.rows[0].functionHtml.matches[0].sourceEnumSetEquality, true);
    const wrapped = report([context(false, ["result", "values"])]);
    await attachFunctionHtml(wrapped, directory);
    assert.equal(wrapped.rows[0].functionHtml.status, "unmapped");
    await fs.writeFile(`${directory}/objects/exact.html`, page(section(parameter)).replace("exact :", "wrong :"));
    const wrong = report([context()]);
    await attachFunctionHtml(wrong, directory);
    assert.equal(wrong.rows[0].functionHtml.status, "unmapped");
    await fs.writeFile(`${directory}/index.html`, "Infoblox WAPI 2.13 documentation");
    await assert.rejects(attachFunctionHtml(report([context()]), directory), /version not confirmed/);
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
