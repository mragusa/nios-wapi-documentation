import test from "node:test";
import assert from "node:assert/strict";
import { hash } from "./inventory-active-search.mjs";
import { serialize } from "./compare-appliance-snapshot.mjs";
import { buildComparison, generate, resolvePointer } from "./compare-manual-enum-schema.mjs";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

function fixture() {
  const row = { id: "one", object: "o", field: "f", group: "standard-fields",
    sourceReference: "page#o.f", classification: "manual-review",
    nodes: [{ pointer: "#/components/schemas/O/properties/f", observedType: "string", observedEnum: ["a", "b"] }] };
  return { impact: { version: "2.13.7", occurrences: [row] },
    review: { version: "2.13.7", rows: [{ ...row, sourceLiteralTexts: ["a", "b"] }] },
    contract: { info: { version: "2.13.7" }, components: { schemas: { O: { properties: { f: { type: "string", enum: ["a", "b"] } } } } } } };
}
function run(f) {
  const impactBytes = JSON.stringify(f.impact);
  const reviewBytes = JSON.stringify({ ...f.review, provenance: { sealedReport: { sha256: hash(impactBytes) } } });
  return buildComparison({ impactBytes, reviewBytes, contractBytes: JSON.stringify(f.contract) },
    { impact: hash(impactBytes), review: hash(reviewBytes) });
}
const node = f => f.contract.components.schemas.O.properties.f;
test("categories, deltas and no mutation", () => {
  for (const [schema, category] of [
    [{ type: "string", enum: ["a", "b"] }, "exact-ordered"],
    [{ type: "string", enum: ["b", "a"] }, "ordered-only"],
    [{ type: "string", enum: ["a", "c"] }, "vocabulary-change"],
    [{ type: "string" }, "missing-enum-restriction"],
    [{ type: "integer", enum: [1] }, "non-string-type"],
  ]) {
    const f = fixture();
    Object.assign(node(f), schema);
    if (!Object.hasOwn(schema, "enum")) delete node(f).enum;
    Object.assign(f.impact.occurrences[0].nodes[0], { observedType: schema.type, observedEnum: schema.enum ?? null });
    const before = JSON.stringify(f), result = run(f);
    assert.equal(result.rows[0].nodes[0].classification, category);
    assert.equal(JSON.stringify(f), before);
    if (category === "vocabulary-change") {
      assert.deepEqual(result.rows[0].nodes[0].sourceOnlyValues, ["b"]);
      assert.deepEqual(result.rows[0].nodes[0].schemaOnlyValues, ["c"]);
    }
  }
});
test("join failures, ambiguity, drift, and malformed nodes fail closed", () => {
  for (const change of [
    f => f.review.rows.push(f.review.rows[0]),
    f => f.impact.occurrences.push(f.impact.occurrences[0]),
    f => { f.review.rows[0].id = "missing"; },
    f => { f.review.rows[0].group = "wrong"; },
    f => { f.impact.occurrences.push({ ...f.impact.occurrences[0], id: "other" }); },
    f => { node(f).enum = ["changed"]; },
    f => { node(f).type = "integer"; },
    f => { node(f).enum = "bad"; },
    f => { f.contract.components.schemas.O.properties.f = null; },
    f => { delete f.contract.components.schemas.O.properties.f; },
    f => { node(f).format = 1; },
    f => { f.impact.occurrences[0].nodes[0].pointer += "~2"; },
  ]) {
    const f = fixture(); change(f);
    assert.throws(() => run(f));
  }
});
test("valid escaping and own-property traversal", () => {
  const contract = { components: { schemas: { "A/B~C": { properties: { "a/b~c": { type: "string" } } } } } };
  assert.equal(resolvePointer(contract, "#/components/schemas/A~1B~0C/properties/a~1b~0c").type, "string");
  const inherited = Object.create(contract);
  assert.throws(() => resolvePointer(inherited, "#/components/schemas/A~1B~0C/properties/a~1b~0c"));
});
test("unprojected sources and unrelated contract drift", () => {
  const f = fixture();
  f.impact.occurrences[0].nodes = [];
  assert.equal(run(f).totals.unprojectedSourceOccurrences, 1);
  const before = run(f);
  f.contract.description = "unrelated";
  const after = run(f);
  assert.deepEqual(after.rows, before.rows);
  assert.notEqual(after.provenance.contract.sha256, before.provenance.contract.sha256);
});
test("seals cannot be bypassed by default", () => {
  assert.throws(() => buildComparison({ reviewBytes: "{}", impactBytes: "{}", contractBytes: "{}" }), /Sealed/);
});
test("actual cohort totals and deterministic reproduction", async () => {
  const a = await generate({ baselineSnapshot: true }), b = await generate({ baselineSnapshot: true });
  assert.equal(serialize(a), serialize(b));
  assert.equal(serialize(a), readFileSync(new URL('../sources/wapi-2.13.7.manual-enum-schema-comparison.json', import.meta.url), 'utf8'));
  assert.deepEqual(a.totals, {
    recognizedSourceOccurrences: 397, projectedSourceOccurrences: 353, unprojectedSourceOccurrences: 44,
    unprojectedByGroup: { "search-only-fields": 44 }, uniqueNodeContexts: 676,
    classifications: { "exact-ordered": 393, "missing-enum-restriction": 9, "non-string-type": 73, "vocabulary-change": 201 },
    contextsWithFormat: 0,
  });
});
test("current mode remains honest about historical cohort drift", async () => {
  await assert.rejects(generate(), /Historical cohort type\/enum drift/);
  for (const args of [[], ["--check"]]) {
    const result = spawnSync(process.execPath, [new URL('./compare-manual-enum-schema.mjs', import.meta.url).pathname, ...args], { encoding: "utf8" });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Historical cohort type\/enum drift/);
  }
});
test("explicit historical CLI reproduces report and refuses writes", () => {
  const script = new URL('./compare-manual-enum-schema.mjs', import.meta.url).pathname;
  assert.equal(spawnSync(process.execPath, [script, "--baseline-snapshot", "--check"]).status, 0);
  const result = spawnSync(process.execPath, [script, "--baseline-snapshot", "--write"], { encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /cannot be written/);
});
