import test from "node:test";
import assert from "node:assert/strict";
import { buildProvenance } from "./provenance.mjs";

test("provenance uses the verified source and explicit unknown metadata", () => {
  const provenance = buildProvenance();
  assert.equal(provenance.wapiVersion, "2.13.7");
  assert.equal(provenance.source.path, "current/<legacy-baseline>/wapidoc");
  assert.equal(provenance.source.exportDate, null);
  assert.equal(provenance.source.applianceBuild, null);
  assert.equal(provenance.source.archiveIdentity, null);
  assert.ok(provenance.source.files.some((file) => file.path === "index.html"));
  assert.deepEqual(provenance.source.files, [...provenance.source.files].sort((a, b) => a.path.localeCompare(b.path)));
  assert.equal(provenance.normalizedSource.path, "new/src");
  assert.ok(provenance.normalizedSource.files.some((file) => file.path === "openapi.json"));
});

test("provenance inventories outputs without self-including its artifact", () => {
  const provenance = buildProvenance();
  assert.equal(provenance.packageLock.path, "package-lock.json");
  assert.ok(provenance.generator.files.some((file) => file.path === "provenance.mjs"));
  assert.ok(!provenance.output.files.some((file) => file.path === "provenance.json"));
});
