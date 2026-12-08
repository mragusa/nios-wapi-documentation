import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { reviewField } from './review-manual-enum-source.mjs';
import { sections } from './compare-appliance-snapshot.mjs';
import { plainText } from './render-appliance-field-reference.mjs';
import { validateVersion } from './inventory-active-search.mjs';
import { readSipTransportBaseline } from './sip-transport-baseline.mjs';

// Historical pending pre-implementation proof pinned to its original contract bytes.
const read = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const sha = s => createHash('sha256').update(s).digest('hex');
const bindings = {
  contract: { path: 'new/src/openapi.json', sha256: 'ecb55f1fb0b4421ef7276380b9a7f6ea687ed2d46861a712824dc9aab8bdde13' },
  comparison: { path: 'new/sources/wapi-2.13.7.manual-enum-schema-comparison.json', sha256: '8323f985554aa75b6ab37a9019a4fc56d6928fb1a8eb509c9046d1d59de28213' },
  reviewer: { path: 'new/sources/wapi-2.13.7.manual-enum-source-review.json', sha256: 'f2ce7120c6e5fdbe8d1c4f37a4d5b3736a61d0296387a6930e35ba44e2af1039' },
  impact: { path: 'new/sources/wapi-2.13.7.enum-extraction-impact.json', sha256: '8d1ebd3dbe78ee2b9a8c479ffb11e1cff1e57a38d253a3007de3e336e17b2449' },
  primary: { path: 'current/10.113.21.71/wapidoc/objects/dtc.monitor.sip.html', sha256: '596650cc41c77372c76170c62edfe3bf10a0970dc79a4ef3b8fe19dfa516ea22' },
};
const inputs = Object.fromEntries(Object.entries(bindings).map(([k, b]) => [k,
  k === 'contract' ? readSipTransportBaseline().toString('utf8') : read(b.path)]));
