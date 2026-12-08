// Test-only checkpoints of the fixed current generator; never writes its output.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { applyApprovedActiveEnums } from './approved-active-enums.mjs';
import { applyApprovedSnmpVersionEnums } from './approved-snmp-version-enums.mjs';
import { applyApprovedSipTransportEnums } from './approved-sip-transport-enums.mjs';
import { applyApprovedTopologyRuleEnums } from './approved-topology-rule-enums.mjs';
import { applyApprovedRirStatusEnums } from './approved-rir-status-enums.mjs';
import { applyApprovedRirActionEnums } from './approved-rir-action-enums.mjs';

const hooks = [
  'applyApprovedActiveEnums', 'applyApprovedSnmpVersionEnums',
  'applyApprovedSipTransportEnums', 'applyApprovedTopologyRuleEnums',
  'applyApprovedRirStatusEnums', 'applyApprovedRirActionEnums',
];
const imports = [
  'import fs from "node:fs";',
  'import path from "node:path";',
  'import { fileURLToPath } from "node:url";',
  'import { applyApprovedActiveEnums } from "./approved-active-enums.mjs";',
  'import { applyApprovedSnmpVersionEnums } from "./approved-snmp-version-enums.mjs";',
  'import { applyApprovedSipTransportEnums } from "./approved-sip-transport-enums.mjs";',
  'import { applyApprovedTopologyRuleEnums } from "./approved-topology-rule-enums.mjs";',
  'import { applyApprovedRirStatusEnums } from "./approved-rir-status-enums.mjs";',
  'import { applyApprovedRirActionEnums } from "./approved-rir-action-enums.mjs";',
].join('\n');
const calls = hooks.map(name => `${name}(openapi, { legacyRoot, objects, parsedObjects });`).join('\n');
const writer = 'fs.writeFileSync(path.join(srcRoot, "openapi.json"), `${JSON.stringify(openapi, null, 2)}\\n`, "utf8");';
const log = 'console.log(`Generated openapi.json for ${parsedObjects.length} objects and ${openapi["x-wapi-source"].functionCount} functions.`);';
const dirname = 'const __dirname = path.dirname(fileURLToPath(import.meta.url));';
const clone = value => JSON.parse(JSON.stringify(value));
const readOnlyFs = Object.freeze({
  readFileSync: fs.readFileSync, readdirSync: fs.readdirSync, existsSync: fs.existsSync,
});

// Pure fixture validation/transformation only. The loader never accepts source.
export function prepareGeneratorForHarness(source) {
  assert.equal(typeof source, 'string');
  assert.ok(source.startsWith(imports + '\n\n'), 'unexpected generator imports');
  assert.ok(source.endsWith(`${calls}\n${writer}\n${log}\n`), 'unexpected hook order or writer shape');
  let code = source.slice(imports.length).replace(`${calls}\n${writer}\n${log}\n`, '');
  assert.doesNotMatch(code, /\bimport(?!\.meta\b)|\b(?:applyApproved\w*|writeFile\w*|appendFile\w*|createWriteStream)\b/, 'unexpected imports, hooks or writers');
  assert.doesNotMatch(code, /\bfs\.(?!readFileSync\b|readdirSync\b|existsSync\b)/, 'unsupported filesystem operation');
  assert.equal(code.split(dirname).length, 2, 'unexpected dirname bootstrap');
  code = code.replace(dirname, `const __dirname = ${JSON.stringify(fileURLToPath(new URL('.', import.meta.url)))};`);
  return `${code}\n${calls}\n;({openapi, objects, parsedObjects, legacyRoot});`;
}

export function loadPreApprovalStage(stage) {
  assert.ok(typeof stage === 'string' && ['snmp', 'sip', 'topology', 'rir', 'rir-action'].includes(stage), 'unknown pre-approval stage');
  const before = { snmp: 1, sip: 2, topology: 3, rir: 4, 'rir-action': 5 }[stage];
  const normalized = hook => (o, context) => Object.assign(o, hook(clone(o), clone(context)));
  const preceding = [
    applyApprovedActiveEnums, applyApprovedSnmpVersionEnums,
    applyApprovedSipTransportEnums, applyApprovedTopologyRuleEnums,
    applyApprovedRirStatusEnums, applyApprovedRirActionEnums,
  ];
  const bindings = Object.fromEntries(hooks.map((name, i) => [name, i < before ? normalized(preceding[i]) : o => o]));
  const code = prepareGeneratorForHarness(fs.readFileSync(new URL('./generate-openapi.mjs', import.meta.url), 'utf8'));
  return vm.runInNewContext(code, { fs: readOnlyFs, path, process, ...bindings });
}
