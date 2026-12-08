import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const BASELINE_COMMIT = 'ddec2fc463a2f6198557545922ffecf0b61767b0';
// Historical verification only; production generation must not import this reader.
export function readTopologyRuleBaseline(...args) {
  if (args.length) throw new Error('Topology rule baseline accepts no arguments');
  const env = { PATH: '/usr/bin:/bin', GIT_OPTIONAL_LOCKS: '0', GIT_NO_LAZY_FETCH: '1' };
  for (const name of ['HOME', 'SystemRoot']) if (process.env[name]) env[name] = process.env[name];
  let bytes;
  try {
    bytes = execFileSync('git', ['--no-pager', '--no-lazy-fetch', 'show', `${BASELINE_COMMIT}:new/src/openapi.json`], {
      cwd: fileURLToPath(new URL('../../', import.meta.url)), env,
      timeout: 5000, maxBuffer: 16 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (error) {
    throw new Error(`Historical topology rule baseline unavailable (${error.code || error.status || 'git-error'}); local sealed history is required`);
  }
  if (createHash('sha256').update(bytes).digest('hex') !== 'afb8a7b98a953a590dfa7036082433bfc4d9cee8c7f2b959d892f134d5af7565')
    throw new Error('Historical topology rule baseline digest mismatch');
  return Buffer.from(bytes);
}
