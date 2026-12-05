import test from "node:test";
import assert from "node:assert/strict";
import { parseObject, renderObject, exactClaims, validateVersion } from "./render-appliance-field-reference.mjs";

const field = (name, prose = "<p>Description one.</p><p>Description two.</p>", meta = "<p><strong>Create</strong></p><p>Default false 0 null []</p>") =>
  `<section id="${name}"><h3>${name}</h3><dl><dt class="sig sig-object wapi" id="network.${name}">${name}</dt><dd></dd></dl>${prose}${meta}</section>`;
const fixture = (normal, search = "") => `<section><h1>network: Network object</h1><section id="fields"><h2>Fields</h2>${normal}</section><section id="search-only-fields"><h2>Search</h2>${search}</section></section>`;

test("prose and metadata remain separate; defaults are unparsed documentation", () => {
  const html = fixture(field("name")), before = html;
  const parsed = parseObject(html, "network");
  const entry = parsed.groups.fields.fields[0];
  assert.equal(entry.description, "Description one.\n\nDescription two.");
  assert.equal(entry.metadata.create, "Default false 0 null []");
  assert.equal(entry.defaultDocumentation.text, "Default false 0 null []");
  assert.equal(Object.hasOwn(entry, "default"), false);
  assert.equal(renderObject(parsed).split("Default false 0 null ").length - 1, 1);
  assert.match(renderObject(parsed), /Create\/default documentation \(unparsed text, not a typed default\)/);
  assert.equal(renderObject(parsed), renderObject(parseObject(html, "network")));
  assert.equal(html, before);
});
test("group and dotted field identities do not crossmatch; duplicates are gaps", () => {
  const parsed = parseObject(fixture(field("name") + field("name") + field("nested.name"), field("name", "<p>Search prose</p>")), "network");
  assert.equal(parsed.groups.fields.fields.length, 2);
  assert.equal(parsed.groups["search-only-fields"].fields[0].description, "Search prose");
  assert.ok(parsed.gaps.some(g => g.reason === "duplicate-field"));
  assert.ok(parsed.gaps.some(g => g.reason === "group-not-documented"));
  assert.ok(parsed.gaps.some(g => g.reason === "unparsed-or-empty") === false);
});
test("malformed and nested sections report gaps rather than silently joining", () => {
  const parsed = parseObject(fixture(field("outer", field("inner"))) + "<section>", "network");
  assert.ok(parsed.gaps.some(g => g.reason === "unbalanced-sections"));
  assert.ok(parsed.gaps.some(g => g.reason === "unrecognized-or-nested-field-section"));
  assert.ok(parsed.gaps.some(g => g.reason === "unparsed-or-empty"));
  assert.throws(() => parseObject(fixture(field("name")), "zone_auth"), /h1 mismatch/);
});
test("missing descriptions and metadata explicit; HTML/templates escaped", () => {
  const parsed = parseObject(fixture(field("name", "", "")), "network");
  const rendered = renderObject(parsed);
  assert.match(rendered, /Description: Not documented/);
  assert.match(rendered, /type: Not documented/);
  const dangerous = renderObject(parseObject(fixture(field("name", "<p>&lt;script&gt;{{x}}&lt;/script&gt; [x](javascript:evil)</p>")), "network"));
  assert.ok(!dangerous.includes("<script>"));
  assert.ok(!dangerous.includes("{{x}}"));
  assert.ok(!dangerous.includes("[x]("));
});
test("version is exact and mandatory", () => {
  assert.equal(validateVersion("Infoblox WAPI 2.14 documentation"), "2.14");
  for (const html of ["", "Infoblox WAPI 2.13 documentation", "Infoblox WAPI 2.14 documentation Infoblox WAPI 2.13 documentation"])
    assert.throws(() => validateVersion(html), /version mismatch/);
});
test("source-authored object warnings remain prose, not inferred lifecycle flags", () => {
  const html = fixture(field("name")).replace("</h1>", "</h1><p>Deprecated. Use another object instead.</p>");
  const object = parseObject(html, "network");
  assert.equal(object.description, "Deprecated. Use another object instead.");
  assert.match(renderObject(object), /Deprecated\. Use another object instead\./);
  assert.equal(Object.hasOwn(object, "deprecated"), false);
});
test("claim matching is exact, with no prefix or inheritance expansion", async () => {
  const { default: fs } = await import("node:fs/promises");
  const ledger = JSON.parse(await fs.readFile(new URL("../sources/nios-9.1-operational-claims.json", import.meta.url), "utf8"));
  const target = ledger.claims.flatMap(c => c.targets)[0];
  assert.ok(exactClaims(target.object, target.field, ledger).length);
  assert.equal(exactClaims(target.object, `nested.${target.field}`, ledger).length, 0);
  assert.equal(exactClaims(`prefix${target.object}`, target.field, ledger).length, 0);
  assert.equal(exactClaims(target.object, `use_${target.field}`, ledger).length, 0);
  // Ledger targets have no group qualification: only normal fields may display claims.
  const matching = ledger.claims.filter(c => c.targets.some(t => t.object === target.object && t.field === target.field));
  const html = fixture(field("name"), field("name"))
    .replaceAll("network", target.object).replaceAll("name", target.field);
  const object = parseObject(html, target.object);
  const rendered = renderObject(object, ledger);
  const searchStart = rendered.indexOf("## search-only-fields");
  assert.equal(rendered.slice(searchStart).includes("Separately source-reviewed operational claim"), false);
  assert.equal(rendered.split("#### Separately source-reviewed operational claim").length - 1, matching.length);
});
test("FTC claims map only to documented normal fields, not inferred use flags", async () => {
  const { default: fs } = await import("node:fs/promises");
  const ledger = JSON.parse(await fs.readFile(new URL("../sources/nios-9.1-operational-claims.json", import.meta.url), "utf8"));
  for (const object of ["grid:dns", "member:dns"]) {
    const html = await fs.readFile(new URL(`../../current/10.113.21.86/wapidoc/objects/${object.replace(":", ".")}.html`, import.meta.url), "utf8");
    const parsed = parseObject(html, object);
    for (const field of ["enable_ftc", "ftc_expired_record_timeout", "ftc_expired_record_ttl"]) {
      assert.ok(parsed.groups.fields.fields.some(f => f.name === field && f.anchor === `${object}.${field}`));
      assert.equal(exactClaims(object, field, ledger).length, 1);
      assert.equal(exactClaims(object, `nested.${field}`, ledger).length, 0);
    }
    assert.equal(exactClaims(object, "use_ftc", ledger).length, 0);
  }
});
