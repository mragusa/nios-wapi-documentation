import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { reviewField } from './review-manual-enum-source.mjs';
import { sections } from './compare-appliance-snapshot.mjs';
import { plainText } from './render-appliance-field-reference.mjs';
import { validateVersion } from './inventory-active-search.mjs';
import { readTopologyRuleBaseline } from './topology-rule-baseline.mjs';

// Historical pending proof; preserve the original artifact and binding bytes.
const read = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const sha = s => createHash('sha256').update(s).digest('hex');
const bindings = {
  contract: { path: 'new/src/openapi.json', sha256: 'afb8a7b98a953a590dfa7036082433bfc4d9cee8c7f2b959d892f134d5af7565' },
  comparison: { path: 'new/sources/wapi-2.13.7.manual-enum-schema-comparison.json', sha256: '8323f985554aa75b6ab37a9019a4fc56d6928fb1a8eb509c9046d1d59de28213' },
  reviewer: { path: 'new/sources/wapi-2.13.7.manual-enum-source-review.json', sha256: 'f2ce7120c6e5fdbe8d1c4f37a4d5b3736a61d0296387a6930e35ba44e2af1039' },
  impact: { path: 'new/sources/wapi-2.13.7.enum-extraction-impact.json', sha256: '8d1ebd3dbe78ee2b9a8c479ffb11e1cff1e57a38d253a3007de3e336e17b2449' },
  primary: { path: 'current/10.113.21.71/wapidoc/objects/dtc.topology.rule.html', sha256: 'edcce65c8fae8c5db65c7b1c3658f05adc124278cf9b2306dc4652ef0547ba22' },
};
const inputs = Object.fromEntries(Object.entries(bindings).map(([k, b]) => [k,
  k === 'contract' ? readTopologyRuleBaseline().toString('utf8') : read(b.path)]));
