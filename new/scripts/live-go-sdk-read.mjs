import { readFileSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { childEnvironment } from './go-sdk-request-capture.mjs';

const fixture = fileURLToPath(new URL('./fixtures/go-sdk-request-capture/', import.meta.url));
const output = fileURLToPath(new URL('../test-results/go-sdk-live-read/', import.meta.url));
const sdk = 'github.com/infobloxopen/infoblox-go-client/v2';
const sum = 'h1:t45Mig7EI/+Syve3nv/cMQB+u6HWLOro0k+Lw7d+kLQ=';
const pins = {
  'main.go': '1ab2d46a6790c171af0575b3375f131a6a03e6f92d7c42b18a3700abac967147',
  'get_object_test.go': '895b74036340cbfaaa8ecc54e4ecaa866323b7b01929cec8a268dcb75d52330f',
  'go.mod': '48933897d921c2f1be2e7cb3a4e740de17b6a6c6bb6eb75f1f27155fce761b11',
  'go.sum': '1c8ea6bc52bd8ac833e9a27f8f0f41cebaa95c4fb0e2ae2027925d64a096ae63',
};
function check(ok) { if (!ok) throw new Error('bounded_sdk_read_rejected'); }
export function validateResult(v, view = 'default') {
  const expected = { count: 1, route: '/wapi/v2.14/view', method: 'GET', httpStatus: 200, configuredVersion: '2.14',
    initCalls: 1, constructorCalls: 0, logicalAttempts: 1, networkRequests: 1, blockedAttempts: 0,
    stockRequestorExercised: false, cannedResponse: false, code: 'ok' };
  check(v && JSON.stringify(Object.keys(v).sort()) === JSON.stringify([...Object.keys(expected), 'query'].sort()));
  for (const [k, val] of Object.entries(expected)) check(v[k] === val);
  check(JSON.stringify(Object.keys(v.query).sort()) === JSON.stringify(['_max_results', '_return_fields', 'name']));
  for (const [k, val] of Object.entries({ name: view, _max_results: '2', _return_fields: 'name' })) {
    check(Array.isArray(v.query[k]) && v.query[k].length === 1 && v.query[k][0] === val);
  }
  return { ...expected, query: { name: ['<configured-view>'], _max_results: ['2'], _return_fields: ['name'] } };
}
export function validateFailure(v, view = 'default') {
  const fixed = { count: 0, route: '/wapi/v2.14/view', method: 'GET', configuredVersion: '2.14',
    stockRequestorExercised: false, cannedResponse: false, code: 'rejected' };
  const counters = { initCalls: 1, constructorCalls: 0, logicalAttempts: 3, networkRequests: 1, blockedAttempts: 2, httpStatus: 599 };
  check(v && JSON.stringify(Object.keys(v).sort()) === JSON.stringify([...Object.keys(fixed), ...Object.keys(counters), 'query'].sort()));
  for (const [key, value] of Object.entries(fixed)) check(v[key] === value);
  for (const [key, max] of Object.entries(counters)) check(Number.isSafeInteger(v[key]) && v[key] >= 0 && v[key] <= max);
  check(v.blockedAttempts === Math.max(0, v.logicalAttempts - 1));
  check(v.query && Object.keys(v.query).sort().join(',') === '_max_results,_return_fields,name');
  for (const [key, value] of Object.entries({ name: view, _max_results: '2', _return_fields: 'name' })) {
    check(Array.isArray(v.query[key]) && v.query[key].length === 1 && v.query[key][0] === value);
  }
  return { ...fixed, ...Object.fromEntries(Object.keys(counters).map(k => [k, v[k]])) };
}
export function runLiveRead({ args = [], runner = spawnSync, environment = process.env, read = readFileSync, mkdir = mkdirSync } = {}) {
  check(args.length === 0 || (args.length === 1 && args[0] === '--run'));
  const run = args.length === 1;
  const verify = () => {
    for (const [name, digest] of Object.entries(pins)) check(createHash('sha256').update(read(fixture + name)).digest('hex') === digest);
    const mod = read(fixture + 'go.mod', 'utf8'), sums = read(fixture + 'go.sum', 'utf8');
    check(!/\b(replace|exclude)\b/.test(mod) && mod.includes(`require ${sdk} v2.12.0`));
    check(sums.split('\n').includes(`${sdk} v2.12.0 ${sum}`));
  };
  verify();
  if (run) {
    check(environment.WAPI_HOST === '10.113.21.86' && ['', '2.14'].includes(environment.WAPI_VERSION ?? ''));
    check(environment.WAPI_USERNAME && environment.WAPI_PASSWORD);
    check(!/[:\x00-\x1f\x7f]/.test(environment.WAPI_USERNAME) && !/[\x00-\x1f\x7f]/.test(environment.WAPI_PASSWORD));
    check(!/[\x00-\x1f\x7f]/.test(environment.WAPI_LAB_VIEW ?? '') && Buffer.byteLength(environment.WAPI_LAB_VIEW || 'default') <= 256);
    check(['', '0', '1'].includes(environment.WAPI_ALLOW_INSECURE_TLS ?? ''));
  }
  const deadline = Date.now() + 180000;
  const call = (cmd, argv, env, runtime = false) => {
    check(Date.now() < deadline);
    const r = runner(cmd, argv, { cwd: fixture, env, encoding: 'utf8', timeout: Math.min(cmd === 'go' ? 60000 : 20000, deadline - Date.now()), maxBuffer: 65536 });
    check(!r.error && !r.signal && (r.status === 0 || (runtime && r.status === 1)) && typeof r.stdout === 'string' && Buffer.byteLength(r.stdout) <= 65536);
    return runtime ? r : r.stdout;
  };
  const safe = childEnvironment(environment);
  try {
    call('go', ['mod', 'verify'], safe);
    const module = JSON.parse(call('go', ['list', '-mod=readonly', '-m', '-json', sdk], safe));
    check(module.Path === sdk && module.Version === 'v2.12.0' && module.Sum === sum && !module.Replace);
    call('go', ['test', '-mod=readonly', '-count=1', './live-view'], safe);
    mkdir(output, { recursive: true });
    call('go', ['build', '-mod=readonly', '-o', output + 'live-view', './live-view'], safe);
    verify();
    if (!run) return { mode: 'dry-run', applianceRequests: 0, offlineLoopbackTestsInvoked: true,
      sdkVersion: 'v2.12.0', stockRequestorExercised: false, cannedResponse: false };
    const runtime = {};
    for (const key of ['PATH', 'HOME', 'TMPDIR', 'WAPI_USERNAME', 'WAPI_PASSWORD', 'WAPI_LAB_VIEW', 'WAPI_HOST', 'WAPI_VERSION', 'WAPI_ALLOW_INSECURE_TLS']) {
      if (typeof environment[key] === 'string') runtime[key] = environment[key];
    }
    const child = call(output + 'live-view', [], runtime, true);
    const parsed = JSON.parse(child.stdout);
    const result = child.status === 0 ? validateResult(parsed, environment.WAPI_LAB_VIEW || 'default') : validateFailure(parsed, environment.WAPI_LAB_VIEW || 'default');
    return { mode: 'live', target: '10.113.21.86',
      tlsVerification: environment.WAPI_ALLOW_INSECURE_TLS !== '1',
      tlsException: environment.WAPI_ALLOW_INSECURE_TLS === '1' ? 'fixed-target-user-approved' : 'not-used',
      sdk: { module: sdk, version: module.Version, sum: module.Sum },
      historicalFixtureSha256: { ...pins }, requestMetric: 'http.Client.Do-attempts-not-packet-capture', result,
      limitations: 'Custom bounded requestor; stock SDK HTTP requestor not exercised. SDK logical retries are blocked before a second client.Do. No SDK adoption or historical failure-cause conclusion.' };
  } finally { verify(); }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const report = runLiveRead({ args: process.argv.slice(2) });
    console.log(JSON.stringify(report));
    if (report.result?.code === 'rejected') process.exitCode = 1;
  }
  catch { console.error('bounded_sdk_read_rejected'); process.exitCode = 1; }
}
