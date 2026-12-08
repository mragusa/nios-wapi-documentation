import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { BASELINE_COMMIT, readTopologyRuleBaseline } from './topology-rule-baseline.mjs';

test('fixed historical topology contract is digest-bound independent Buffer bytes', () => {
  assert.equal(BASELINE_COMMIT, 'ddec2fc463a2f6198557545922ffecf0b61767b0');
  const bytes = readTopologyRuleBaseline();
  assert.ok(Buffer.isBuffer(bytes));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), 'afb8a7b98a953a590dfa7036082433bfc4d9cee8c7f2b959d892f134d5af7565');
  bytes[0] = 0;
  assert.notEqual(readTopologyRuleBaseline()[0], 0);
  for (const arg of ['HEAD', '../src/openapi.json', undefined, { revision: 'HEAD' }])
    assert.throws(() => readTopologyRuleBaseline(arg), /accepts no arguments/);
});
function readerWithExec(execFileSync) {
  const source = readFileSync(new URL('./topology-rule-baseline.mjs', import.meta.url), 'utf8')
    .replace(/^import .*;\n/gm, '').replaceAll('export ', '')
    .replaceAll('import.meta.url', JSON.stringify(new URL('./topology-rule-baseline.mjs', import.meta.url).href));
  return vm.runInNewContext(`${source}\n;readTopologyRuleBaseline`, {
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
    return readTopologyRuleBaseline();
  });
  assert.deepEqual(read(), readTopologyRuleBaseline());
  assert.equal(calls, 1);
});
test('absent history, timeout and wrong digest never fall back or leak stderr', () => {
  for (const code of ['ENOENT', 'ETIMEDOUT', 128]) {
    let calls = 0;
    const read = readerWithExec(() => { calls++; throw Object.assign(new Error('sensitive stderr'), { code }); });
    assert.throws(() => read(), error => {
      assert.match(error.message, /Historical topology rule baseline unavailable/);
      assert.doesNotMatch(error.message, /sensitive stderr/);
      return true;
    });
    assert.equal(calls, 1);
  }
  assert.throws(() => readerWithExec(() => Buffer.from('wrong revision bytes'))(), /digest mismatch/);
});
