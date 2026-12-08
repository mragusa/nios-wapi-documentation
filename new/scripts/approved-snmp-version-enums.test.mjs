import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { readSnmpVersionBaseline } from './snmp-version-baseline.mjs';
import { applyApprovedActiveEnums } from './approved-active-enums.mjs';
import { applyApprovedSnmpVersionEnums } from './approved-snmp-version-enums.mjs';
import { reviewField } from './review-manual-enum-source.mjs';
import { sections } from './compare-appliance-snapshot.mjs';
import { validateVersion } from './inventory-active-search.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const clone = o => JSON.parse(JSON.stringify(o));
const base = JSON.parse(readSnmpVersionBaseline());
const proposal = JSON.parse(fs.readFileSync(new URL('../sources/wapi-2.13.7.snmp-version-enum-proposal.json', import.meta.url)));
const at = (o, p) => p.slice(2).split('/').reduce((n, k) => n[k], o);
// Run the actual parser in memory, suppressing its sole writer and this hook.
const writer = 'fs.writeFileSync(path.join(srcRoot, "openapi.json"), `${JSON.stringify(openapi, null, 2)}\\n`, "utf8");';
let code = fs.readFileSync(new URL('./generate-openapi.mjs', import.meta.url), 'utf8');
assert.equal(code.split(writer).length, 2);
code = code.replace(/^import .*;\n/gm, '')
  .replace('const __dirname = path.dirname(fileURLToPath(import.meta.url));', `const __dirname = ${JSON.stringify(path.join(root, 'new/scripts'))};`)
  .replace(writer, '').replace(/^console.log\(`Generated[^\n]+\n?/m, '');
assert.doesNotMatch(code, /\b(?:writeFileSync|appendFileSync|createWriteStream)\s*\(/);
const generated = vm.runInNewContext(`${code}\n;({openapi, objects, parsedObjects, legacyRoot});`, {
  fs, path, process, applyApprovedActiveEnums, applyApprovedSnmpVersionEnums: o => o,
  // Isolate the pre-SNMP stage; final SIP/output tests cover the complete chain.
  applyApprovedSipTransportEnums: o => o,
  applyApprovedTopologyRuleEnums: o => o,
  applyApprovedRirStatusEnums: o => o,
});
const context = clone({ objects: generated.objects, parsedObjects: generated.parsedObjects, legacyRoot: generated.legacyRoot });
const expected = clone(base);
for (const e of proposal.entries) at(expected, e.pointer).enum = e.proposedAfter.enum;

test('fresh in-memory parser baseline and exact three enum-only changes', () => {
  assert.deepEqual(clone(generated.openapi), base);
  for (let i = 0; i < 2; i++) {
    const input = clone(base);
    assert.equal(applyApprovedSnmpVersionEnums(input, context), input);
    assert.deepEqual(input, expected);
  }
});
function rejects(name, alterInput, alterContext) {
  test(name, () => {
    const input = clone(base), ctx = clone(context);
    alterInput?.(input); alterContext?.(ctx);
    const before = JSON.stringify(input);
    assert.throws(() => applyApprovedSnmpVersionEnums(input, ctx));
    assert.equal(JSON.stringify(input), before);
  });
}
rejects('reject unrelated target drift', o => { o.info.title += ' drift'; });
rejects('reject malformed last before without mutating first', o => { at(o, proposal.entries[2].pointer).enum = [3]; });
rejects('reject missing target', o => { delete o.components.schemas.DtcMonitorSnmpUpdate.properties.version; });
rejects('reject already applied input', o => { at(o, proposal.entries[0].pointer).enum.pop(); });
rejects('reject missing root', null, c => { c.legacyRoot = path.join(root, 'absent'); });
for (const list of ['objects', 'parsedObjects']) {
  rejects(`reject duplicate ${list} identity`, null, c => { c[list].push(clone(c[list].find(o => o.objectName === 'dtc:monitor:snmp'))); });
  rejects(`reject duplicate ${list} source`, null, c => { c[list].push({ objectName: 'wrong', sourcePath: 'objects/dtc.monitor.snmp.html' }); });
  rejects(`reject wrong ${list} association`, null, c => { c[list].find(o => o.objectName === 'dtc:monitor:snmp').sourcePath = '../wrong'; });
}
for (const [name, mutate] of [
  ['duplicate parsed field', o => o.fields.push(clone(o.fields.find(f => f.name === 'version')))],
  ['wrong parsed group', o => { o.fields.find(f => f.name === 'version').mode = 'search-only'; }],
  ['wrong parsed type', o => { o.fields.find(f => f.name === 'version').type = 'Integer'; }],
  ['wrong parsed schema', o => { o.fields.find(f => f.name === 'version').schema.type = 'number'; }],
]) rejects(name, null, c => mutate(c.parsedObjects.find(o => o.objectName === 'dtc:monitor:snmp')));

function hookWithRead(readFileSync) {
  const source = fs.readFileSync(new URL('./approved-snmp-version-enums.mjs', import.meta.url), 'utf8')
    .replace(/^import .*;\n/gm, '')
    .replace('export function applyApprovedSnmpVersionEnums', 'function applyApprovedSnmpVersionEnums')
    .replaceAll('import.meta.url', JSON.stringify(new URL('./approved-snmp-version-enums.mjs', import.meta.url).href));
  return vm.runInNewContext(`${source}\n;applyApprovedSnmpVersionEnums`, {
    readFileSync, path, createHash, assert, reviewField, sections, validateVersion, URL, structuredClone,
  });
}
for (const [name, suffix, change] of [
  ['proposal seal', 'proposal.json', b => b + '\n'],
  ['approval seal', 'approval.json', b => b + '\n'],
  ['raw source drift', '.html', b => b + '\n'],
  ['duplicate raw group', '.html', b => b.replace('id="fields"', 'id="fields"') + '<section id="fields"></section>'],
  ['duplicate source signature', '.html', b => b + b],
  ['wrong source literals', '.html', b => b.replace('<li><p>V3</p></li>', '<li><p>SNMP</p></li>')],
]) test(`reject ${name} before mutation`, () => {
  const input = clone(base), before = JSON.stringify(input);
  const hook = hookWithRead((p, ...args) => {
    const bytes = fs.readFileSync(p, ...args);
    return String(p).endsWith(suffix) ? change(bytes.toString()) : bytes;
  });
  assert.throws(() => hook(input, context));
  assert.equal(JSON.stringify(input), before);
});
