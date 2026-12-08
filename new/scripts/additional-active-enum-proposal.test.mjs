import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readActiveEnumBaseline } from './active-enum-baseline.mjs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { plainText } from './render-appliance-field-reference.mjs';
import { sections } from './compare-appliance-snapshot.mjs';
import { quotedClauses } from './audit-active-enum-impact.mjs';
import { readSafe, validateVersion } from './inventory-active-search.mjs';

// Read-only review guards. No generator import, CLI, writes, or persisted projection.
const root = new URL('../../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
const sha = s => createHash('sha256').update(s).digest('hex');
const prefix = '#/components/schemas/';
// Independently transcribed from the clear string-node table, not classification discovery.
const pointers = [
  'Awsrte53taskgroupTaskControlInput/properties/cloud_dns_server_type',
  'AzurednstaskgroupTaskControlInput/properties/cloud_dns_server_type',
  'CertificateAuthserviceTestOcspResponderSettingsOutput/properties/result',
  'DtcQueryInput/properties/type',
  'FileopCsvImportInput/properties/separator',
  'FileopSetDhcpLeasesInput/properties/protocol',
  'FileopCsvExportInput/properties/_separator',
  'FileopGetgriddataInput/properties/key_type',
  'GcpdnstaskgroupTaskControlInput/properties/cloud_dns_server_type',
  'GridGenerateTsigKeyInput/properties/tsig_key_algorithm',
  'GridGenerateTsigKeyInput/properties/tsig_key_size',
  'GridQueryFqdnOnMemberInput/properties/record_type',
  'HsmEntrustnshieldgroupRefreshHsmOutput/properties/results',
  'HsmEntrustnshieldgroupTestHsmStatusOutput/properties/results',
  'HsmSafenetgroupRefreshHsmOutput/properties/results',
  'HsmSafenetgroupTestHsmStatusOutput/properties/results',
  'HsmThalesgroupRefreshHsmOutput/properties/results',
  'HsmThalesgroupTestHsmStatusOutput/properties/results',
  'HsmThaleslunagroupRefreshHsmOutput/properties/results',
  'HsmThaleslunagroupTestHsmStatusOutput/properties/results',
].map(p => prefix + p);
const originalPointers = [
  'ZoneAuthCopyzonerecordsInput/properties/select_records',
  'ZoneRpCopyRpzRecordsInput/properties/select_records',
].map(p => prefix + p);
const nonStringPointers = [
  'DiscoveryDiscoveryDataConversionInput/properties/type',
  'GridRestartservicesInput/properties/services',
].map(p => prefix + p);
const csvPointer = prefix + 'FileopCsvExportInput/properties/_separator';
const bindings = {
  contract: { path: 'new/src/openapi.json', sha256: 'cbc4aab7579480115a5d42dddea410d9e8043053651450c4d60816cfcc45f20a' },
  generator: { path: 'new/scripts/generate-openapi.mjs', sha256: '3dcfb61201c67c889edaa60151067c059f88dc6899fb9c3ea1ab909808d0d639' },
  impactReport: { path: 'new/sources/wapi-2.13.7.enum-extraction-impact.json', sha256: '8d1ebd3dbe78ee2b9a8c479ffb11e1cff1e57a38d253a3007de3e336e17b2449' },
  originalReview: { path: 'ACTIVE_COPY_SELECTOR_REVIEW.md', sha256: '08d9125ef7ebf2c9675e2c0316386812897af6d7a092baf542c87d11d2e99e67' },
  auditCode: { path: 'new/scripts/audit-active-enum-impact.mjs', sha256: 'befd1714560e1b04afdde204e9710345f611c23110c02f627114ceb61d9ee45e' },
};
// Historical pending-proposal proof, not a claim about today's generated output.
const inputs = Object.fromEntries(Object.entries(bindings).map(([key, b]) => [b.path,
  ['contract', 'generator', 'auditCode'].includes(key) ? readActiveEnumBaseline(key).toString('utf8') : read(b.path)]));
// The audit CLI evolves; its primary quoted-list evidence reader must not.
const historicalQuotedReader = inputs[bindings.auditCode.path].match(/export function quotedClauses\(texts\) \{[\s\S]*?\n\}/)?.[0];
assert.equal(`export ${quotedClauses.toString()}`, historicalQuotedReader, 'current quoted-list reader equals sealed historical reader');
const active = JSON.parse(inputs[bindings.contract.path]);
const report = JSON.parse(inputs[bindings.impactReport.path]);
const blocks = [...inputs[bindings.originalReview.path].matchAll(/```json\s*\n([\s\S]*?)\n```/g)];
assert.equal(blocks.length, 1);
const original = JSON.parse(blocks[0][1]);
const artifactText = read('new/sources/wapi-2.13.7.additional-enum-proposal.json');
const proposal = JSON.parse(artifactText);
const at = (o, p) => p.slice(2).split('/').reduce((n, k) => n[k], o);
const sorted = a => [...a].sort();
const pages = new Map();
for (const p of [...pointers, ...originalPointers]) {
  const matches = report.occurrences.filter(o => o.nodes.some(n => n.pointer === p));
  assert.equal(matches.length, 1, `unique audited join: ${p}`);
  const sourcePath = matches[0].sourceReference.split('#')[0];
  assert.match(sourcePath, /^current\/10\.113\.21\.71\/wapidoc\/objects\/[a-zA-Z0-9_.:-]+\.html$/);
  if (!pages.has(sourcePath)) {
    const bytes = await readSafe(fileURLToPath(new URL('current/10.113.21.71/wapidoc/', root)),
      sourcePath.replace('current/10.113.21.71/wapidoc/', ''));
    pages.set(sourcePath, bytes.toString('utf8'));
  }
}

function sourceValues(html, spec) {
  validateVersion(html);
  assert.match(spec.anchor, /^[a-z0-9-]+$/);
  const leaves = sections(html).filter(s => s.id === spec.anchor);
  assert.equal(leaves.length, 1, 'unique anchor');
  let section = leaves[0].html;
  const heading = plainText(/<h3[^>]*>([\s\S]*?)<\/h3>/i.exec(section)?.[1] || '')
    .replace(/^\([^)]*\)\s*/, '');
  assert.equal(heading, spec.functionName);
  // The pinned csv_export function wraps its fields in one named h4 leaf.
  // Resolve that explicit leaf, not an arbitrary nested or multiply joined block.
  if (spec.anchor === 'download-csv-export') {
    assert.equal(spec.pointer, csvPointer);
    assert.equal(spec.functionName, 'csv_export');
    assert.equal(spec.fieldContainerAnchor, 'local-file-export');
    const children = sections(section).filter(s => s.start > 0);
    assert.equal(children.length, 1, 'exactly one descendant, including sibling leaves');
    assert.equal(children[0].id, spec.fieldContainerAnchor);
    section = children[0].html;
  } else {
    assert.equal(spec.fieldContainerAnchor, undefined);
    assert.equal(sections(section).length, 1, `anchored leaf only: ${spec.anchor}`);
  }
  assert.equal(sections(section).length, 1, 'field container is a leaf');
  const markers = [...section.matchAll(/<p>\s*<strong>(Input fields|Output fields)<\/strong>\s*<\/p>/gi)];
  assert.equal(markers.filter(m => m[1] === 'Input fields').length, 1);
  assert.equal(markers.filter(m => m[1] === 'Output fields').length, 1);
  assert.deepEqual(markers.map(m => m[1]), ['Input fields', 'Output fields']);
  assert.ok(['input', 'output'].includes(spec.direction));
  const marker = markers[spec.direction === 'input' ? 0 : 1];
  const block = section.slice(marker.index + marker[0].length,
    markers.find(m => m.index > marker.index)?.index);
  const fields = [...block.matchAll(/<p>\s*<strong>([^<]+)<\/strong>\s*([\s\S]*?)<\/p>/gi)]
    .filter(m => plainText(m[1]) === spec.field);
  assert.equal(fields.length, 1, 'unique exact directional field');
  const fieldText = plainText(fields[0][2]);
  assert.match(fieldText, /^\( String\. Valid values are:/);
  const evidence = quotedClauses([fieldText]);
  assert.equal(evidence.classification, 'clear-quoted-values');
  assert.equal(evidence.clauses.length, 1, 'one whole quoted list');
  assert.ok(evidence.values.every(v => typeof v === 'string'));
  return { fieldText, values: evidence.values };
}

function expectedEntry(pointer) {
  const occurrences = report.occurrences.filter(o => o.nodes.some(n => n.pointer === pointer));
  assert.equal(occurrences.length, 1);
  const o = occurrences[0];
  assert.equal(o.nodes.length, 1, 'no multiply joined target');
  const [path, anchor] = o.sourceReference.split('#');
  const container = pointer === csvPointer ? { fieldContainerAnchor: 'local-file-export' } : {};
  const spec = { pointer, anchor, functionName: o.function, direction: o.direction, field: o.field, ...container };
  const html = pages.get(path);
  const pageBindings = report.source.pages.filter(p => p.sourcePath === path);
  assert.equal(pageBindings.length, 1);
  assert.equal(sha(html), pageBindings[0].sha256);
  const { fieldText, values } = sourceValues(html, spec);
  assert.deepEqual(values, o.values);
  assert.deepEqual([fieldText], o.sourceTexts);
  const links = active.paths['/' + o.object].post['x-wapi-functions']
    .filter(l => l.name === o.function);
  assert.equal(links.length, 1);
  assert.equal(links[0][`${o.direction}Schema`], pointer.split('/properties/')[0]);
  const before = at(active, pointer);
  assert.equal(before.type, 'string');
  const previousEnumPresent = Object.hasOwn(before, 'enum');
  const added = values.filter(v => !(before.enum || []).includes(v));
  const removed = (before.enum || []).filter(v => !values.includes(v));
  return {
    object: o.object, functionName: o.function, direction: o.direction, field: o.field, pointer,
    changeKind: previousEnumPresent ? 'replace-existing-enum' : 'add-new-enum-constraint',
    approvalGroup: previousEnumPresent ? 'additional-19-replacements' : 'key-type-addition',
    source: { path, sha256: sha(html), anchor, ...container, fieldText, fieldTextSha256: sha(fieldText), documentedValues: values },
    before, proposedAfter: { ...before, enum: values }, previousEnumPresent,
    valuesAddedToEnumDefinition: added, valuesRemovedFromEnumDefinition: removed,
    addsPreviouslyAbsentEnumConstraint: !previousEnumPresent,
    enumDomainEffect: !previousEnumPresent ? 'introduces-enum-restriction'
      : added.length && removed.length ? 'changes-existing-enum-domain'
        : removed.length ? 'narrows-existing-enum' : 'broadens-existing-enum',
  };
}
const expected = {
  formatVersion: 1, version: '2.13.7', status: 'awaiting-exact-approval',
  source: bindings,
  counts: { entries: 20, replacements: 19, additions: 1, input: 11, output: 9 },
  excluded: { originalReviewPointers: originalPointers, nonStringPointers, manualReviewOccurrences: 435 },
  limitations: [
    'Review data only; no approval or production correction.',
    'All replacements are contract changes, not editorial fixes; output changes are not automatically harmless.',
    'Adding key_type enum restricts a previously non-enumerated string domain. Values added to an enum definition do not imply broadened acceptance.',
    'Runtime, wire behavior, and compatibility are unverified.',
    'Enum domain effects describe schema definitions only, not server behavior.',
  ],
  entries: pointers.map(expectedEntry),
};
function validate(candidate) {
  assert.equal(active.info.version, '2.13.7');
  assert.equal(report.version, '2.13.7');
  for (const b of Object.values(bindings)) assert.equal(sha(inputs[b.path]), b.sha256);
  assert.deepEqual(candidate, expected, 'exact sealed source-bound review data only');
}
// Arrays are atomic: only an entire enum root may differ, never other metadata.
function diff(a, b, p = '#') {
  if (JSON.stringify(a) === JSON.stringify(b)) return [];
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) || Array.isArray(b)) return [p];
  return [...new Set([...Object.keys(a), ...Object.keys(b)])]
    .flatMap(k => diff(a[k], b[k], `${p}/${k.replace(/~/g, '~0').replace(/\//g, '~1')}`));
}
function checkProjection(projected, allowed) {
  assert.deepEqual(sorted(diff(active, projected)), sorted(allowed.map(p => p + '/enum')));
}
function projection(entries) {
  const copy = structuredClone(active);
  for (const e of entries) at(copy, e.pointer).enum = [...e.proposedAfter.enum];
  return copy;
}

