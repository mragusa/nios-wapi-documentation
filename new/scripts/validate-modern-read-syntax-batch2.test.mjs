import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { generate, bindSelection, assertBatch2ReviewBinding, scriptPath } from "./validate-modern-read-syntax-batch2.mjs";
import { generate as generateReview, artifactPath as reviewPath, pagePins, priorPins, indexPath, catalog } from "./review-modern-read-examples-batch2.mjs";
import { catalog as originalCatalog } from "./review-modern-read-examples.mjs";
import { withIsolation, runParser, probeTool, limits, assertArtifact } from "./validate-modern-read-syntax.mjs";
import { serialize } from "./inventory-documentation-examples.mjs";
import { hash } from "./inventory-active-search.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const harnessPath = "new/scripts/validate-modern-read-syntax.mjs";
const metadata = status => ({ status, errorCount: status === "accepted" ? 0 : 1,
  errors: status === "accepted" ? [] : [{ line: 1, column: 1 }],
  errorType: status === "accepted" ? null : "SyntaxError" });
const probe = name => ({ name, status: "available", version: "1.2.3", executable: "/trusted/parser" });
const fakeParse = (tool, body) => metadata(["if then\n", "if:\n", "function {\n"].includes(body) ? "rejected" : "accepted");

test("batch2 adapter reuses generic collector, binds exact disjoint cohort and retains version distinctions", async () => {
  const probes = [], parsed = [];
  const actual = await generate(root, {
    probe: name => { probes.push(name); return probe(name); },
    parse: (tool, body) => { parsed.push({ name: tool.name, hash: hash(body) }); return fakeParse(tool, body); },
  });
  assert.deepEqual(probes, ["bash", "python", "powershell"]); // No Go/Rust probes.
  assert.equal(parsed.length, 70); // 64 selected parser calls plus six synthetic controls.
  assert.deepEqual(actual.stats.outcomes, { accepted: 64, rejected: 0, unavailable: 0, deferred: 32 });
  assert.deepEqual(actual.records.map(r => r.id), catalog.map(r => r.id));
  assert.equal(actual.records.some(r => originalCatalog.some(old => old.id === r.id)), false);
  for (const [key, sourcePath] of [["script", scriptPath], ["reusableHarness", harnessPath], ["sourceFormReview", reviewPath]]) {
    assert.equal(actual.inputs[key].sha256, hash(await fs.readFile(path.join(root, sourcePath))));
  }
  for (const r of actual.records) {
    assert.equal(r.sourceVersion.status, "unknown");
    assert.equal(r.independentStages.runtime, "unknown");
    assert.equal(r.independentStages.runnable, "not-established");
    assert.equal("body" in r, false);
    if (["go", "rust"].includes(r.language)) assert.equal(r.syntax.status, "deferred");
    else assert(parsed.some(p => p.hash === r.bodySha256));
    if (r.language === "curl") assert.equal(r.syntax.reason, "shell-grammar-only-not-curl-cli-validation");
    if (["python", "go"].includes(r.language)) {
      assert.deepEqual(r.explicitRequestVersions, []);
      assert.equal(r.sdkVersionConfiguration.authoredDefault, "2.13.7");
      assert.equal(r.sdkVersionConfiguration.effectiveWireVersion, "unknown");
    }
  }
  assert.equal(JSON.stringify(actual).includes("/trusted/"), false);
});

