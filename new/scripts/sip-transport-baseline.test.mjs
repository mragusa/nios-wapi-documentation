import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { BASELINE_COMMIT, readSipTransportBaseline } from './sip-transport-baseline.mjs';

test('fixed historical contract is digest-bound independent Buffer bytes', () => {
  assert.equal(BASELINE_COMMIT, '8eee24c473b0b145b855608cf8f4d34f99ea8464');
  const bytes = readSipTransportBaseline();
  assert.ok(Buffer.isBuffer(bytes));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), 'ecb55f1fb0b4421ef7276380b9a7f6ea687ed2d46861a712824dc9aab8bdde13');
  bytes[0] = 0;
  assert.notEqual(readSipTransportBaseline()[0], 0);
  for (const arg of ['HEAD', '../src/openapi.json', undefined, { revision: 'HEAD' }])
    assert.throws(() => readSipTransportBaseline(arg), /accepts no arguments/);
});
function readerWithExec(execFileSync) {
  const source = readFileSync(new URL('./sip-transport-baseline.mjs', import.meta.url), 'utf8')
    .replace(/^import .*;\n/gm, '').replaceAll('export ', '')
    .replaceAll('import.meta.url', JSON.stringify(new URL('./sip-transport-baseline.mjs', import.meta.url).href));
  return vm.runInNewContext(`${source}\n;readSipTransportBaseline`, {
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
    return readSipTransportBaseline();
  });
  assert.deepEqual(read(), readSipTransportBaseline());
});
test('missing history, timeout, and wrong bytes never fall back', () => {
  for (const code of ['ENOENT', 'ETIMEDOUT', 128]) {
    let calls = 0;
    const read = readerWithExec(() => { calls++; throw Object.assign(new Error('sensitive stderr'), { code }); });
    assert.throws(() => read(), error => {
      assert.match(error.message, /Historical SIP transport baseline unavailable/);
      assert.doesNotMatch(error.message, /sensitive stderr/);
      return true;
    });
    assert.equal(calls, 1);
  }
  assert.throws(() => readerWithExec(() => Buffer.from('wrong revision bytes'))(), /digest mismatch/);
});
