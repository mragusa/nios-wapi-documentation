import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { BASELINE_COMMIT, readSnmpVersionBaseline } from './snmp-version-baseline.mjs';

test('fixed historical contract is digest-bound independent Buffer bytes', () => {
  assert.equal(BASELINE_COMMIT, 'f56aa68e810cfc63ce512215acfba111c1b39e51');
  const bytes = readSnmpVersionBaseline();
  assert.ok(Buffer.isBuffer(bytes));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), '6c29f44c5949248ca0d8ab1ebbf99e1bae0c23f7516fcc9e8ed0a1c394386663');
  bytes[0] = 0;
  assert.notEqual(readSnmpVersionBaseline()[0], 0);
  for (const arg of ['HEAD', '../src/openapi.json', undefined, { revision: 'HEAD' }])
    assert.throws(() => readSnmpVersionBaseline(arg), /accepts no arguments/);
});
function readerWithExec(execFileSync) {
  const source = readFileSync(new URL('./snmp-version-baseline.mjs', import.meta.url), 'utf8')
    .replace(/^import .*;\n/gm, '').replaceAll('export ', '')
    .replaceAll('import.meta.url', JSON.stringify(new URL('./snmp-version-baseline.mjs', import.meta.url).href));
  return vm.runInNewContext(`${source}\n;readSnmpVersionBaseline`, {
    execFileSync, createHash, fileURLToPath, URL, Buffer,
    process: { env: { HOME: '/public-home', SECRET_TOKEN: 'private', GIT_DIR: '/wrong', PATH: '/untrusted' } },
  });
}
test('only fixed local revision and isolated bounded Git execution', () => {
  const read = readerWithExec((program, args, options) => {
    assert.equal(program, 'git');
    assert.equal(JSON.stringify(args), JSON.stringify(['--no-pager', '--no-lazy-fetch', 'show', `${BASELINE_COMMIT}:new/src/openapi.json`]));
    assert.equal(options.timeout, 5000);
    assert.equal(options.maxBuffer, 16 * 1024 * 1024);
    assert.equal(options.shell, undefined);
    assert.equal(JSON.stringify(options.env), JSON.stringify({ PATH: '/usr/bin:/bin', GIT_OPTIONAL_LOCKS: '0', GIT_NO_LAZY_FETCH: '1', HOME: '/public-home' }));
    return readSnmpVersionBaseline();
  });
  assert.deepEqual(read(), readSnmpVersionBaseline());
});
test('missing history, timeout, and wrong bytes never fall back', () => {
  for (const code of ['ENOENT', 'ETIMEDOUT', 128]) {
    let calls = 0;
    const read = readerWithExec(() => { calls++; throw Object.assign(new Error('sensitive stderr'), { code }); });
    assert.throws(() => read(), error => {
      assert.match(error.message, /Historical SNMP version baseline unavailable/);
      assert.doesNotMatch(error.message, /sensitive stderr/);
      return true;
    });
    assert.equal(calls, 1);
  }
  assert.throws(() => readerWithExec(() => Buffer.from('wrong revision bytes'))(), /digest mismatch/);
});