const contract = JSON.parse(inputs.contract);
const comparison = JSON.parse(inputs.comparison);
const reviewer = JSON.parse(inputs.reviewer);
const impact = JSON.parse(inputs.impact);
const at = (o, p) => p.slice(2).split('/').reduce((n, k) => n[k], o);
// Fixed independently of the artifact; two independent approval units, not a batch approval.
const specs = [
  { groupId: 'dest-type', field: 'dest_type', values: ['POOL', 'SERVER'], removed: 'DTC',
    lines: [106, 127], flagsLines: [243, 249], required: 'Y',
    createEvidence: 'The field is required on creation.', defaultValue: null,
    typeBlockSha256: '6c4f2e010c685f1f5b074e8de154d5ee4da450f8a779e9d141a1e6e3c79d050c',
    description: 'The type of the destination for this DTC Topology rule.' },
  { groupId: 'return-type', field: 'return_type', values: ['NOERR', 'NXDOMAIN', 'REGULAR'], removed: 'DNS',
    lines: [144, 166], flagsLines: [257, 263], required: 'N',
    createEvidence: 'The default value is REGULAR.', defaultValue: 'REGULAR',
    typeBlockSha256: 'bf23f9fb2f9b34c59327940a07a55c160fa2c901041083277eb57b50ee62b883',
    description: 'Type of the DNS response for rule.' },
];
const pointersFor = s => ['Response', 'Update'].map(c => `#/components/schemas/DtcTopologyRule${c}/properties/${s.field}`);
const pointers = specs.flatMap(pointersFor);
const identityFor = s => ({
  object: 'dtc:topology:rule', field: s.field, group: 'fields',
  sourceReference: `${bindings.primary.path}#dtc:topology:rule.${s.field}`,
});
const idFor = s => `2.13.7:dtc:topology:rule:objects/dtc.topology.rule.html:dtc:topology:rule.${s.field}:fields:::${s.field}`;
const restrictions = ['Create (insert)', 'Delete', 'Global search (searches via the search object)', 'Scheduling', 'CSV export'];
function sourceProof(html, s) {
  validateVersion(html);
  const proof = reviewField(html, identityFor(s));
  assert.equal(proof.structuralReason, 'recognized-strict-source-profile');
  assert.equal(proof.fieldSectionAnchor, s.groupId);
  assert.equal(proof.signatureAnchor, `dtc:topology:rule.${s.field}`);
  assert.deepEqual(proof.sourceLiteralTexts, s.values);
  assert.equal(proof.typeBlockSha256, s.typeBlockSha256);
  const leaves = sections(html).filter(x => x.id === s.groupId);
  assert.equal(leaves.length, 1);
  assert.equal(sections(leaves[0].html).length, 1);
  const lines = html.split('\n');
  assert.equal(lines.slice(s.lines[0] - 1, s.lines[1]).join('\n'), leaves[0].html.trimEnd());
  const text = plainText(leaves[0].html).replace(/\s+/g, ' ');
  assert.ok(text.includes(s.createEvidence));
  assert.ok(text.includes('The field is not available for search.'));
  const tables = sections(html).filter(x => x.id === 'fields-list');
  assert.equal(tables.length, 1);
  const rows = [...tables[0].html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)]
    .map(m => [...m[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/g)].map(c => plainText(c[1])));
  assert.deepEqual(rows[0], ['Field', 'Type', 'Req', 'R/O', 'Base', 'Search']);
  assert.deepEqual(rows.filter(r => r[0] === s.field), [[s.field, 'String', s.required, 'N', 'N', 'N/A']]);
  assert.match(lines.slice(233, 240).join('\n'), /<p>Search<\/p>/);
  assert.ok(lines.slice(s.flagsLines[0] - 1, s.flagsLines[1]).join('\n').includes(`<p>${s.field}</p>`));
  const restrictionSections = sections(html).filter(x => x.id === 'restrictions');
  assert.equal(restrictionSections.length, 1);
  const restricted = restrictionSections[0].html;
  assert.deepEqual([...restricted.matchAll(/<li><p>([\s\S]*?)<\/p><\/li>/g)].map(m => plainText(m[1])), restrictions);
  assert.ok(plainText(restricted).includes('The object cannot be managed on Cloud Platform members.'));
  assert.ok(lines.slice(71, 82).join('\n').includes(restricted.split('\n').slice(0, -2).join('\n')));
  return proof;
}
for (const s of specs) sourceProof(inputs.primary, s);
const expected = {
  formatVersion: 1, version: '2.13.7', status: 'awaiting-exact-approval',
  bindings,
  limitations: [
    'Analysis only: no approval, runtime proof, production import, generator change, new reader, or apply mechanism.',
    'Pending proof is bound to the full current contract SHA; any future contract transition requires separate review and an explicit proof transition, not a relaxed hash check.',
    'Two independent approval groups: approval of dest-type does not approve return-type, or vice versa.',
    'Both changes restrict existing string enum domains, including response consumers; compatibility and actual server acceptance or emission of DTC/DNS remain unknown.',
    'No documented condition connecting these fields is established by the bounded source evidence; absence of prose does not prove runtime independence.',
    'Field-level creation requirements and defaults do not override the object no-Create restriction; no Create schema or operation is proposed.',
    'Source defaults and flags are evidence only: no default, required, readOnly, search, format, description, operation or other metadata changes.',
    'Generic PUT schema membership is not runtime validation or permission for arbitrary updates.',
  ],
  sourceRestrictions: {
    lines: [72, 82], unsupportedOperations: restrictions,
    cloudPlatformManagement: false,
    evidence: 'The object cannot be managed on Cloud Platform members.',
  },
  approvalGroups: specs.map(s => ({
    groupId: s.groupId, status: 'awaiting-exact-approval', independentApproval: true,
    source: {
      ...identityFor(s), id: idFor(s), sectionAnchor: s.groupId,
      signatureAnchor: `dtc:topology:rule.${s.field}`, lines: s.lines,
      typeBlockSha256: s.typeBlockSha256,
      documentedType: 'String', documentedValues: s.values,
      createEvidence: s.createEvidence, defaultValue: s.defaultValue,
      searchable: false, searchEvidence: 'The field is not available for search.',
      fieldsListHeaderLines: [234, 240], fieldsListLines: s.flagsLines,
      fieldsList: { type: 'String', required: s.required, readOnly: 'N', base: 'N', search: 'N/A' },
    },
    entries: pointersFor(s).map((pointer, i) => ({
      pointer, context: ['response', 'update-request'][i],
      before: at(contract, pointer),
      proposedAfter: { ...at(contract, pointer), enum: s.values },
      changeKind: 'replace-existing-enum', enumDomainEffect: 'narrows-existing-enum',
      valuesAddedToEnumDefinition: [], valuesRemovedFromEnumDefinition: [s.removed],
    })),
  })),
};
const text = read('new/sources/wapi-2.13.7.topology-rule-enum-proposal.json');
const proposal = JSON.parse(text);
const validate = candidate => assert.deepEqual(candidate, expected);
test('exact pending artifact, fixed four targets, two groups and immutable bindings', () => {
  assert.equal(sha(text), 'b5f796c4eb0a531dfc0664736010970e43bee8887241c4982bd88f13893849dd');
  for (const [k, b] of Object.entries(bindings)) assert.equal(sha(inputs[k]), b.sha256, k);
  for (const o of [contract.info, comparison, reviewer, impact]) assert.equal(o.version, '2.13.7');
  validate(proposal);
  assert.equal(text, JSON.stringify(expected, null, 2) + '\n');
  assert.equal(proposal.approvalGroups.length, 2);
  assert.equal(new Set(proposal.approvalGroups.flatMap(g => g.entries.map(e => e.pointer))).size, 4);
});
test('unique historical joins, exact identity and current pointer definitions', () => {
  for (const s of specs) {
    for (const rows of [comparison.rows, reviewer.rows, impact.occurrences]) {
      const matches = rows.filter(r => r.id === idFor(s));
      assert.equal(matches.length, 1);
      for (const [k, v] of Object.entries(identityFor(s))) assert.equal(matches[0][k], v);
      assert.equal(rows.filter(r => Object.entries(identityFor(s)).every(([k, v]) => r[k] === v)).length, 1);
      if (matches[0].sourceLiteralTexts) assert.deepEqual(matches[0].sourceLiteralTexts, s.values);
      if (matches[0].signatureAnchor) assert.equal(matches[0].signatureAnchor, `dtc:topology:rule.${s.field}`);
      if (matches[0].typeBlockSha256) assert.equal(matches[0].typeBlockSha256, s.typeBlockSha256);
    }
    for (const rows of [comparison.rows, impact.occurrences]) {
      const row = rows.find(r => r.id === idFor(s));
      assert.deepEqual(row.nodes.map(n => n.pointer).sort(), pointersFor(s).sort());
      for (const pointer of pointersFor(s)) {
        assert.equal(rows.filter(r => r.nodes?.some(n => n.pointer === pointer)).length, 1);
        const node = row.nodes.filter(n => n.pointer === pointer);
        assert.equal(node.length, 1);
        assert.equal(at(contract, pointer).type, 'string');
        assert.deepEqual(at(contract, pointer).enum, [...s.values, s.removed]);
        if (node[0].observedEnum) {
          assert.deepEqual(node[0].observedEnum, [...s.values, s.removed]);
          assert.equal(node[0].observedType, 'string');
          if (rows === comparison.rows) {
            assert.deepEqual(node[0].schemaOnlyValues, [s.removed]);
            assert.deepEqual(node[0].sourceOnlyValues, []);
          }
        }
      }
    }
  }
});
test('no overlap with approved20/SNMP3/SIP3/date37/original2/nonstring2', () => {
  for (const [file, count] of [
    ['wapi-2.13.7.additional-enum-approval', 20], ['wapi-2.13.7.snmp-version-enum-approval', 3],
    ['wapi-2.13.7.sip-transport-enum-approval', 3], ['wapi-2.13.7-date-enum-approval', 37],
  ]) {
    const targets = JSON.parse(read(`new/sources/${file}.json`)).targets;
    assert.equal(targets.length, count);
    assert.ok(targets.every(t => !pointers.includes(t.pointer)));
  }
  const excluded = JSON.parse(read('new/sources/wapi-2.13.7.additional-enum-proposal.json')).excluded;
  for (const key of ['originalReviewPointers', 'nonStringPointers']) {
    assert.equal(excluded[key].length, 2);
    assert.ok(excluded[key].every(p => !pointers.includes(p)));
  }
});
function diff(a, b, p = '#') {
  if (JSON.stringify(a) === JSON.stringify(b)) return [];
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) || Array.isArray(b)) return [p];
  return [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap(k => diff(a[k], b[k], p + '/' + k));
}
test('independent two-root and combined four-root in-memory projections only', () => {
  for (const groups of [...proposal.approvalGroups.map(g => [g]), proposal.approvalGroups]) {
    const copy = structuredClone(contract);
    for (const g of groups) {
      const s = specs.find(s => s.groupId === g.groupId);
      for (const e of g.entries) {
        assert.deepEqual(e.before, at(contract, e.pointer));
        assert.equal(e.before.description, s.description);
        assert.equal(e.before.type, 'string');
        assert.equal(e.before.format, undefined);
        assert.deepEqual(diff(e.before, e.proposedAfter), ['#/enum']);
        assert.deepEqual(e.before.enum, [...s.values, s.removed]);
        at(copy, e.pointer).enum = [...e.proposedAfter.enum];
      }
    }
    const roots = groups.flatMap(g => g.entries.map(e => e.pointer + '/enum')).sort();
    assert.equal(roots.length, groups.length * 2);
    assert.deepEqual(diff(contract, copy).sort(), roots);
  }
  assert.ok(specs[1].values.includes(specs[1].defaultValue));
});
test('no Create schema/path; GET response and generic reference PUT remain unchanged', () => {
  assert.equal(contract.components.schemas.DtcTopologyRuleCreate, undefined);
  const path = contract.paths['/dtc:topology:rule'];
  assert.deepEqual(Object.keys(path), ['get']);
  assert.equal(path.get.responses['200'].content['application/json'].schema.oneOf[0].items.$ref,
    '#/components/schemas/DtcTopologyRuleResponse');
  for (const s of specs) assert.ok(!path.get['x-wapi-searchable-fields'].includes(s.field));
  const put = contract.paths['/{object_reference}'].put;
  assert.equal(put.operationId, 'updateObjectReference');
  assert.ok(put['x-wapi-supported-objects'].includes('dtc:topology:rule'));
  assert.equal(put.requestBody.content['application/json'].schema.oneOf.filter(
    n => n.$ref === '#/components/schemas/DtcTopologyRuleUpdate').length, 1);
});
for (const [name, mutate] of Object.entries({
  status: p => { p.status = 'approved'; },
  groupStatus: p => { p.approvalGroups[0].status = 'approved'; },
  group: p => { p.approvalGroups[0].groupId = 'return-type'; },
  merged: p => { p.approvalGroups.pop(); },
  independent: p => { p.approvalGroups[0].independentApproval = false; },
  duplicate: p => { p.approvalGroups[0].entries[1] = structuredClone(p.approvalGroups[0].entries[0]); },
  missing: p => p.approvalGroups[0].entries.pop(),
  extra: p => p.approvalGroups[0].entries.push(structuredClone(p.approvalGroups[0].entries[0])),
  target: p => { p.approvalGroups[0].entries[0].pointer += '-wrong'; },
  context: p => { p.approvalGroups[0].entries[0].context = 'create-request'; },
  type: p => { p.approvalGroups[0].entries[0].proposedAfter.type = 'number'; },
  metadata: p => { p.approvalGroups[1].entries[0].proposedAfter.default = 'REGULAR'; },
  before: p => { p.approvalGroups[0].entries[0].before.description = 'wrong'; },
  value: p => p.approvalGroups[0].entries[0].proposedAfter.enum.push('DTC'),
  order: p => p.approvalGroups[0].entries[0].proposedAfter.enum.reverse(),
  hash: p => { p.bindings.contract.sha256 = '0'.repeat(64); },
  sourceIdentity: p => { p.approvalGroups[0].source.group = 'other'; },
  signature: p => { p.approvalGroups[0].source.signatureAnchor += '-wrong'; },
  literal: p => p.approvalGroups[0].source.documentedValues.push('DTC'),
  default: p => { p.approvalGroups[1].source.defaultValue = 'DNS'; },
  flags: p => { p.approvalGroups[0].source.fieldsList.readOnly = 'Y'; },
  restrictions: p => p.sourceRestrictions.unsupportedOperations.shift(),
})) test(`reject artifact drift: ${name}`, () => {
  const candidate = structuredClone(proposal); mutate(candidate);
  assert.throws(() => validate(candidate));
});
test('reject primary identity, signature, literal, default, flags, restriction and version drift', () => {
  for (const html of [
    inputs.primary + inputs.primary,
    inputs.primary.replace('id="dest-type"', 'id="wrong"'),
    inputs.primary.replace('id="dtc:topology:rule.dest_type"', 'id="wrong"'),
    inputs.primary.replace('<li><p>SERVER</p></li>', '<li><p>DTC</p></li>'),
    inputs.primary.replace('<li><p>SERVER</p></li>', '<li><p>POOL</p></li>'),
    inputs.primary.replace('<em>REGULAR</em>', '<em>DNS</em>'),
    inputs.primary.replaceAll('<td><p>N/A</p></td>', '<td><p>Y</p></td>'),
    inputs.primary.replace('Create (insert)', 'Create permitted'),
    inputs.primary.replaceAll('Infoblox WAPI 2.13.7 documentation', 'Infoblox WAPI 2.14 documentation'),
  ]) assert.throws(() => { for (const s of specs) sourceProof(html, s); });
});
