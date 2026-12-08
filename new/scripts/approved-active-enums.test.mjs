import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { readActiveEnumBaseline } from './active-enum-baseline.mjs';
import { applyApprovedActiveEnums } from './approved-active-enums.mjs';
import { createHash } from 'node:crypto';
import { sections } from './compare-appliance-snapshot.mjs';
import { plainText } from './render-appliance-field-reference.mjs';
import { validateVersion } from './inventory-active-search.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const clone = o => JSON.parse(JSON.stringify(o));
const proposal = JSON.parse(fs.readFileSync(new URL('../sources/wapi-2.13.7.additional-enum-proposal.json', import.meta.url)));
const at = (o, p) => p.slice(2).split('/').reduce((n, k) => n[k], o);
function load(source) {
  const writer = 'fs.writeFileSync(path.join(srcRoot, "openapi.json"), `${JSON.stringify(openapi, null, 2)}\\n`, "utf8");';
  assert.equal(source.split(writer).length, 2);
  const code = source.replace(/^import .*;\n/gm, '')
    .replace('const __dirname = path.dirname(fileURLToPath(import.meta.url));', `const __dirname = ${JSON.stringify(path.join(root, 'new/scripts'))};`)
    .replace(writer, '').replace(/^console.log\(`Generated[^\n]+\n?/m, '');
  assert.doesNotMatch(code, /\b(?:writeFileSync|writeFile|appendFileSync|appendFile|createWriteStream)\s*\(/);
  return vm.runInNewContext(`${code}\n;({openapi, objects, parsedObjects, legacyRoot, enumValues, schemaForType});`, {
    fs, path, process, applyApprovedActiveEnums,
    // Isolate the approved20 stage; separate hook/output tests verify later stages.
    applyApprovedSnmpVersionEnums: openapi => openapi,
    applyApprovedSipTransportEnums: openapi => openapi,
    applyApprovedTopologyRuleEnums: openapi => openapi,
    applyApprovedRirStatusEnums: openapi => openapi,
    applyApprovedRirActionEnums: openapi => openapi,
  });
}
const historicalSource = readActiveEnumBaseline('generator').toString('utf8');
const historical = load(historicalSource);
const base = clone(historical.openapi);
const context = clone({ objects: historical.objects, parsedObjects: historical.parsedObjects, legacyRoot: historical.legacyRoot });
const expected = clone(base);
for (const e of proposal.entries) at(expected, e.pointer).enum = e.source.documentedValues;

test('isolated approved20 stage in current generator produces only its exact twenty enum roots without writing', () => {
  const current = load(fs.readFileSync(new URL('./generate-openapi.mjs', import.meta.url), 'utf8'));
  assert.deepEqual(clone(current.openapi), expected);
  for (const key of ['enumValues', 'schemaForType']) assert.equal(current[key].toString(), historical[key].toString());
  for (let i = 0; i < 2; i++) {
    const fresh = clone(base);
    applyApprovedActiveEnums(fresh, context);
    assert.deepEqual(fresh, expected);
  }
});
function rejects(name, alterBase, alterContext) {
  test(name, () => {
    const input = clone(base), ctx = clone(context);
    alterBase?.(input); alterContext?.(ctx);
    const before = JSON.stringify(input);
    assert.throws(() => applyApprovedActiveEnums(input, ctx));
    assert.equal(JSON.stringify(input), before, 'all failure paths preserve every input node');
  });
}
rejects('prepatched input is not a new baseline', o => { at(o, proposal.entries[0].pointer).enum = proposal.entries[0].source.documentedValues; });
rejects('incidental base metadata drift fails closed', o => { o.info.title += ' drift'; });
rejects('missing target fails closed', o => { delete o.components.schemas.Awsrte53taskgroupTaskControlInput; });
rejects('numeric coercion is never accepted', o => { at(o, proposal.entries[0].pointer).enum = [1]; });
rejects('missing selected source root', null, c => { c.legacyRoot = path.join(root, 'absent-sealed-source'); });
rejects('wrong selected source root', null, c => { c.legacyRoot = root; });
rejects('missing metadata', null, c => { c.objects = []; });
rejects('duplicate metadata', null, c => { c.objects.push(c.objects.find(o => o.objectName === proposal.entries[0].object)); });
rejects('wrong source association', null, c => { c.objects.find(o => o.objectName === proposal.entries[0].object).sourcePath = '../unsafe.html'; });
rejects('missing parsed object', null, c => { c.parsedObjects = []; });
rejects('wrong parsed source association', null, c => { c.parsedObjects.find(o => o.objectName === proposal.entries[0].object).sourcePath = 'objects/wrong.html'; });
for (const [name, change] of [
  ['missing function', o => { o.functions = []; }],
  ['duplicate function', o => { o.functions.push(o.functions.find(f => f.name === proposal.entries[0].functionName)); }],
  ['wrong function anchor', o => { o.functions.find(f => f.name === proposal.entries[0].functionName).id = 'wrong'; }],
  ['missing directional field', o => { o.functions.find(f => f.name === proposal.entries[0].functionName).input = []; }],
  ['wrong directional field text', o => { o.functions.find(f => f.name === proposal.entries[0].functionName).input.find(f => f.name === proposal.entries[0].field).text = 'wrong'; }],
]) rejects(name, null, c => change(c.parsedObjects.find(o => o.objectName === proposal.entries[0].object)));
rejects('last target invalid prevents even the first assignment', null, c => {
  const e = proposal.entries.at(-1);
  c.parsedObjects.find(o => o.objectName === e.object).functions.find(f => f.name === e.functionName)[e.direction] = [];
});

// Exercise the real hook with corrupted read-only bytes, without changing files
// or exposing any production injection/bypass option.
function hookWithRead(readFileSync) {
  const source = fs.readFileSync(new URL('./approved-active-enums.mjs', import.meta.url), 'utf8')
    .replace(/^import .*;\n/gm, '')
    .replace('export function applyApprovedActiveEnums', 'function applyApprovedActiveEnums')
    .replaceAll('import.meta.url', JSON.stringify(new URL('./approved-active-enums.mjs', import.meta.url).href));
  return vm.runInNewContext(`${source}\n;applyApprovedActiveEnums`, {
    readFileSync, path, createHash, assert, sections, plainText, validateVersion, URL,
  });
}
for (const [name, change] of [
  ['approval status', a => { a.status = 'pending'; }],
  ['approval group', a => { a.targets[0].approvalGroup = 'original-two'; }],
  ['approval pointer', a => { a.targets[0].pointer = a.excludedPointers[0]; }],
  ['approval count', a => { a.targets.pop(); }],
  ['approval kind', a => { a.targets[0].changeKind = 'add-new-enum-constraint'; }],
]) test(`sealed bytes reject ${name} before any mutation`, () => {
  const input = clone(base), before = JSON.stringify(input);
  const hook = hookWithRead((p, ...args) => {
    const bytes = fs.readFileSync(p, ...args);
    if (!String(p).endsWith('additional-enum-approval.json')) return bytes;
    const a = JSON.parse(bytes); change(a); return Buffer.from(JSON.stringify(a));
  });
  assert.throws(() => hook(input, context), /sealed exact approval/);
  assert.equal(JSON.stringify(input), before);
});
for (const [name, change] of [
  ['proposal status', p => { p.status = 'approved'; }],
  ['proposal before', p => { p.entries[0].before.type = 'number'; }],
  ['proposal numeric coercion', p => { p.entries[0].proposedAfter.enum = [1]; }],
  ['proposal unexpected target', p => { p.entries[0].pointer = '#/components/schemas/WapiError'; }],
]) test(`sealed bytes reject ${name} before any mutation`, () => {
  const input = clone(base), before = JSON.stringify(input);
  const hook = hookWithRead((p, ...args) => {
    const bytes = fs.readFileSync(p, ...args);
    if (!String(p).endsWith('additional-enum-proposal.json')) return bytes;
    const a = JSON.parse(bytes); change(a); return Buffer.from(JSON.stringify(a));
  });
  assert.throws(() => hook(input, context), /sealed pending proposal/);
  assert.equal(JSON.stringify(input), before);
});
test('wrong selected raw source bytes fail before any enum assignment', () => {
  const input = clone(base), before = JSON.stringify(input);
  const hook = hookWithRead((p, ...args) => {
    const bytes = fs.readFileSync(p, ...args);
    return String(p).endsWith('.html') ? `${bytes}\nwrong source` : bytes;
  });
  assert.throws(() => hook(input, context), /selected root raw page/);
  assert.equal(JSON.stringify(input), before);
});