test("all review, page, body, locator and population failures happen before any parser probe", async () => {
  await withIsolation(async child => {
    const files = [indexPath, reviewPath, scriptPath, harnessPath,
      "new/scripts/review-modern-read-examples-batch2.mjs",
      ...priorPins.map(p => p.sourcePath), ...pagePins.map(p => p.sourcePath)];
    for (const relative of files) {
      await fs.mkdir(path.dirname(path.join(child, relative)), { recursive: true });
      await fs.copyFile(path.join(root, relative), path.join(child, relative));
    }
    const edits = [
      [reviewPath, b => Buffer.concat([b, Buffer.from("\n")])],
      [pagePins[0].sourcePath, b => Buffer.concat([b, Buffer.from("\n")])],
      [pagePins[0].sourcePath, b => { b[catalog[0].locators.bodyStartByte] = 255; return b; }],
      ...[
        r => { r.bodySha256 = "0".repeat(64); },
        r => { r.locators.bodyStartByte++; },
        r => { r.locators.bodyEndLine++; },
        r => { r.headingPath = ["changed"]; },
      ].map(mutate => [indexPath, b => {
        const j = JSON.parse(b); mutate(j.records.find(r => r.id === catalog[0].id)); return Buffer.from(serialize(j));
      }]),
      [indexPath, b => { const j = JSON.parse(b); j.records = j.records.filter(r => r.id !== catalog[0].id); return Buffer.from(serialize(j)); }],
      [indexPath, b => { const j = JSON.parse(b); j.records.push(j.records.find(r => r.id === catalog[0].id)); return Buffer.from(serialize(j)); }],
    ];
    for (const [relative, edit] of edits) {
      const original = await fs.readFile(path.join(root, relative));
      await fs.writeFile(path.join(child, relative), edit(Buffer.from(original)));
      let calls = 0;
      await assert.rejects(generate(child, { probe: () => { calls++; assert.fail("Must bind before probing"); } }));
      assert.equal(calls, 0);
      await fs.writeFile(path.join(child, relative), original);
    }
    assert.equal((await bindSelection(child)).records.length, 96);
  });
  const review = await generateReview();
  const changed = structuredClone(review);
  changed.records[0].id = originalCatalog[0].id;
  assert.throws(() => assertBatch2ReviewBinding(changed, Buffer.from(serialize(changed))), /population/);
});

test("unavailable and rejected outcomes are not acceptance; Go/Rust remain deferred", async () => {
  const unavailable = await generate(root, { probe: name => ({ name, status: "unavailable", version: null,
    reason: "executable-not-found-in-fixed-trusted-locations" }), parse: () => assert.fail("No parser") });
  assert.deepEqual(unavailable.stats.outcomes, { accepted: 0, rejected: 0, unavailable: 64, deferred: 32 });
  const rejected = await generate(root, { probe, parse: (tool, body) =>
    catalog.some(r => r.bodySha256 === hash(body)) ? metadata("rejected") : fakeParse(tool, body) });
  assert.deepEqual(rejected.stats.outcomes, { accepted: 0, rejected: 64, unavailable: 0, deferred: 32 });
  const drift = structuredClone(unavailable);
  drift.tools.python.version = "9.9.9";
  assert.throws(() => assertArtifact(unavailable, drift), /tool\/version\/availability drift/);
});

test("adapter propagates sanitized bounded parser failures without partial results", async () => {
  const secret = "DO_NOT_RETAIN_DIAGNOSTIC";
  for (const stdout of [secret, "x".repeat(limits.outputBytes + 1)]) {
    await assert.rejects(generate(root, { probe, parse: (tool, body, cwd) => tool.name === "bash"
      ? fakeParse(tool, body)
      : runParser(tool, body, cwd, () => ({ stdout, stderr: "", status: 0, signal: null })) }),
    error => error.message.startsWith("Parser operational failure") && !error.message.includes(secret));
  }
  await assert.rejects(generate(root, { probe, parse: () => metadata("accepted") }), /synthetic controls/);
});

for (const name of ["bash", "python", "powershell"]) {
  test(`batch2 integration ${name} parses synthetic controls without executing sentinel`, async t => {
    await withIsolation(async cwd => {
      const tool = probeTool(name, cwd);
      if (tool.status === "unavailable") { t.skip("Fixed trusted parser absent"); return; }
      const sentinel = path.join(cwd, "must-not-exist");
      const source = name === "bash" ? `touch ${JSON.stringify(sentinel)}\nvalue=$(touch ${JSON.stringify(sentinel)})\n`
        : name === "python" ? `import nonexistent_pass51_module\nopen(${JSON.stringify(sentinel)}, "w").write("not executed")\n`
          : `[System.IO.File]::WriteAllText('${sentinel.replaceAll("'", "''")}', 'not executed')\n`;
      assert.equal(runParser(tool, source, cwd).status, "accepted");
      assert.equal(runParser(tool, { bash: "if then\n", python: "if:\n", powershell: "function {\n" }[name], cwd).status, "rejected");
      await assert.rejects(fs.stat(sentinel), { code: "ENOENT" });
    });
  });
}
