import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { renderObject as renderOfficial, escapeText } from "./render-official-reference.mjs";
import { parseObject, renderObject as renderAppliance } from "./render-appliance-field-reference.mjs";

test("bounded public authored Markdown does not mention retrieval tooling", async () => {
  for (const file of [
    "../src/content/getting-started/search-and-inheritance.md",
    "../src/content/getting-started/wapi-214-review.md",
    "../README.md", "../../VERSION_MIGRATION.md", "../../changelog.md",
  ]) {
    assert.doesNotMatch(await fs.readFile(new URL(file, import.meta.url), "utf8"), /glean/i, file);
  }
});

test("both public renderers preserve citations and limits without retrieval branding", async () => {
  const ledger = JSON.parse(await fs.readFile(new URL("../sources/nios-9.1-operational-claims.json", import.meta.url), "utf8"));
  const claim = ledger.claims[0];
  const target = claim.targets[0];
  const html = `<section><h1>${target.object}: Test</h1><section id="fields"><h2>Fields</h2><section id="${target.field}"><h3>${target.field}</h3><dl><dt class="sig sig-object wapi" id="${target.object}.${target.field}">${target.field}</dt><dd></dd></dl><p>Fixture description.</p></section></section></section>`;
  for (const rendered of [
    renderOfficial(target.object, [], ledger).markdown,
    renderAppliance(parseObject(html, target.object), ledger),
  ]) {
    assert.equal(typeof rendered, "string");
    assert.doesNotMatch(rendered, /glean|retrievedThrough/i);
    assert.match(rendered, /source-reviewed/);
    assert.ok(rendered.includes(escapeText(claim.limits)));
    for (const id of claim.sourceIds) {
      const source = ledger.sources.find(source => source.id === id);
      for (const value of [source.title, source.url, source.retrievedDate]) {
        assert.ok(rendered.includes(escapeText(value)), value);
      }
    }
  }
});
