// Unit evidence only: all subprocesses are injected; no Go/cache prerequisite.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { childEnvironment, runCapture } from './go-sdk-request-capture.mjs';

// Runtime-generated noncredential unit data for exclusion/leakage checks only.
const excludedMarker = String(Symbol('excluded-fixture-marker'));
const module = 'github.com/infobloxopen/infoblox-go-client/v2';
const sum = readFileSync(new URL('./fixtures/go-sdk-request-capture/go.sum', import.meta.url), 'utf8').split('\n').find(l => l.startsWith(`${module} v2.12.0 `)).split(' ')[2];
const capture = () => ({
  method: 'GET', scheme: 'https', path: '/wapi/v2.13.7/record:a',
  rawQuery: '_max_results=25&_return_fields=ipv4addr%2Cname%2Cview',
  query: { _max_results: ['25'], _return_fields: ['ipv4addr,name,view'] },
  headerNames: ['Content-Type'], bodyPresent: true, contentLength: 0, bodyBytes: 0, userinfoPresent: false,
});
function execute({ change = () => {}, metadata = {}, failure, read, onRun = () => {} } = {}) {
  const value = capture(); change(value);
  const calls = [];
  const result = runCapture({
    environment: { PATH: '/bin', WAPI_PASSWORD: excludedMarker, HTTPS_PROXY: excludedMarker, GOFLAGS: excludedMarker },
    ...(read ? { read } : {}),
    runner(command, args, options) {
      calls.push({ command, args, options });
      onRun(args);
      if (failure) return failure;
      return { status: 0, stdout: args[0] === 'mod' ? 'all modules verified\n' : JSON.stringify(args[0] === 'list'
        ? { Path: module, Version: 'v2.12.0', Sum: sum, ...metadata } : value) };
    },
  });
  return { result, calls };
}
test('environment forwards only allowlist and fixes offline flags', () => {
  assert.deepEqual(childEnvironment({ PATH: '/bin', HOME: '/home', TMPDIR: '/temp', GOCACHE: '/cache', GOMODCACHE: '/mods', WAPI_HOST: excludedMarker, GOFLAGS: '-x', HTTP_PROXY: excludedMarker, GOPROXY: 'network' }),
    { PATH: '/bin', HOME: '/home', TMPDIR: '/temp', GOCACHE: '/cache', GOMODCACHE: '/mods', GOPROXY: 'off', GOSUMDB: 'off', GOTOOLCHAIN: 'local', GOWORK: 'off', GOENV: 'off' });
});
test('mock snapshot metadata and source binding, verify precedes readonly build', () => {
  const { result, calls } = execute();
  assert.equal(result.sdk.moduleVerifyExit, 0);
  assert.equal(result.sdk.sum, sum);
  assert.equal(result.source.panelID, 'tabs-524-go');
  assert.match(result.source.indexID, /^[a-f0-9]{64}$/);
  assert.match(result.source.sourceIndexSha256, /^[a-f0-9]{64}$/);
  assert.match(result.source.fileSha256, /^[a-f0-9]{64}$/);
  assert.match(result.harness.modSha256, /^[a-f0-9]{64}$/);
  assert.match(result.harness.sumSha256, /^[a-f0-9]{64}$/);
  assert.equal(result.capture.contentLength, 0);
  assert.equal(result.capture.bodyBytes, 0);
  assert.match(result.source.bodySha256, /^[a-f0-9]{64}$/);
  assert.match(result.harness.mainSha256, /^[a-f0-9]{64}$/);
  assert.deepEqual(calls.map(c => c.args), [['mod', 'verify'], ['list', '-mod=readonly', '-m', '-json', module], ['run', '-mod=readonly', '.']]);
  assert.ok(calls.every(c => c.command === 'go' && c.options.timeout === 120000 && c.options.maxBuffer === 1048576 && !('WAPI_PASSWORD' in c.options.env)));
});
for (const [name, change] of [
  ['extra query', v => { v.query.extra = ['1']; }],
  ['duplicate query', v => { v.query._max_results.push('25'); }],
  ['duplicate raw query', v => { v.rawQuery += '&_max_results=25'; }],
  ['field ordering', v => { v.query._return_fields = ['name,ipv4addr,view']; }],
  ['version path', v => { v.path = '/wapi/v2.12/record:a'; }],
  ['method', v => { v.method = 'POST'; }],
  ['scheme', v => { v.scheme = 'http'; }],
  ['userinfo', v => { v.userinfoPresent = true; }],
  ['header values', v => { v.headers = { Authorization: excludedMarker }; }],
  ['header injection', v => { v.headerNames = [`Authorization: ${excludedMarker}`]; }],
  ['body content leakage', v => { v.body = excludedMarker; }],
  ['body count type', v => { v.bodyBytes = excludedMarker; }],
  ['content length type', v => { v.contentLength = null; }],
  ['impossible absent body count', v => { v.bodyPresent = false; v.bodyBytes = 4; }],
]) test(`reject ${name}`, () => assert.throws(() => execute({ change })));
test('reject selected version and replacements', () => {
  assert.throws(() => execute({ metadata: { Version: 'v2.11.0' } }));
  assert.throws(() => execute({ metadata: { Replace: {} } }));
  assert.throws(() => execute({ metadata: { Sum: 'h1:wrong' } }));
});
test('reject exit and timeout without leaking subprocess output', () => {
  for (const failure of [{ status: 1, stderr: excludedMarker }, { status: null, error: new Error(excludedMarker) }]) {
    assert.throws(() => execute({ failure }), e => !e.message.includes(excludedMarker));
  }
});
test('reject bad JSON', () => {
  assert.throws(() => runCapture({ runner: () => ({ status: 0, stdout: excludedMarker }) }), /module metadata/);
});
test('reject module or source drift before execution', () => {
  for (const target of ['go.mod', 'record-a.md']) assert.throws(() => execute({
    read: (path, encoding) => String(path).endsWith(target) ? 'changed' : readFileSync(path, encoding),
  }));
});
test('missing or ambiguous inventory binding fails before Go', () => {
  for (const ambiguous of [false, true]) {
    let ran = false;
    assert.throws(() => execute({
      onRun: () => { ran = true; },
      read: (path, encoding) => {
        const text = readFileSync(path, encoding);
        if (!String(path).endsWith('documentation-example-inventory.json')) return text;
        const index = JSON.parse(text);
        index.records = ambiguous ? [...index.records, ...index.records] : [];
        return JSON.stringify(index);
      },
    }), /unique source index binding/);
    assert.equal(ran, false);
  }
});
test('reject fixture changes during execution', () => {
  for (const target of ['main.go', 'go.mod', 'go.sum']) {
    let ran = false;
    assert.throws(() => execute({
      onRun: () => { ran = true; },
      read: (path, encoding) => readFileSync(path, encoding) + (ran && String(path).endsWith(target) ? '\n' : ''),
    }), /fixture changed during execution/);
  }
});
