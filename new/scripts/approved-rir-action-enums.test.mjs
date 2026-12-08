import test from 'node:test';
import { loadPreApprovalStage } from './approved-enum-generator-harness.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { readRirActionBaseline } from './rir-action-baseline.mjs';
import { applyApprovedRirActionEnums } from './approved-rir-action-enums.mjs';
import { reviewField } from './review-manual-enum-source.mjs';
import { sections } from './compare-appliance-snapshot.mjs';
import { validateVersion } from './inventory-active-search.mjs';
import { plainText } from './render-appliance-field-reference.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const clone = o => JSON.parse(JSON.stringify(o));
const base = JSON.parse(readRirActionBaseline());
const proposal = JSON.parse(fs.readFileSync(new URL('../sources/wapi-2.13.7.rir-action-enum-proposal.json', import.meta.url)));
const entries = proposal.approvalGroups.flatMap(g => g.entries);
const at = (o, p) => p.slice(2).split('/').reduce((n, k) => n[k], o);
const generated = loadPreApprovalStage('rir-action');
const context = clone({ objects: generated.objects, parsedObjects: generated.parsedObjects, legacyRoot: generated.legacyRoot });
const expected = clone(base);
for (const e of entries) at(expected, e.pointer).enum = e.proposedAfter.enum;
const sources = proposal.approvalGroups.flatMap(g => g.sources);
function differences(a, b, p = '#') {
  if (JSON.stringify(a) === JSON.stringify(b)) return [];
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) || Array.isArray(b)) return [p];
  return [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap(k => differences(a[k], b[k], p + '/' + k));
}