test('sealed hashes, version, deterministic artifact and independent scope', () => {
  validate(proposal);
  assert.equal(artifactText, JSON.stringify(expected, null, 2) + '\n');
  assert.equal(new Set(pointers).size, 20);
  assert.deepEqual(original.entries.map(e => e.pointer), originalPointers);
  assert.equal(new Set([...pointers, ...originalPointers]).size, 22);
  const findings = report.occurrences.flatMap(o => o.nodes)
    .filter(n => ['enum-mismatch', 'missing-enum'].includes(n.classification)).map(n => n.pointer);
  assert.deepEqual(sorted(findings), sorted([...pointers, ...originalPointers]));
  assert.deepEqual(sorted(report.occurrences.flatMap(o => o.nodes)
    .filter(n => n.classification === 'non-string-node').map(n => n.pointer)), sorted(nonStringPointers));
  assert.equal(report.occurrences.filter(o => o.classification === 'manual-review').length, 435);
  assert.equal(proposal.entries.filter(e => e.previousEnumPresent).length, 19);
  assert.equal(proposal.entries.filter(e => e.direction === 'input').length, 11);
  assert.deepEqual(proposal.entries.reduce((counts, e) => {
    counts[e.enumDomainEffect] = (counts[e.enumDomainEffect] || 0) + 1;
    return counts;
  }, {}), { 'broadens-existing-enum': 5, 'narrows-existing-enum': 12,
    'changes-existing-enum-domain': 2, 'introduces-enum-restriction': 1 });
  const outputs = proposal.entries.filter(e => e.direction === 'output');
  assert.equal(outputs.length, 9);
  assert.ok(outputs.every(e => e.enumDomainEffect === 'narrows-existing-enum'
    && e.valuesRemovedFromEnumDefinition.length === 1 && !e.valuesAddedToEnumDefinition.length));
});

