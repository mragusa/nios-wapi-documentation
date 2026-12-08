import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { loadPreApprovalStage, prepareGeneratorForHarness } from './approved-enum-generator-harness.mjs';

const read = name => fs.readFileSync(new URL(name, import.meta.url), 'utf8');
const source = read('./generate-openapi.mjs');
const digest = value => createHash('sha256').update(value).digest('hex');
const checkpoints = [
  ['snmp', '6c29f44c5949248ca0d8ab1ebbf99e1bae0c23f7516fcc9e8ed0a1c394386663'],
  ['sip', 'ecb55f1fb0b4421ef7276380b9a7f6ea687ed2d46861a712824dc9aab8bdde13'],
  ['topology', 'afb8a7b98a953a590dfa7036082433bfc4d9cee8c7f2b959d892f134d5af7565'],
  ['rir', 'dc4f4229ac00fec534149abb8d602f7755cc2900cc55d4df243207e77da96a54'],
  ['rir-action', 'aee88a7dbb908ee90ed449442a3da69c391adc10d03c322af8ff0233c9e1bdb8'],
];
const artifacts = ['../src/openapi.json', '../dist/openapi.json', '../dist/openapi/index.html'];
for (const [stage, expected] of checkpoints) {
  test(`real ${stage} checkpoint digest and unchanged on-disk artifacts`, () => {
    const before = artifacts.map(read);
    const generated = loadPreApprovalStage(stage);
    assert.deepEqual(Object.keys(generated), ['openapi', 'objects', 'parsedObjects', 'legacyRoot']);
    assert.equal(digest(JSON.stringify(generated.openapi, null, 2) + '\n'), expected);
    assert.deepEqual(artifacts.map(read), before);
    assert.equal(digest(before[0]), 'd04e1d95b2a49f525b8a4b23e911c1a316eb863257385d787d7149250d54765f');
    assert.equal(before[0], before[1]);
    const inline = [...before[2].matchAll(/<script id="openapi-inline-spec" type="application\/json">([\s\S]*?)<\/script>/g)];
    assert.equal(inline.length, 1);
    assert.deepEqual(JSON.parse(inline[0][1]), JSON.parse(before[0]));
  });
}

test('reject unknown stages, nonstrings and inherited property names', () => {
  for (const stage of [undefined, null, 0, {}, [], new String('snmp'), 'active', '', 'toString', '__proto__', 'constructor'])
    assert.throws(() => loadPreApprovalStage(stage), /unknown pre-approval stage/);
});

const active = 'applyApprovedActiveEnums(openapi, { legacyRoot, objects, parsedObjects });';
const snmp = 'applyApprovedSnmpVersionEnums(openapi, { legacyRoot, objects, parsedObjects });';
const writer = 'fs.writeFileSync(path.join(srcRoot, "openapi.json"), `${JSON.stringify(openapi, null, 2)}\\n`, "utf8");';
for (const [name, mutate] of [
  ['unknown hook import', s => s.replace('import fs', 'import { applyApprovedExtraEnums } from "./extra.mjs";\nimport fs')],
  ['missing hook import', s => s.replace(/^import \{ applyApprovedSnmpVersionEnums \}.*\n/m, '')],
  ['duplicate hook import', s => s.replace('import fs', 'import { applyApprovedActiveEnums } from "./approved-active-enums.mjs";\nimport fs')],
  ['unknown hook call', s => s.replace(active, active + '\napplyApprovedExtraEnums(openapi);')],
  ['duplicate hook call', s => s.replace(active, active + '\n' + active)],
  ['missing hook call', s => s.replace(snmp + '\n', '')],
  ['reordered hooks', s => s.replace(active + '\n' + snmp, snmp + '\n' + active)],
  ['changed writer', s => s.replace('"utf8");\nconsole.log', '"ascii");\nconsole.log')],
  ['duplicate writer', s => s.replace(writer, writer + '\n' + writer)],
  ['extra writer', s => s.replace('const repoRoot', 'fs.appendFileSync("unexpected", "x");\nconst repoRoot')],
  ['unsupported filesystem operation', s => s.replace('const repoRoot', 'fs.unsupportedOperation();\nconst repoRoot')],
  ['changed dirname', s => s.replace('const __dirname =', 'let __dirname =')],
]) test(`fail closed: ${name}`, () => assert.throws(() => prepareGeneratorForHarness(mutate(source))));

test('pure preparation accepts current bootstrap, removes writer, and never executes fixtures', () => {
  assert.doesNotMatch(prepareGeneratorForHarness(source), /writeFileSync|console\.log|^import /m);
  assert.doesNotThrow(() => prepareGeneratorForHarness(source.replace('const repoRoot', 'throw new Error("not executed");\nconst repoRoot')));
  for (const input of [null, {}, 1]) assert.throws(() => prepareGeneratorForHarness(input));
});

test('production has no harness dependency or stage bypass; helper has no historical readers', () => {
  for (const name of ['generate-openapi', 'approved-active-enums', 'approved-snmp-version-enums', 'approved-sip-transport-enums', 'approved-topology-rule-enums', 'approved-rir-status-enums', 'approved-rir-action-enums'])
    assert.doesNotMatch(read(`./${name}.mjs`), /approved-enum-generator-harness|loadPreApprovalStage|prepareGeneratorForHarness/);
  // Preserve the existing source-root override; no stage-selection bypass.
  assert.doesNotMatch(source.replaceAll('process.env.LEGACY_WAPI_DOCS_DIR', ''), /process\.env|process\.argv/);
  assert.doesNotMatch(read('./approved-enum-generator-harness.mjs'), /baseline\.mjs|child_process|git\s/);
  assert.doesNotMatch(read('./approved-active-enum-output.test.mjs'), /approved-enum-generator-harness/);
});
