import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { BASELINE_COMMIT, readRirStatusBaseline } from './rir-status-baseline.mjs';

test('fixed historical RIR status contract is digest-bound independent Buffer bytes', () => {
  assert.equal(BASELINE_COMMIT, '5628a891e8f17ca50c7926bcfc0f39afb1cb73e4');
  const bytes = readRirStatusBaseline();
  assert.ok(Buffer.isBuffer(bytes));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), 'dc4f4229ac00fec534149abb8d602f7755cc2900cc55d4df243207e77da96a54');
  bytes[0] = 0;
  assert.notEqual(readRirStatusBaseline()[0], 0);
  for (const arg of ['HEAD', '../src/openapi.json', undefined, { revision: 'HEAD' }])
    assert.throws(() => readRirStatusBaseline(arg), /accepts no arguments/);
});
function readerWithExec(execFileSync) {
  const source = readFileSync(new URL('./rir-status-baseline.mjs', import.meta.url), 'utf8')
    .replace(/^import .*;\n/gm, '').replaceAll('export ', '')
    .replaceAll('import.meta.url', JSON.stringify(new URL('./rir-status-baseline.mjs', import.meta.url).href));
  return vm.runInNewContext(`${source}\n;readRirStatusBaseline`, {
    execFileSync, createHash, fileURLToPath, URL, Buffer,
    process: { env: { HOME: '/public-home', SECRET_TOKEN: 'private', GIT_DIR: '/wrong', PATH: '/untrusted' } },
  });
}
test('fixed local revision/path and isolated bounded Git execution', () => {
  let calls = 0;
  const read = readerWithExec((program, args, options) => {
    calls++;
    assert.equal(program, 'git');
    assert.deepEqual(Array.from(args), ['--no-pager', '--no-lazy-fetch', 'show', `${BASELINE_COMMIT}:new/src/openapi.json`]);
    assert.equal(options.cwd, fileURLToPath(new URL('../../', import.meta.url)));
    assert.equal(options.timeout, 5000);
    assert.equal(options.maxBuffer, 16 * 1024 * 1024);
    assert.equal(options.shell, undefined);
    assert.deepEqual(Array.from(options.stdio), ['ignore', 'pipe', 'pipe']);
    assert.deepEqual(JSON.parse(JSON.stringify(options.env)), { PATH: '/usr/bin:/bin', GIT_OPTIONAL_LOCKS: '0', GIT_NO_LAZY_FETCH: '1', HOME: '/public-home' });
    return readRirStatusBaseline();
  });
  assert.deepEqual(read(), readRirStatusBaseline());
  assert.equal(calls, 1);
});
test('absent history, timeout and wrong digest never fall back or leak stderr', () => {
  for (const code of ['ENOENT', 'ETIMEDOUT', 128]) {
    let calls = 0;
    const read = readerWithExec(() => { calls++; throw Object.assign(new Error('sensitive stderr'), { code }); });
    assert.throws(() => read(), error => {
      assert.match(error.message, /Historical RIR status baseline unavailable/);
      assert.doesNotMatch(error.message, /sensitive stderr/);
      return true;
    });
    assert.equal(calls, 1);
  }
  assert.throws(() => readerWithExec(() => Buffer.from('wrong revision bytes'))(), /digest mismatch/);
});
