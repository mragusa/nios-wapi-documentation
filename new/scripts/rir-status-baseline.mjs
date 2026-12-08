import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const BASELINE_COMMIT = '5628a891e8f17ca50c7926bcfc0f39afb1cb73e4';
// Historical verification only; production generation must not import this reader.
export function readRirStatusBaseline(...args) {
  if (args.length) throw new Error('RIR status baseline accepts no arguments');
  const env = { PATH: '/usr/bin:/bin', GIT_OPTIONAL_LOCKS: '0', GIT_NO_LAZY_FETCH: '1' };
  for (const name of ['HOME', 'SystemRoot']) if (process.env[name]) env[name] = process.env[name];
  let bytes;
  try {
    bytes = execFileSync('git', ['--no-pager', '--no-lazy-fetch', 'show', `${BASELINE_COMMIT}:new/src/openapi.json`], {
      cwd: fileURLToPath(new URL('../../', import.meta.url)), env,
      timeout: 5000, maxBuffer: 16 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (error) {
    throw new Error(`Historical RIR status baseline unavailable (${error.code || error.status || 'git-error'}); local sealed history is required`);
  }
  if (createHash('sha256').update(bytes).digest('hex') !== 'dc4f4229ac00fec534149abb8d602f7755cc2900cc55d4df243207e77da96a54')
    throw new Error('Historical RIR status baseline digest mismatch');
  return Buffer.from(bytes);
}