test('separate original 2, additional 20, combined 22 in-memory enum-only projections', () => {
  for (const e of original.entries) {
    const expectedOriginal = expectedEntry(e.pointer);
    assert.deepEqual(e.before, expectedOriginal.before);
    assert.deepEqual(e.proposedAfter, expectedOriginal.proposedAfter);
  }
  checkProjection(projection(original.entries), originalPointers);
  checkProjection(projection(proposal.entries), pointers);
  checkProjection(projection([...original.entries, ...proposal.entries]), [...originalPointers, ...pointers]);
});

const mutations = {
  'extra pointer': p => p.entries.push({ ...p.entries[0], pointer: nonStringPointers[0] }),
  'missing pointer': p => p.entries.pop(),
  'duplicate pointer': p => p.entries[1] = structuredClone(p.entries[0]),
  'original pointer included': p => p.entries[0].pointer = originalPointers[0],
  'type changed': p => p.entries[0].proposedAfter.type = 'number',
  'description changed': p => p.entries[0].proposedAfter.description += ' changed',
  'unexpected parent required': p => p.entries[0].required = ['other'],
  'source anchor drift': p => p.entries[0].source.anchor = 'wrong',
  'source hash drift': p => p.entries[0].source.sha256 = '0'.repeat(64),
  'source field drift': p => p.entries[0].field = 'other',
  'direction drift': p => p.entries[0].direction = 'output',
  'version drift': p => p.version = '2.14',
  'case changed': p => p.entries[0].proposedAfter.enum[1] = 'AZURE',
  'order changed': p => p.entries[0].proposedAfter.enum.reverse(),
  'numeric string coercion': p => p.entries[10].proposedAfter.enum = [128, 256, 512],
  'lowercase lost': p => p.entries[7].proposedAfter.enum = ['ID_RSA', 'ID_ECDSA'],
  'prose acronym added': p => p.entries[4].proposedAfter.enum.push('CSV'),
  'delta wrong': p => p.entries[0].valuesAddedToEnumDefinition = [],
  'approval group wrong': p => p.entries[0].approvalGroup = 'key-type-addition',
  'previous presence wrong': p => p.entries[0].previousEnumPresent = false,
  'addition presented as replacement': p => p.entries[7].changeKind = 'replace-existing-enum',
  'addition constraint hidden': p => p.entries[7].addsPreviouslyAbsentEnumConstraint = false,
  'replacement constraint flag wrong': p => p.entries[0].addsPreviouslyAbsentEnumConstraint = true,
  'enum domain effect wrong': p => p.entries[2].enumDomainEffect = 'broadens-existing-enum',
  'legacy misleading flag': p => p.entries[2].introducesRestriction = false,
  'unauthorized approval': p => p.approvalAuthorized = true,
  'unexpected source property': p => p.entries[0].source.authorized = true,
};
for (const [name, mutate] of Object.entries(mutations)) test(`reject ${name}`, () => {
  const candidate = structuredClone(proposal);
  mutate(candidate);
  assert.throws(() => validate(candidate));
});

