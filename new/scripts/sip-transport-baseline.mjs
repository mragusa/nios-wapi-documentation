import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const BASELINE_COMMIT = '8eee24c473b0b145b855608cf8f4d34f99ea8464';
// Historical verification only; production generation must not import this reader.
export function readSipTransportBaseline(...args) {
  if (args.length) throw new Error('SIP transport baseline accepts no arguments');
  const env = { PATH: '/usr/bin:/bin', GIT_OPTIONAL_LOCKS: '0', GIT_NO_LAZY_FETCH: '1' };
  for (const name of ['HOME', 'SystemRoot']) if (process.env[name]) env[name] = process.env[name];
  let bytes;
  try {
    bytes = execFileSync('git', ['--no-pager', '--no-lazy-fetch', 'show', `${BASELINE_COMMIT}:new/src/openapi.json`], {
      cwd: fileURLToPath(new URL('../../', import.meta.url)), env,
      timeout: 5000, maxBuffer: 16 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (error) {
    throw new Error(`Historical SIP transport baseline unavailable (${error.code || error.status || 'git-error'}); local sealed history is required`);
  }
  if (createHash('sha256').update(bytes).digest('hex') !== 'ecb55f1fb0b4421ef7276380b9a7f6ea687ed2d46861a712824dc9aab8bdde13')
    throw new Error('Historical SIP transport baseline digest mismatch');
  return Buffer.from(bytes);
}
