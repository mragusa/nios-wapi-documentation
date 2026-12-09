import test from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { runLiveRead, validateResult, validateFailure } from './live-go-sdk-read.mjs';
const sdk = 'github.com/infobloxopen/infoblox-go-client/v2';
const sum = 'h1:t45Mig7EI/+Syve3nv/cMQB+u6HWLOro0k+Lw7d+kLQ=';
test('dry default offline preflight with no credentials', () => {
  const calls = [];
  const runner = (cmd, args, opts) => {
    calls.push(args);
    assert.equal(cmd, 'go');
    assert.equal(opts.env.WAPI_PASSWORD, undefined);
    assert.equal(opts.env.HTTPS_PROXY, undefined);
    assert.equal(opts.env.GOPROXY, 'off');
    assert.equal(opts.env.GOTOOLCHAIN, 'local');
    return { status: 0, stdout: args[0] === 'list' ? JSON.stringify({ Path: sdk, Version: 'v2.12.0', Sum: sum }) : '' };
  };
  const report = runLiveRead({ runner, mkdir() {}, environment: { WAPI_PASSWORD: randomBytes(24).toString('hex'), HTTPS_PROXY: 'unused' } });
  assert.equal(report.mode, 'dry-run');
  assert.equal(report.applianceRequests, 0);
  assert.equal(report.offlineLoopbackTestsInvoked, true);
  assert.deepEqual(calls.map(a => a[0]), ['mod', 'list', 'test', 'build']);
});
test('explicit run and configuration gates', () => {
  for (const args of [['--other'], ['--run', '--run'], ['--run']]) {
    assert.throws(() => runLiveRead({ args, environment: {}, runner() { throw new Error('must not run'); } }), /bounded_sdk_read_rejected/);
  }
});
test('strict pins and timeout redact arbitrary child data', () => {
  assert.throws(() => runLiveRead({ read(path, encoding) { return path.endsWith('main.go') ? 'changed' : readFileSync(path, encoding); } }), /bounded_sdk_read_rejected/);
  assert.throws(() => runLiveRead({ runner() { return { status: null, error: new Error(randomBytes(24).toString('hex')), stdout: '' }; } }), /^Error: bounded_sdk_read_rejected$/);
});
test('strict output shape', () => {
  assert.throws(() => validateResult({ arbitrary: 'child data' }), /bounded_sdk_read_rejected/);
});
test('explicit run sanitizes runtime and accepts only exact summary', () => {
  const environment = { WAPI_USERNAME: randomBytes(24).toString('hex'), WAPI_PASSWORD: randomBytes(24).toString('hex'),
    HTTPS_PROXY: 'unused', WAPI_HOST: '10.113.21.86', NODE_OPTIONS: 'unused' };
  let runtimeCalls = 0;
  const runner = (cmd, args, opts) => {
    if (cmd === 'go') {
      assert.equal(opts.env.WAPI_USERNAME, undefined);
      return { status: 0, stdout: args[0] === 'list' ? JSON.stringify({ Path: sdk, Version: 'v2.12.0', Sum: sum }) : '' };
    }
    runtimeCalls++;
    assert.equal(opts.env.WAPI_PASSWORD, environment.WAPI_PASSWORD);
    for (const k of ['HTTPS_PROXY', 'NODE_OPTIONS']) assert.equal(opts.env[k], undefined);
    assert.equal(opts.env.WAPI_HOST, '10.113.21.86');
    assert.ok(opts.timeout <= 20000);
    return { status: 0, stdout: JSON.stringify({ count: 1, route: '/wapi/v2.14/view',
      query: { name: ['default'], _max_results: ['2'], _return_fields: ['name'] }, method: 'GET', httpStatus: 200,
      configuredVersion: '2.14', initCalls: 1, constructorCalls: 0, logicalAttempts: 1, networkRequests: 1,
      blockedAttempts: 0, stockRequestorExercised: false, cannedResponse: false, code: 'ok' }) };
  };
  const report = runLiveRead({ args: ['--run'], runner, environment, mkdir() {} });
  assert.equal(report.result.networkRequests, 1);
  assert.deepEqual(report.sdk, { module: sdk, version: 'v2.12.0', sum });
  assert.equal(report.tlsVerification, true);
  assert.equal(Object.keys(report.historicalFixtureSha256).length, 4);
  assert.equal(runtimeCalls, 1);
});
test('target binding, version, control characters and UTF8 view limit', () => {
  const good = { WAPI_HOST: '10.113.21.86', WAPI_USERNAME: randomBytes(24).toString('hex'), WAPI_PASSWORD: randomBytes(24).toString('hex') };
  for (const override of [{ WAPI_HOST: '' }, { WAPI_HOST: '127.0.0.1' }, { WAPI_VERSION: 'v2.14' },
    { WAPI_VERSION: '2.13' }, { WAPI_LAB_VIEW: 'é'.repeat(129) }, { WAPI_ALLOW_INSECURE_TLS: 'true' },
    ...['WAPI_USERNAME', 'WAPI_PASSWORD', 'WAPI_LAB_VIEW'].flatMap(k => ['\0', '\t', '\x7f'].map(c => ({ [k]: good.WAPI_PASSWORD + c })))]) {
    let calls = 0;
    assert.throws(() => runLiveRead({ args: ['--run'], environment: { ...good, ...override }, runner() { calls++; } }));
    assert.equal(calls, 0);
  }
});
test('private view redacted and failure counters retained without child data', () => {
  const view = randomBytes(24).toString('hex');
  const value = { count: 1, route: '/wapi/v2.14/view', query: { name: [view], _max_results: ['2'], _return_fields: ['name'] },
    method: 'GET', httpStatus: 200, configuredVersion: '2.14', initCalls: 1, constructorCalls: 0,
    logicalAttempts: 1, networkRequests: 1, blockedAttempts: 0, stockRequestorExercised: false, cannedResponse: false, code: 'ok' };
  assert.ok(!JSON.stringify(validateResult(value, view)).includes(view));
  for (const logicalAttempts of [2, 3]) {
    const failed = { ...value, count: 0, code: 'rejected', logicalAttempts, blockedAttempts: logicalAttempts - 1 };
    const output = validateFailure(failed, view);
    assert.equal(output.logicalAttempts, logicalAttempts);
    assert.equal(output.networkRequests, 1);
    assert.ok(!JSON.stringify(output).includes(view));
    assert.throws(() => validateFailure({ ...failed, errorBody: randomBytes(24).toString('hex') }, view));
  }
});