test('primary proof rejects wrong anchor, function, direction, field, version and ambiguous lists', () => {
  const e = proposal.entries[0], html = pages.get(e.source.path);
  const spec = { ...e, anchor: e.source.anchor };
  for (const override of [{ anchor: 'wrong' }, { functionName: 'wrong' }, { direction: 'output' }, { field: 'wrong' }])
    assert.throws(() => sourceValues(html, { ...spec, ...override }));
  assert.throws(() => sourceValues(html.replaceAll('Infoblox WAPI 2.13.7 documentation', 'Infoblox WAPI 2.14 documentation'), spec));
  assert.throws(() => sourceValues(html + html, spec));
  assert.throws(() => sourceValues(html.replace('“AWS”, “Azure”', 'AWS, Azure'), spec));
});

test('csv_export requires its sole explicitly pinned field container and unambiguous groups', () => {
  const e = proposal.entries.find(e => e.pointer === csvPointer), html = pages.get(e.source.path);
  const spec = { ...e, anchor: e.source.anchor, fieldContainerAnchor: e.source.fieldContainerAnchor };
  assert.deepEqual(sourceValues(html, spec).values, e.proposedAfter.enum);
  for (const fieldContainerAnchor of [undefined, 'wrong', ['local-file-export', 'local-file-export']])
    assert.throws(() => sourceValues(html, { ...spec, fieldContainerAnchor }));
  for (const changed of [
    html.replace('<section id="local-file-export">', '<section id="wrong">'),
    html.replace('<section id="local-file-export">', '<section id="local-file-export"><section id="local-file-export">'),
    html.replace('<section id="local-file-export">', '<section id="local-file-export"><section id="ambiguous">'),
    html.replace('<section id="local-file-export">', '<section id="local-file-export"><p><strong>Input fields</strong></p>'),
    html.replace('</section>\n</section>\n<section id="download-csv-snapshot-file">',
      '</section>\n<section id="local-file-export"><h4>Duplicate sibling</h4></section>\n</section>\n<section id="download-csv-snapshot-file">'),
  ]) assert.throws(() => sourceValues(changed, spec));
  for (const mutate of [
    p => { delete p.entries[6].source.fieldContainerAnchor; },
    p => { p.entries[6].source.fieldContainerAnchor = 'wrong'; },
    p => { p.entries[6].source.fieldContainerAnchor = ['local-file-export', 'local-file-export']; },
    p => { p.entries[0].source.fieldContainerAnchor = 'local-file-export'; },
  ]) {
    const candidate = structuredClone(proposal);
    mutate(candidate);
    assert.throws(() => validate(candidate));
  }
});

test('full projection rejects parent required, output alternatives, and output metadata changes', () => {
  for (const mutate of [
    c => { c.components.schemas.Awsrte53taskgroupTaskControlInput.required = ['unexpected']; },
    c => { c.components.schemas.CertificateAuthserviceTestOcspResponderSettingsOutput.oneOf = [{ type: 'string' }]; },
    c => { c.paths['/certificate:authservice'].post['x-wapi-functions'][0].description += ' changed'; },
  ]) {
    const copy = projection(proposal.entries);
    mutate(copy);
    assert.throws(() => checkProjection(copy, pointers));
  }
});
