import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, writeFile, stat, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { writeUniqueDiagnostic } from './test-support/unique-diagnostic.mjs';

const temporaryRoot = path.join(tmpdir(), 'opencode');
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

test('unique diagnostics preserve historical files, payloads, permissions and collision failures', async () => {
  await mkdir(temporaryRoot, { recursive: true });
  const owned = await mkdtemp(path.join(temporaryRoot, 'unique-diagnostic-'));
  const directory = pathToFileURL(`${owned}/`);
  try {
    const historical = ['evidence.json', 'trickle-deadline.json'];
    const before = new Map();
    for (const name of historical) {
      const file = new URL(name, directory);
      await writeFile(file, `historical fixture: ${name}\n`);
      before.set(name, hash(await readFile(file)));
    }
    const payloads = ['{\n  "fixture": true\n}', '{"elapsedMs":1}\n'];
    const first = await writeUniqueDiagnostic(directory, 'evidence', payloads[0]);
    // Repeated calls from one producer must differ by ID, not just by prefix.
    const second = await writeUniqueDiagnostic(directory, 'evidence', payloads[1]);
    assert.notEqual(first.href, second.href);
    for (const [index, file] of [first, second].entries()) {
      assert.equal(await readFile(file, 'utf8'), payloads[index]);
      assert.equal((await stat(file)).mode & 0o777, 0o600);
      assert.match(file.pathname, /-[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}\.json$/);
    }
    let calls = 0;
    const sameId = () => { calls++; return 'fixed-id'; };
    const collision = await writeUniqueDiagnostic(directory, 'evidence', 'original', sameId);
    await assert.rejects(writeUniqueDiagnostic(directory, 'evidence', 'replacement', sameId), { code: 'EEXIST' });
    assert.equal(calls, 2);
    assert.equal(await readFile(collision, 'utf8'), 'original');
    for (const component of ['', '..', '../escape', 'a/b', 'a\\b']) {
      await assert.rejects(writeUniqueDiagnostic(directory, component, 'invalid'), TypeError);
      await assert.rejects(writeUniqueDiagnostic(directory, 'evidence', 'invalid', () => component), TypeError);
    }
    assert.equal((await readdir(directory)).length, 5);
    for (const name of historical) {
      assert.equal(hash(await readFile(new URL(name, directory))), before.get(name));
    }
  } finally {
    await rm(owned, { recursive: true, force: true });
  }
});
