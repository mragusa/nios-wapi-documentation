import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { readTopologyRuleBaseline } from './topology-rule-baseline.mjs';
import { applyApprovedActiveEnums } from './approved-active-enums.mjs';
import { applyApprovedSnmpVersionEnums } from './approved-snmp-version-enums.mjs';
import { applyApprovedSipTransportEnums } from './approved-sip-transport-enums.mjs';
import { applyApprovedTopologyRuleEnums } from './approved-topology-rule-enums.mjs';
import { reviewField } from './review-manual-enum-source.mjs';
import { sections } from './compare-appliance-snapshot.mjs';
import { validateVersion } from './inventory-active-search.mjs';
import { plainText } from './render-appliance-field-reference.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const clone = o => JSON.parse(JSON.stringify(o));
const base = JSON.parse(readTopologyRuleBaseline());
const proposal = JSON.parse(fs.readFileSync(new URL('../sources/wapi-2.13.7.topology-rule-enum-proposal.json', import.meta.url)));
const entries = proposal.approvalGroups.flatMap(g => g.entries);
const at = (o, p) => p.slice(2).split('/').reduce((n, k) => n[k], o);
const writer = 'fs.writeFileSync(path.join(srcRoot, "openapi.json"), `${JSON.stringify(openapi, null, 2)}\\n`, "utf8");';
let code = fs.readFileSync(new URL('./generate-openapi.mjs', import.meta.url), 'utf8');
assert.equal(code.split(writer).length, 2);
code = code.replace(/^import .*;\n/gm, '')
  .replace('const __dirname = path.dirname(fileURLToPath(import.meta.url));', `const __dirname = ${JSON.stringify(path.join(root, 'new/scripts'))};`)
  .replace(writer, '').replace(/^console.log\(`Generated[^\n]+\n?/m, '');
assert.doesNotMatch(code, /\b(?:writeFileSync|appendFileSync|createWriteStream)\s*\(/);
const normalized = hook => (o, ctx) => Object.assign(o, hook(clone(o), clone(ctx)));
const generated = vm.runInNewContext(`${code}\n;({openapi, objects, parsedObjects, legacyRoot});`, {
  fs, path, process,
  applyApprovedActiveEnums: normalized(applyApprovedActiveEnums),
  applyApprovedSnmpVersionEnums: normalized(applyApprovedSnmpVersionEnums),
  applyApprovedSipTransportEnums: normalized(applyApprovedSipTransportEnums),
  applyApprovedTopologyRuleEnums: o => o,
  applyApprovedRirStatusEnums: o => o,
});
const context = clone({ objects: generated.objects, parsedObjects: generated.parsedObjects, legacyRoot: generated.legacyRoot });
const expected = clone(base);
for (const e of entries) at(expected, e.pointer).enum = e.proposedAfter.enum;

test('actual in-memory generator equals fixed baseline; exact four enum roots only', () => {
  assert.deepEqual(clone(generated.openapi), base);
  for (let i = 0; i < 2; i++) {
    const input = clone(base);
    assert.equal(applyApprovedTopologyRuleEnums(input, context), input);
    assert.deepEqual(input, expected);
  }
});
function rejects(name, alterInput, alterContext) {
  test(name, () => {
    const input = clone(base), ctx = clone(context);
    alterInput?.(input); alterContext?.(ctx);
    const before = JSON.stringify(input);
    assert.throws(() => applyApprovedTopologyRuleEnums(input, ctx));
    assert.equal(JSON.stringify(input), before);
  });
}
rejects('reject unrelated contract drift', o => { o.info.title += ' drift'; });
rejects('reject fourth target invalid without partial mutation', o => { at(o, entries[3].pointer).enum = [3]; });
rejects('reject missing target', o => { delete o.components.schemas.DtcTopologyRuleUpdate.properties.return_type; });
rejects('reject already applied input', o => { at(o, entries[0].pointer).enum.pop(); });
rejects('reject no-Create schema drift', o => { o.components.schemas.DtcTopologyRuleCreate = {}; });
rejects('reject no-POST drift', o => { o.paths['/dtc:topology:rule'].post = {}; });
rejects('reject GET response drift', o => { o.paths['/dtc:topology:rule'].get.responses['200'].content['application/json'].schema.oneOf[0].items.$ref = 'wrong'; });
rejects('reject PUT update membership drift', o => {
  const oneOf = o.paths['/{object_reference}'].put.requestBody.content['application/json'].schema.oneOf;
  oneOf.splice(oneOf.findIndex(s => s.$ref === '#/components/schemas/DtcTopologyRuleUpdate'), 1);
});
rejects('reject missing root', null, c => { c.legacyRoot = path.join(root, 'absent'); });
for (const list of ['objects', 'parsedObjects']) {
  rejects(`reject duplicate ${list} identity`, null, c => { c[list].push(clone(c[list].find(o => o.objectName === 'dtc:topology:rule'))); });
  rejects(`reject duplicate ${list} source`, null, c => { c[list].push({ objectName: 'wrong', sourcePath: 'objects/dtc.topology.rule.html' }); });
  rejects(`reject wrong ${list} association`, null, c => { c[list].find(o => o.objectName === 'dtc:topology:rule').sourcePath = '../wrong'; });
}
for (const field of ['dest_type', 'return_type']) {
  for (const [name, mutate] of [
    ['duplicate parsed field', o => o.fields.push(clone(o.fields.find(f => f.name === field)))],
    ['wrong parsed group', o => { o.fields.find(f => f.name === field).mode = 'search-only'; }],
    ['wrong parsed type', o => { o.fields.find(f => f.name === field).type = 'Integer'; }],
    ['wrong parsed schema', o => { o.fields.find(f => f.name === field).schema.type = 'number'; }],
  ]) rejects(`${field}: ${name}`, null, c => mutate(c.parsedObjects.find(o => o.objectName === 'dtc:topology:rule')));
}
function hookWithRead(readFileSync) {
  const source = fs.readFileSync(new URL('./approved-topology-rule-enums.mjs', import.meta.url), 'utf8')
    .replace(/^import .*;\n/gm, '')
    .replace('export function applyApprovedTopologyRuleEnums', 'function applyApprovedTopologyRuleEnums')
    .replaceAll('import.meta.url', JSON.stringify(new URL('./approved-topology-rule-enums.mjs', import.meta.url).href));
  return new Function('readFileSync', 'path', 'createHash', 'assert', 'reviewField', 'sections', 'validateVersion', 'plainText',
    `${source}\n;return applyApprovedTopologyRuleEnums;`)(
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
  ['approval requires both groups', 'approval.json', jsonChange(a => a.approvedGroups.pop())],
  ['approval rejects duplicated group', 'approval.json', jsonChange(a => { a.approvedGroups[1] = a.approvedGroups[0]; })],
  ['proposal group association', 'proposal.json', jsonChange(a => { a.approvalGroups[1].source.field = 'dest_type'; })],
  ['proposal pending statuses preserved', 'proposal.json', jsonChange(a => { a.approvalGroups[0].status = 'approved'; })],
  ['raw source drift', '.html', b => b + '\n'],
  ['duplicate raw group', '.html', b => b + '<section id="fields"></section>'],
  ['duplicate raw field', '.html', b => b + '<section id="return-type"></section>'],
  ['duplicate source signature', '.html', b => b + b],
  ['source no-Create drift', '.html', b => b.replace('Create (insert)', 'Create permitted')],
  ['wrong source literals', '.html', b => b.replace('<li><p>SERVER</p></li>', '<li><p>DTC</p></li>')],
]) test(`reject ${name} before mutation`, () => {
  const input = clone(base), before = JSON.stringify(input);
  const hook = hookWithRead((p, ...args) => {
    const bytes = fs.readFileSync(p, ...args);
    return String(p).endsWith(suffix) ? change(bytes.toString()) : bytes;
  });
  assert.throws(() => hook(input, context));
  assert.equal(JSON.stringify(input), before);
});
