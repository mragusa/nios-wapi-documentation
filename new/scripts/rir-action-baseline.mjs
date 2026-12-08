import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const BASELINE_COMMIT = 'be8ca051702c5077ced24fa11e04332322890781';
// Historical verification only; production generation must not import this reader.
export function readRirActionBaseline(...args) {
  if (args.length) throw new Error('RIR action baseline accepts no arguments');
  const env = { PATH: '/usr/bin:/bin', GIT_OPTIONAL_LOCKS: '0', GIT_NO_LAZY_FETCH: '1' };
  for (const name of ['HOME', 'SystemRoot']) if (process.env[name]) env[name] = process.env[name];
  let bytes;
  try {
    bytes = execFileSync('git', ['--no-pager', '--no-lazy-fetch', 'show', `${BASELINE_COMMIT}:new/src/openapi.json`], {
      cwd: fileURLToPath(new URL('../../', import.meta.url)), env,
      timeout: 5000, maxBuffer: 16 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (error) {
    throw new Error(`Historical RIR action baseline unavailable (${error.code || error.status || 'git-error'}); local sealed history is required`);
  }
  if (createHash('sha256').update(bytes).digest('hex') !== 'aee88a7dbb908ee90ed449442a3da69c391adc10d03c322af8ff0233c9e1bdb8')
    throw new Error('Historical RIR action baseline digest mismatch');
  return Buffer.from(bytes);
}
