import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { reviewField } from './review-manual-enum-source.mjs';
import { sections } from './compare-appliance-snapshot.mjs';
import { plainText } from './render-appliance-field-reference.mjs';
import { validateVersion } from './inventory-active-search.mjs';
import { readSnmpVersionBaseline } from './snmp-version-baseline.mjs';

// Historical pending pre-implementation proof, not current output approval proof.
// Original artifact metadata remains unchanged; bytes come from sealed history.
const read = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const sha = s => createHash('sha256').update(s).digest('hex');
const bindings = {
  contract: { path: 'new/src/openapi.json', sha256: '6c29f44c5949248ca0d8ab1ebbf99e1bae0c23f7516fcc9e8ed0a1c394386663' },
  comparison: { path: 'new/sources/wapi-2.13.7.manual-enum-schema-comparison.json', sha256: '8323f985554aa75b6ab37a9019a4fc56d6928fb1a8eb509c9046d1d59de28213' },
  reviewer: { path: 'new/sources/wapi-2.13.7.manual-enum-source-review.json', sha256: 'f2ce7120c6e5fdbe8d1c4f37a4d5b3736a61d0296387a6930e35ba44e2af1039' },
  impact: { path: 'new/sources/wapi-2.13.7.enum-extraction-impact.json', sha256: '8d1ebd3dbe78ee2b9a8c479ffb11e1cff1e57a38d253a3007de3e336e17b2449' },
  primary: { path: 'current/10.113.21.71/wapidoc/objects/dtc.monitor.snmp.html', sha256: '4fc4dc5fccf2eeaaf5506f37f419f6f97bea7339a78ac6102566c566ce3f1733' },
};
const inputs = Object.fromEntries(Object.entries(bindings).map(([k, b]) => [k, k === 'contract' ? readSnmpVersionBaseline() : read(b.path)]));
const contract = JSON.parse(inputs.contract);
const comparison = JSON.parse(inputs.comparison);
const reviewer = JSON.parse(inputs.reviewer);
const impact = JSON.parse(inputs.impact);
const pointers = [
  '#/components/schemas/DtcMonitorSnmpCreate/properties/version',
  '#/components/schemas/DtcMonitorSnmpResponse/properties/version',
  '#/components/schemas/DtcMonitorSnmpUpdate/properties/version',
];
const identity = {
  object: 'dtc:monitor:snmp', field: 'version', group: 'fields',
  sourceReference: bindings.primary.path + '#dtc:monitor:snmp.version',
};
const id = '2.13.7:dtc:monitor:snmp:objects/dtc.monitor.snmp.html:dtc:monitor:snmp.version:fields:::version';
const values = ['V1', 'V2C', 'V3'];
const at = (o, p) => p.slice(2).split('/').reduce((n, k) => n[k], o);
function sourceProof(html) {
  validateVersion(html);
  const proof = reviewField(html, identity);
  assert.equal(proof.structuralReason, 'recognized-strict-source-profile');
  assert.equal(proof.fieldSectionAnchor, 'version');
  assert.equal(proof.signatureAnchor, 'dtc:monitor:snmp.version');
  assert.deepEqual(proof.sourceLiteralTexts, values);
  const leaves = sections(html).filter(s => s.id === 'version');
  assert.equal(leaves.length, 1);
  const leaf = leaves[0].html;
  assert.equal(sections(leaf).length, 1);
  assert.match(leaf, /<p><strong>Create<\/strong><\/p>\s*<p>The default value is <em>V2C<\/em>\.<\/p>\s*<p><strong>Search<\/strong><\/p>\s*<p>The field is not available for search\.<\/p>/);
  const tables = sections(html).filter(s => s.id === 'fields-list');
  assert.equal(tables.length, 1);
  const rows = [...tables[0].html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)]
    .map(m => [...m[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map(c => plainText(c[1])));
  assert.deepEqual(rows[0], ['Field', 'Type', 'Req', 'R/O', 'Base', 'Search']);
  assert.deepEqual(rows.filter(r => r[0] === 'version'), [['version', 'String', 'N', 'N', 'N', 'N/A']]);
  return proof;
}
const proof = sourceProof(inputs.primary);
const expected = {
  formatVersion: 1, version: '2.13.7', status: 'awaiting-exact-approval',
  bindings,
  limitations: [
    'Review only: no approval, runtime proof, production import, generator change, or apply mechanism.',
    'Pending pre-implementation proof bound to the full current contract SHA; future contract changes invalidate this proof.',
    'Removing SNMP narrows all three schema enum domains; compatibility and server behavior remain unverified, including response consumers.',
    'Source default and search evidence are recorded only; no default, search, required, readOnly, or other metadata changes are proposed.',
  ],
  source: {
    ...identity, id, sectionAnchor: 'version', lines: [334, 356],
    typeBlockSha256: proof.typeBlockSha256,
    documentedType: 'String', documentedValues: values,
    defaultValue: 'V2C', defaultEvidence: 'The default value is V2C.',
    searchable: false, searchEvidence: 'The field is not available for search.',
    fieldsListLines: [470, 476],
    fieldsList: { type: 'String', required: 'N', readOnly: 'N', base: 'N', search: 'N/A' },
  },
  entries: pointers.map((pointer, i) => ({
    pointer, context: ['create-request', 'response', 'update-request'][i],
    before: at(contract, pointer),
    proposedAfter: { ...at(contract, pointer), enum: values },
    changeKind: 'replace-existing-enum', enumDomainEffect: 'narrows-existing-enum',
    valuesAddedToEnumDefinition: [], valuesRemovedFromEnumDefinition: ['SNMP'],
  })),
};
const text = read('new/sources/wapi-2.13.7.snmp-version-enum-proposal.json');
const proposal = JSON.parse(text);
const validate = candidate => assert.deepEqual(candidate, expected);

test('historical pending exact artifact and immutable input bindings', () => {
  for (const [k, b] of Object.entries(bindings)) assert.equal(sha(inputs[k]), b.sha256, k);
  for (const o of [contract.info, comparison, reviewer, impact]) assert.equal(o.version, '2.13.7');
  validate(proposal);
  assert.equal(text, JSON.stringify(expected, null, 2) + '\n');
  assert.equal(new Set(proposal.entries.map(e => e.pointer)).size, 3);
});

test('independent primary membership, exact context identity and unique historical joins', () => {
  for (const rows of [comparison.rows, reviewer.rows, impact.occurrences]) {
    const matches = rows.filter(r => r.id === id);
    assert.equal(matches.length, 1);
    for (const [k, v] of Object.entries(identity)) assert.equal(matches[0][k], v);
    if (matches[0].sourceLiteralTexts) assert.deepEqual(matches[0].sourceLiteralTexts, values);
  }
  for (const rows of [comparison.rows, impact.occurrences]) {
    for (const pointer of pointers) {
      const owners = rows.filter(r => r.nodes?.some(n => n.pointer === pointer));
      assert.equal(owners.length, 1);
      assert.equal(owners[0].id, id);
      assert.equal(owners[0].nodes.filter(n => n.pointer === pointer).length, 1);
    }
    assert.deepEqual(rows.find(r => r.id === id).nodes.map(n => n.pointer).sort(), [...pointers].sort());
  }
  const excluded = JSON.parse(read('new/sources/wapi-2.13.7.additional-enum-proposal.json'));
  const other = [...excluded.entries.map(e => e.pointer), ...excluded.excluded.originalReviewPointers, ...excluded.excluded.nonStringPointers];
  assert.ok(pointers.every(p => !other.includes(p)));
  assert.ok(pointers.every(p => !Object.hasOwn(at(contract, p), 'format')), 'not format repairs');
  assert.ok(comparison.rows.flatMap(r => r.nodes).filter(n => n.observedFormat !== null).every(n => !pointers.includes(n.pointer)));
});

function diff(a, b, p = '#') {
  if (JSON.stringify(a) === JSON.stringify(b)) return [];
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) || Array.isArray(b)) return [p];
  return [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap(k => diff(a[k], b[k], p + '/' + k));
}
test('historical full definitions and in-memory enum-only projection; operation context', () => {
  const copy = structuredClone(contract);
  for (const e of proposal.entries) {
    assert.deepEqual(e.before, at(contract, e.pointer));
    assert.equal(e.before.type, 'string');
    assert.deepEqual(e.before.enum, [...values, 'SNMP']);
    assert.deepEqual(diff(e.before, e.proposedAfter), ['#/enum']);
    assert.ok(values.includes(proposal.source.defaultValue));
    at(copy, e.pointer).enum = [...e.proposedAfter.enum];
  }
  assert.deepEqual(diff(contract, copy).sort(), pointers.map(p => p + '/enum').sort());
  const object = contract.paths['/dtc:monitor:snmp'];
  assert.equal(object.post.requestBody.content['application/json'].schema.$ref, pointers[0].split('/properties/')[0]);
  assert.equal(object.get.responses['200'].content['application/json'].schema.oneOf[0].items.$ref, pointers[1].split('/properties/')[0]);
  assert.ok(!object.get['x-wapi-searchable-fields'].includes('version'));
  assert.deepEqual(contract.components.schemas.DtcMonitorSnmpCreate.required, ['name']);
  assert.ok(!contract.components.schemas.DtcMonitorSnmpUpdate.required?.includes('version'));
  // Generic reference operations may select update/response dynamically; do not invent object-specific paths.
  assert.equal(contract.components.schemas.DtcMonitorSnmpUpdate.properties.version.readOnly, undefined);
});

