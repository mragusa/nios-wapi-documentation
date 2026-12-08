import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readActiveEnumBaseline, BASELINE_COMMIT } from './active-enum-baseline.mjs';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

test('fixed local historical blobs are digest-bound and returned as independent bytes', () => {
  assert.equal(BASELINE_COMMIT, 'f788a1127daa889a62d9689e04d018a3c942d3c2');
  for (const [key, hash] of Object.entries({
    generator: '3dcfb61201c67c889edaa60151067c059f88dc6899fb9c3ea1ab909808d0d639',
    contract: 'cbc4aab7579480115a5d42dddea410d9e8043053651450c4d60816cfcc45f20a',
    auditCode: 'befd1714560e1b04afdde204e9710345f611c23110c02f627114ceb61d9ee45e',
  })) {
    const bytes = readActiveEnumBaseline(key);
    assert.ok(Buffer.isBuffer(bytes));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), hash);
    if (key === 'contract') assert.equal(bytes.length, 4346141);
    bytes[0] = 0;
    assert.notEqual(readActiveEnumBaseline(key)[0], 0);
  }
});
test('baseline reader rejects arbitrary keys and inherited keys', () => {
  for (const key of ['../src/openapi.json', 'toString', '', 'HEAD', undefined]) {
    assert.throws(() => readActiveEnumBaseline(key), /Unknown active enum baseline key/);
  }
});

function readerWithExec(execFileSync) {
  const source = readFileSync(new URL('./active-enum-baseline.mjs', import.meta.url), 'utf8')
    .replace(/^import .*;\n/gm, '').replaceAll('export ', '')
    .replaceAll('import.meta.url', JSON.stringify(new URL('./active-enum-baseline.mjs', import.meta.url).href));
  return vm.runInNewContext(`${source}\n;readActiveEnumBaseline`, {
    execFileSync, createHash, fileURLToPath, URL, Buffer,
    process: { env: { HOME: '/public-home', SECRET_TOKEN: 'must-not-propagate', GIT_DIR: '/wrong', PATH: '/untrusted' } },
  });
}
test('historical reader uses only fixed local Git arguments and sanitized bounded execution', () => {
  const read = readerWithExec((program, args, options) => {
    assert.equal(program, 'git');
    assert.equal(JSON.stringify(args), JSON.stringify(['--no-pager', '--no-lazy-fetch', 'show', `${BASELINE_COMMIT}:new/scripts/generate-openapi.mjs`]));
    assert.equal(options.timeout, 5000);
    assert.equal(options.maxBuffer, 16 * 1024 * 1024);
    assert.equal(options.shell, undefined);
    assert.equal(JSON.stringify(options.env), JSON.stringify({ PATH: '/usr/bin:/bin', GIT_OPTIONAL_LOCKS: '0', GIT_NO_LAZY_FETCH: '1', HOME: '/public-home' }));
    return readActiveEnumBaseline('generator');
  });
  assert.deepEqual(read('generator'), readActiveEnumBaseline('generator'));
});
test('missing history, timeout and digest mismatch fail without fallback or stderr disclosure', () => {
  for (const code of ['ENOENT', 'ETIMEDOUT', 128]) {
    let calls = 0;
    const read = readerWithExec(() => { calls++; throw Object.assign(new Error('sensitive raw git stderr'), { code }); });
    assert.throws(() => read('contract'), error => {
      assert.match(error.message, /Historical active enum baseline unavailable/);
      assert.doesNotMatch(error.message, /sensitive raw/);
      return true;
    });
    assert.equal(calls, 1);
  }
  assert.throws(() => readerWithExec(() => Buffer.from('changed bytes'))('generator'), /digest mismatch/);
});
