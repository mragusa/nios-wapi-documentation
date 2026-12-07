import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { extractRepresentativeReadGroup, classifyRepresentativeRead, sourcePath, sha256 } from './read-example-contract.mjs';

const fixture = fileURLToPath(new URL('./fixtures/go-sdk-request-capture/', import.meta.url));
const root = fileURLToPath(new URL('../../', import.meta.url));
const sdk = 'github.com/infobloxopen/infoblox-go-client/v2';
export function childEnvironment(input = {}) {
  const env = {};
  for (const key of ['PATH', 'HOME', 'TMPDIR', 'GOCACHE', 'GOMODCACHE']) {
    if (typeof input[key] === 'string') env[key] = input[key];
  }
  return { ...env, GOPROXY: 'off', GOSUMDB: 'off', GOTOOLCHAIN: 'local', GOWORK: 'off', GOENV: 'off' };
}
function requireThat(ok, label) {
  if (!ok) throw new Error(`Go SDK capture rejected: ${label}`);
}
export function validateCapture(value, intent) {
  const keys = ['method', 'scheme', 'path', 'rawQuery', 'query', 'headerNames', 'bodyPresent', 'contentLength', 'bodyBytes', 'userinfoPresent'];
  requireThat(value && JSON.stringify(Object.keys(value).sort()) === JSON.stringify(keys.sort()), 'capture fields');
  requireThat(value.method === intent.method && value.scheme === 'https' && value.path === intent.path, 'method/scheme/version/path');
  requireThat(value.userinfoPresent === false && typeof value.bodyPresent === 'boolean', 'userinfo/body');
  requireThat(Number.isSafeInteger(value.contentLength) && value.contentLength >= -1 &&
    Number.isSafeInteger(value.bodyBytes) && value.bodyBytes >= 0 &&
    (value.bodyPresent || value.bodyBytes === 0), 'body counts');
  requireThat(Array.isArray(value.headerNames) && value.headerNames.every(n => typeof n === 'string' && /^[A-Za-z0-9-]+$/.test(n)), 'header names');
  requireThat(JSON.stringify(value.headerNames) === JSON.stringify([...new Set(value.headerNames)].sort()), 'header ordering');
  requireThat(typeof value.rawQuery === 'string' && value.query && typeof value.query === 'object', 'query shape');
  const expected = Object.fromEntries(intent.query.map(([k, v]) => [k, [v]]));
  const canonical = object => JSON.stringify(Object.keys(object).sort().map(k => [k, object[k]]));
  requireThat(canonical(value.query) === canonical(expected), 'query values');
  const parsed = {};
  for (const [key, val] of new URLSearchParams(value.rawQuery)) (parsed[key] ??= []).push(val);
  requireThat(canonical(parsed) === canonical(expected), 'raw query values');
  return Object.fromEntries(keys.map(key => [key, value[key]]));
}
export function captureMode(args) {
  requireThat(args.length === 0 || (args.length === 1 && args[0] === '--get-object'), 'arguments');
  return args.length === 1;
}
export function runCapture({ runner = spawnSync, environment = process.env, read = readFileSync, getObject = false } = {}) {
  requireThat(typeof getObject === 'boolean', 'mode');
  const mod = read(`${fixture}go.mod`, 'utf8');
  const sums = read(`${fixture}go.sum`, 'utf8');
  const initial = {
    mainSha256: sha256(read(`${fixture}main.go`, 'utf8')),
    getObjectTestSha256: sha256(read(`${fixture}get_object_test.go`, 'utf8')),
    modSha256: sha256(mod), sumSha256: sha256(sums),
    wrapperSha256: sha256(read(fileURLToPath(import.meta.url), 'utf8')),
  };
  requireThat(!/\b(?:replace|exclude)\b/.test(mod) && mod.includes(`require ${sdk} v2.12.0`), 'module pin');
  const moduleSum = sums.split('\n').find(line => line.startsWith(`${sdk} v2.12.0 `))?.split(' ')[2];
  requireThat(/^h1:[A-Za-z0-9+/]+=*$/.test(moduleSum ?? ''), 'module sum');
  const snippet = extractRepresentativeReadGroup(read(resolve(root, sourcePath), 'utf8')).find(s => s.language === 'go');
  const contract = classifyRepresentativeRead(snippet);
  const indexText = read(resolve(root, 'new/sources/documentation-example-inventory.json'), 'utf8');
  let index;
  try { index = JSON.parse(indexText); }
  catch { throw new Error('Go SDK capture rejected: source index JSON'); }
  const matches = (Array.isArray(index.records) ? index.records : []).filter(record =>
    record.sourcePath === snippet.sourcePath && record.fileSha256 === snippet.fileSha256 &&
    record.bodySha256 === snippet.bodySha256 &&
    Object.keys(snippet.locators).every(key => record.locators?.[key] === snippet.locators[key]) &&
    Object.keys(record.locators ?? {}).length === Object.keys(snippet.locators).length);
  requireThat(matches.length === 1 && /^[a-f0-9]{64}$/.test(matches[0].id), 'unique source index binding');
  const options = { cwd: fixture, env: childEnvironment(environment), encoding: 'utf8', timeout: 120000, maxBuffer: 1024 * 1024 };
  function run(args, label) {
    const result = runner('go', args, options);
    requireThat(!result.error && result.status === 0 && !result.signal, label);
    return result.stdout;
  }
  run(['mod', 'verify'], 'offline module verification');
  let module, capture;
  try { module = JSON.parse(run(['list', '-mod=readonly', '-m', '-json', sdk], 'module selection')); }
  catch { throw new Error('Go SDK capture rejected: module metadata'); }
  requireThat(module.Path === sdk && module.Version === 'v2.12.0' && module.Sum === moduleSum && !module.Replace, 'selected module');
  let methodEvidence;
  try {
    if (getObject) {
      const output = run(['test', '-mod=readonly', '-count=1', '-run', '^TestConnectorGetObjectCapture$', '-v', '.'], 'offline method test');
      const lines = output.split(/\r?\n/).filter(line => line.startsWith('SDK_METHOD_CAPTURE '));
      requireThat(lines.length === 1 && /^--- PASS: TestConnectorGetObjectCapture \(.*\)$/m.test(output) && /^PASS$/m.test(output), 'method output');
      methodEvidence = JSON.parse(lines[0].slice('SDK_METHOD_CAPTURE '.length));
      const expectedKeys = ['capture', 'requestorInitCalls', 'constructorRequestorCalls', 'requestorSendCalls', 'decodedFixtureElements', 'decodedFixtureMatches', 'HTTPRequestsSent', 'mode'];
      requireThat(JSON.stringify(Object.keys(methodEvidence).sort()) === JSON.stringify(expectedKeys.sort()), 'method fields');
      requireThat(methodEvidence.requestorInitCalls === 1 && methodEvidence.constructorRequestorCalls === 0 &&
        methodEvidence.requestorSendCalls === 1 && methodEvidence.decodedFixtureElements === 1 &&
        methodEvidence.decodedFixtureMatches === true && methodEvidence.HTTPRequestsSent === 0 &&
        methodEvidence.mode === 'GetObject/in-memory-requestor', 'method evidence');
      capture = methodEvidence.capture;
    } else capture = JSON.parse(run(['run', '-mod=readonly', '.'], 'offline build'));
  }
  catch { throw new Error('Go SDK capture rejected: build or JSON output'); }
  for (const [name, key] of [['main.go', 'mainSha256'], ['get_object_test.go', 'getObjectTestSha256'], ['go.mod', 'modSha256'], ['go.sum', 'sumSha256']]) {
    requireThat(sha256(read(`${fixture}${name}`, 'utf8')) === initial[key], 'fixture changed during execution');
  }
  return {
    scope: getObject ? 'actual-sdk-method-with-in-memory-requestor' : 'actual-sdk-request-builder-only',
    ...(getObject ? { phase: 'actual-sdk-method-with-in-memory-requestor', methodEvidence: Object.fromEntries(Object.entries(methodEvidence).filter(([key]) => key !== 'capture')) } : {}),
    sdk: { module: sdk, version: module.Version, sum: moduleSum, moduleVerifyExit: 0 },
    source: { path: sourcePath, panelID: 'tabs-524-go', indexID: matches[0].id, sourceIndexSha256: sha256(indexText), fileSha256: snippet.fileSha256, bodySha256: snippet.bodySha256 },
    harness: initial,
    capture: validateCapture(capture, contract.canonicalDefaultIntent),
    limitations: getObject
      ? 'Authored input, actual SDK GetObject and builder, in-memory requestor double. HTTPRequestsSent=0 describes this no-transport code path, not OS packet monitoring. Authentication, TLS, transport, server acceptance, all response cases and unmodified source snippet execution are not proven. Static fixture decoding is not semantic live verification.'
      : 'Equivalent authored object/query input; not source snippet execution, Connector/GetObject, transport, authentication, TLS, server acceptance or response parity. Header names are builder-stage only.',
  };
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    console.log(JSON.stringify(runCapture({ getObject: captureMode(process.argv.slice(2)) }), null, 2));
  } catch {
    console.error('Go SDK request capture failed (offline verification, source binding, build or capture validation); no raw subprocess output emitted.');
    process.exitCode = 1;
  }
}