for (const [name, mutate] of Object.entries({
  duplicate: p => { p.entries[1] = structuredClone(p.entries[0]); },
  missing: p => p.entries.pop(),
  extra: p => p.entries.push(structuredClone(p.entries[0])),
  approval: p => { p.status = 'approved'; },
  metadata: p => { p.entries[0].proposedAfter.default = 'V2C'; },
  type: p => { p.entries[0].proposedAfter.type = 'number'; },
  before: p => { p.entries[0].before.description = 'wrong'; },
  enum: p => p.entries[0].proposedAfter.enum.push('SNMP'),
  order: p => p.entries[0].proposedAfter.enum.reverse(),
  hash: p => { p.bindings.contract.sha256 = '0'.repeat(64); },
  context: p => { p.entries[0].context = 'response'; },
  anchor: p => { p.source.sourceReference += '-wrong'; },
})) test(`reject ${name}`, () => {
  const candidate = structuredClone(proposal); mutate(candidate);
  assert.throws(() => validate(candidate));
});

test('strict primary extraction rejects drift and duplicate anchors/literals', () => {
  for (const html of [
    inputs.primary + inputs.primary,
    inputs.primary.replace('id="dtc:monitor:snmp.version"', 'id="wrong"'),
    inputs.primary.replace('<li><p>V3</p></li>', '<li><p>SNMP</p></li>'),
    inputs.primary.replace('<li><p>V3</p></li>', '<li><p>V1</p></li>'),
    inputs.primary.replace('<em>V2C</em>', '<em>V3</em>'),
    inputs.primary.replaceAll('Infoblox WAPI 2.13.7 documentation', 'Infoblox WAPI 2.14 documentation'),
  ]) assert.throws(() => sourceProof(html));
});