test('actual in-memory generator equals fixed baseline; exact fourteen enum roots only', () => {
  assert.deepEqual(clone(generated.openapi), base);
  assert.equal(createHash('sha256').update(JSON.stringify(base, null, 2) + '\n').digest('hex'), 'aee88a7dbb908ee90ed449442a3da69c391adc10d03c322af8ff0233c9e1bdb8');
  assert.deepEqual(differences(base, expected).sort(), entries.map(e => e.pointer + '/enum').sort());
  assert.equal(createHash('sha256').update(JSON.stringify(expected, null, 2) + '\n').digest('hex'), 'd04e1d95b2a49f525b8a4b23e911c1a316eb863257385d787d7149250d54765f');
  assert.deepEqual(base.paths, expected.paths);
  for (const e of [...proposal.excludedNodes, ...proposal.excludedResizeInputs]) assert.deepEqual(at(expected, e.pointer), e.before);
  for (const schema of ['Network', 'Networkcontainer', 'Ipv6network', 'Ipv6networkcontainer']) {
    assert.equal(Object.hasOwn(expected.components.schemas[schema + 'Response'].properties, 'rir_registration_action'), false);
  }
  assert.equal(proposal.excludedControlPointers.length, 14);
  for (const p of proposal.excludedControlPointers) assert.deepEqual(at(base, p), at(expected, p));
  for (let i = 0; i < 2; i++) {
    const input = clone(base);
    assert.equal(applyApprovedRirActionEnums(input, context), input);
    assert.deepEqual(input, expected);
  }
});
function rejects(name, alterInput, alterContext) {
  test(name, () => {
    const input = clone(base), ctx = clone(context);
    alterInput?.(input); alterContext?.(ctx);
    const before = JSON.stringify(input);
    assert.throws(() => applyApprovedRirActionEnums(input, ctx));
    assert.equal(JSON.stringify(input), before);
  });
}
rejects('reject unrelated contract drift', o => { o.info.title += ' drift'; });
rejects('reject fourteenth target invalid without partial mutation', o => { at(o, entries[13].pointer).enum = [3]; });
rejects('reject missing target', o => { delete o.components.schemas.Ipv6networktemplateUpdate.properties.rir_registration_action; });
rejects('reject already applied input', o => { at(o, entries[0].pointer).enum.pop(); });
rejects('reject GET response drift', o => { o.paths['/network'].get.responses['200'].content['application/json'].schema.oneOf[0].items.$ref = 'wrong'; });
rejects('reject POST create drift', o => { o.paths['/network'].post.requestBody.content['application/json'].schema = {}; });
rejects('reject PUT update membership drift', o => { o.paths['/{object_reference}'].put['x-wapi-supported-objects'] = []; });
rejects('reject concrete response presence', o => { o.components.schemas.NetworkResponse.properties.rir_registration_action = {}; });
rejects('reject resize metadata drift', o => { o.paths['/networkcontainer'].post['x-wapi-functions'].find(f => f.name === 'resize').inputSchema = '#/wrong'; });
for (const e of [...proposal.excludedNodes, ...proposal.excludedResizeInputs]) {
  rejects(`reject excluded metadata drift ${e.pointer}`, o => { at(o, e.pointer).description += ' drift'; });
}
rejects('reject missing root', null, c => { c.legacyRoot = path.join(root, 'absent'); });
for (const source of sources) {
  for (const list of ['objects', 'parsedObjects']) {
    rejects(`${source.object}: missing ${list} cohort member`, null, c => {
      c[list] = c[list].filter(o => o.objectName !== source.object);
    });
  }
}
for (const list of ['objects', 'parsedObjects']) {
  rejects(`reject duplicate ${list} identity`, null, c => { c[list].push(clone(c[list].find(o => o.objectName === 'ipv6networktemplate'))); });
  rejects(`reject duplicate ${list} source`, null, c => { c[list].push({ objectName: 'wrong', sourcePath: 'objects/ipv6networktemplate.html' }); });
  rejects(`reject wrong ${list} association`, null, c => { c[list].find(o => o.objectName === 'ipv6networktemplate').sourcePath = '../wrong'; });
}
for (const field of ['rir_registration_action']) {
  for (const [name, mutate] of [
    ['duplicate parsed field', o => o.fields.push(clone(o.fields.find(f => f.name === field)))],
    ['wrong parsed group', o => { o.fields.find(f => f.name === field).mode = 'search-only'; }],
    ['wrong parsed type', o => { o.fields.find(f => f.name === field).type = 'Integer'; }],
    ['wrong parsed schema', o => { o.fields.find(f => f.name === field).schema.type = 'number'; }],
  ]) rejects(`${field}: ${name}`, null, c => mutate(c.parsedObjects.find(o => o.objectName === 'ipv6networktemplate')));
}
function hookWithRead(readFileSync) {
  const source = fs.readFileSync(new URL('./approved-rir-action-enums.mjs', import.meta.url), 'utf8')
    .replace(/^import .*;\n/gm, '')
    .replace('export function applyApprovedRirActionEnums', 'function applyApprovedRirActionEnums')
    .replaceAll('import.meta.url', JSON.stringify(new URL('./approved-rir-action-enums.mjs', import.meta.url).href));
  return new Function('readFileSync', 'path', 'createHash', 'assert', 'reviewField', 'sections', 'validateVersion', 'plainText',
    `${source}\n;return applyApprovedRirActionEnums;`)(
    readFileSync, path, createHash, assert, reviewField, sections, validateVersion, plainText);
}
test('positive injected-reader control succeeds', () => {
  const input = clone(base);
  hookWithRead(fs.readFileSync)(input, context);
  assert.deepEqual(input, expected);
});
const jsonChange = fn => bytes => {
  const value = JSON.parse(bytes); fn(value);
  return JSON.stringify(value, null, 2) + '\n';
};
for (const [name, suffix, change] of [
  ['proposal seal', 'proposal.json', b => b + '\n'],
  ['approval seal', 'approval.json', b => b + '\n'],
  ['approval requires all four groups', 'approval.json', jsonChange(a => a.approvedGroups.pop())],
  ['approval rejects duplicated group', 'approval.json', jsonChange(a => { a.approvedGroups[1] = a.approvedGroups[0]; })],
  ['proposal group association', 'proposal.json', jsonChange(a => { a.approvalGroups[1].sources[0].field = 'wrong'; })],
  ['proposal pending statuses preserved', 'proposal.json', jsonChange(a => { a.approvalGroups[0].status = 'approved'; })],
  ['raw source drift', '.html', b => b + '\n'],
  ['duplicate raw group', '.html', b => b + '<section id="fields"></section>'],
  ['duplicate raw field', '.html', b => b + '<section id="rir-registration-action"></section>'],
  ['duplicate source signature', '.html', b => b + b],
  ['source default drift', '.html', b => b.replace('<em>undefined</em>', '<em>NONE</em>')],
  ['wrong source literals', '.html', b => b.replace('<li><p>CREATE</p></li>', '<li><p>RIR</p></li>')],
  ['source signature drift', '.html', b => b.replace('id="network.rir_registration_action"', 'id="wrong"')],
  ['source version drift', '.html', b => b.replaceAll('Infoblox WAPI 2.13.7 documentation', 'Infoblox WAPI 2.14 documentation')],
  ['source flags drift', '.html', b => b.replaceAll('<td><p>N/A</p></td>', '<td><p>Y</p></td>')],
  ['source action distinction drift', '.html', b => b.replace('<li><p>CREATE</p></li>', '<li><p>WRONG</p></li>')],
  ['approval response drift', 'approval.json', jsonChange(a => { a.userResponses.reverse(); })],
  ['approval target source drift', 'approval.json', jsonChange(a => { a.targets[13].sourceId = 'wrong'; })],
  ['proposal excluded actions drift', 'proposal.json', jsonChange(a => { a.excludedControlPointers.pop(); })],
]) test(`reject ${name} before mutation`, () => {
  const input = clone(base), before = JSON.stringify(input);
  const hook = hookWithRead((p, ...args) => {
    const bytes = fs.readFileSync(p, ...args);
    return String(p).endsWith(suffix) ? change(bytes.toString()) : bytes;
  });
  assert.throws(() => hook(input, context));
  assert.equal(JSON.stringify(input), before);
});
for (const source of sources) test(`reject selected raw hash drift without partial mutation: ${source.object}`, () => {
  const input = clone(base), before = JSON.stringify(input);
  const hook = hookWithRead((p, ...args) => {
    const bytes = fs.readFileSync(p, ...args);
    return String(p).endsWith(`/objects/${source.object}.html`) ? bytes.toString() + '\n' : bytes;
  });
  assert.throws(() => hook(input, context));
  assert.equal(JSON.stringify(input), before);
});