const contract = JSON.parse(inputs.contract);
const comparison = JSON.parse(inputs.comparison);
const reviewer = JSON.parse(inputs.reviewer);
const impact = JSON.parse(inputs.impact);
const pointers = [
  '#/components/schemas/DtcMonitorSipCreate/properties/transport',
  '#/components/schemas/DtcMonitorSipResponse/properties/transport',
  '#/components/schemas/DtcMonitorSipUpdate/properties/transport',
];
const identity = {
  object: 'dtc:monitor:sip', field: 'transport', group: 'fields',
  sourceReference: bindings.primary.path + '#dtc:monitor:sip.transport',
};
const id = '2.13.7:dtc:monitor:sip:objects/dtc.monitor.sip.html:dtc:monitor:sip.transport:fields:::transport';
const values = ['SIPS', 'TCP', 'TLS', 'UDP'];
const at = (o, p) => p.slice(2).split('/').reduce((n, k) => n[k], o);
function sourceProof(html) {
  validateVersion(html);
  const proof = reviewField(html, identity);
  assert.equal(proof.structuralReason, 'recognized-strict-source-profile');
  assert.equal(proof.fieldSectionAnchor, 'transport');
  assert.equal(proof.signatureAnchor, 'dtc:monitor:sip.transport');
  assert.deepEqual(proof.sourceLiteralTexts, values);
  const leaves = sections(html).filter(s => s.id === 'transport');
  assert.equal(leaves.length, 1);
  const leaf = leaves[0].html;
  assert.equal(sections(leaf).length, 1);
  assert.match(leaf, /<p><strong>Create<\/strong><\/p>\s*<p>The default value is <em>TCP<\/em>\.<\/p>\s*<p><strong>Search<\/strong><\/p>\s*<p>The field is not available for search\.<\/p>/);
  const tables = sections(html).filter(s => s.id === 'fields-list');
  assert.equal(tables.length, 1);
  const rows = [...tables[0].html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)]
    .map(m => [...m[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map(c => plainText(c[1])));
  assert.deepEqual(rows[0], ['Field', 'Type', 'Req', 'R/O', 'Base', 'Search']);
  assert.deepEqual(rows.filter(r => r[0] === 'transport'), [['transport', 'String', 'N', 'N', 'N', 'N/A']]);
  const restrictions = sections(html).filter(s => s.id === 'restrictions');
  assert.equal(restrictions.length, 1);
  assert.match(plainText(restrictions[0].html).replace(/\s+/g, ' '), /The object does not support the following operations: CSV export The object cannot be managed on Cloud Platform members\./);
  const lines = html.split('\n');
  assert.match(lines.slice(329, 353).join('\n'), /id="dtc:monitor:sip.transport"/);
  assert.match(lines.slice(382, 389).join('\n'), /<p>Search<\/p>/);
  assert.match(lines.slice(482, 489).join('\n'), /<p>transport<\/p>/);
  return proof;
}
const proof = sourceProof(inputs.primary);
const expected = {
  formatVersion: 1, version: '2.13.7', status: 'awaiting-exact-approval',
  bindings,
  limitations: [
    'Review only: no approval, runtime proof, production import, generator change, or apply mechanism.',
    'Pending pre-implementation proof bound to the full current contract SHA; future contract changes invalidate this proof.',
    'Removing SIP narrows all three schema enum domains; compatibility and server behavior remain unverified, including response consumers.',
    'Source default and search evidence are recorded only; no default, search, required, readOnly, or other metadata changes are proposed.',
  ],
  source: {
    ...identity, id, sectionAnchor: 'transport', lines: [330, 353],
    typeBlockSha256: proof.typeBlockSha256,
    documentedType: 'String', documentedValues: values,
    defaultValue: 'TCP', defaultEvidence: 'The default value is TCP.',
    searchable: false, searchEvidence: 'The field is not available for search.',
    fieldsListHeaderLines: [383, 389], fieldsListLines: [483, 489],
    restrictionsLines: [73, 80], restrictions: ['CSV export unsupported', 'Cannot be managed on Cloud Platform members'],
    fieldsList: { type: 'String', required: 'N', readOnly: 'N', base: 'N', search: 'N/A' },
  },
  entries: pointers.map((pointer, i) => ({
    pointer, context: ['create-request', 'response', 'update-request'][i],
    before: at(contract, pointer),
    proposedAfter: { ...at(contract, pointer), enum: values },
    changeKind: 'replace-existing-enum', enumDomainEffect: 'narrows-existing-enum',
    valuesAddedToEnumDefinition: [], valuesRemovedFromEnumDefinition: ['SIP'],
  })),
};
const text = read('new/sources/wapi-2.13.7.sip-transport-enum-proposal.json');
const proposal = JSON.parse(text);
const validate = candidate => assert.deepEqual(candidate, expected);

test('pending exact artifact and immutable input bindings', () => {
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
    assert.equal(rows.filter(r => Object.entries(identity).every(([k, v]) => r[k] === v)).length, 1);
    if (matches[0].sourceLiteralTexts) assert.deepEqual(matches[0].sourceLiteralTexts, values);
    if (matches[0].signatureAnchor) assert.equal(matches[0].signatureAnchor, 'dtc:monitor:sip.transport');
    if (matches[0].typeBlockSha256) assert.equal(matches[0].typeBlockSha256, proof.typeBlockSha256);
  }
  for (const node of comparison.rows.find(r => r.id === id).nodes) {
    assert.deepEqual(node.observedEnum, [...values, 'SIP']);
    assert.equal(node.observedType, 'string');
    assert.deepEqual(node.schemaOnlyValues, ['SIP']);
    assert.deepEqual(node.sourceOnlyValues, []);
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
  for (const [file, count] of [
    ['additional-enum-approval', 20], ['snmp-version-enum-approval', 3],
    ['date-enum-approval', 37],
  ]) {
    const path = file === 'date-enum-approval'
      ? 'new/sources/wapi-2.13.7-date-enum-approval.json'
      : `new/sources/wapi-2.13.7.${file}.json`;
    const targets = JSON.parse(read(path)).targets;
    assert.equal(targets.length, count);
    assert.ok(targets.every(t => !pointers.includes(t.pointer)));
  }
  assert.ok(pointers.every(p => !Object.hasOwn(at(contract, p), 'format')), 'not format repairs');
  assert.ok(comparison.rows.flatMap(r => r.nodes).filter(n => n.observedFormat !== null).every(n => !pointers.includes(n.pointer)));
});

function diff(a, b, p = '#') {
  if (JSON.stringify(a) === JSON.stringify(b)) return [];
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) || Array.isArray(b)) return [p];
  return [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap(k => diff(a[k], b[k], p + '/' + k));
}
test('current full definitions and in-memory enum-only projection; operation context', () => {
  const copy = structuredClone(contract);
  for (const e of proposal.entries) {
    assert.deepEqual(e.before, at(contract, e.pointer));
    assert.equal(e.before.type, 'string');
    assert.equal(e.before.description, 'The transport layer protocol to use for SIP check.');
    assert.deepEqual(e.before.enum, [...values, 'SIP']);
    assert.deepEqual(diff(e.before, e.proposedAfter), ['#/enum']);
    assert.ok(values.includes(proposal.source.defaultValue));
    at(copy, e.pointer).enum = [...e.proposedAfter.enum];
  }
  assert.deepEqual(diff(contract, copy).sort(), pointers.map(p => p + '/enum').sort());
  const object = contract.paths['/dtc:monitor:sip'];
  assert.equal(object.post.requestBody.content['application/json'].schema.$ref, pointers[0].split('/properties/')[0]);
  assert.equal(object.get.responses['200'].content['application/json'].schema.oneOf[0].items.$ref, pointers[1].split('/properties/')[0]);
  assert.ok(!object.get['x-wapi-searchable-fields'].includes('transport'));
  assert.deepEqual(contract.components.schemas.DtcMonitorSipCreate.required, ['name']);
  assert.ok(!contract.components.schemas.DtcMonitorSipUpdate.required?.includes('transport'));
  // Generic reference operations may select update/response dynamically; do not invent object-specific paths.
  assert.equal(contract.components.schemas.DtcMonitorSipUpdate.properties.transport.readOnly, undefined);
  assert.equal(object.put, undefined);
  const update = contract.paths['/{object_reference}'].put;
  assert.ok(update['x-wapi-supported-objects'].includes('dtc:monitor:sip'));
  assert.equal(update.operationId, 'updateObjectReference');
});

