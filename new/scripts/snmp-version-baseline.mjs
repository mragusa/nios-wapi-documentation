import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const BASELINE_COMMIT = 'f56aa68e810cfc63ce512215acfba111c1b39e51';
// Historical verification only; production generation must not import this reader.
export function readSnmpVersionBaseline(...args) {
  if (args.length) throw new Error('SNMP version baseline accepts no arguments');
  const env = { PATH: '/usr/bin:/bin', GIT_OPTIONAL_LOCKS: '0', GIT_NO_LAZY_FETCH: '1' };
  for (const name of ['HOME', 'SystemRoot']) if (process.env[name]) env[name] = process.env[name];
  let bytes;
  try {
    bytes = execFileSync('git', ['--no-pager', '--no-lazy-fetch', 'show', `${BASELINE_COMMIT}:new/src/openapi.json`], {
      cwd: fileURLToPath(new URL('../../', import.meta.url)), env,
      timeout: 5000, maxBuffer: 16 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (error) {
    throw new Error(`Historical SNMP version baseline unavailable (${error.code || error.status || 'git-error'}); local sealed history is required`);
  }
  if (createHash('sha256').update(bytes).digest('hex') !== '6c29f44c5949248ca0d8ab1ebbf99e1bae0c23f7516fcc9e8ed0a1c394386663')
    throw new Error('Historical SNMP version baseline digest mismatch');
  return Buffer.from(bytes);
}