for (const [name, mutate] of Object.entries({
  duplicate: p => { p.entries[1] = structuredClone(p.entries[0]); },
  missing: p => p.entries.pop(),
  extra: p => p.entries.push(structuredClone(p.entries[0])),
  approval: p => { p.status = 'approved'; },
  metadata: p => { p.entries[0].proposedAfter.default = 'TCP'; },
  type: p => { p.entries[0].proposedAfter.type = 'number'; },
  before: p => { p.entries[0].before.description = 'wrong'; },
  enum: p => p.entries[0].proposedAfter.enum.push('SIP'),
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
    inputs.primary.replace('id="dtc:monitor:sip.transport"', 'id="wrong"'),
    inputs.primary.replace('<li><p>UDP</p></li>', '<li><p>SIP</p></li>'),
    inputs.primary.replace('<li><p>UDP</p></li>', '<li><p>SIPS</p></li>'),
    inputs.primary.replace('<em>TCP</em>', '<em>UDP</em>'),
    inputs.primary.replaceAll('<td><p>N/A</p></td>', '<td><p>Y</p></td>'),
    inputs.primary.replace('CSV export', 'CSV import'),
    inputs.primary.replaceAll('Infoblox WAPI 2.13.7 documentation', 'Infoblox WAPI 2.14 documentation'),
  ]) assert.throws(() => sourceProof(html));
});
