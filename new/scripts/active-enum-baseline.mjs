import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const BASELINE_COMMIT = 'f788a1127daa889a62d9689e04d018a3c942d3c2';
const bindings = Object.freeze({
  generator: ['new/scripts/generate-openapi.mjs', '3dcfb61201c67c889edaa60151067c059f88dc6899fb9c3ea1ab909808d0d639'],
  contract: ['new/src/openapi.json', 'cbc4aab7579480115a5d42dddea410d9e8043053651450c4d60816cfcc45f20a'],
  auditCode: ['new/scripts/audit-active-enum-impact.mjs', 'befd1714560e1b04afdde204e9710345f611c23110c02f627114ceb61d9ee45e'],
});

// Historical evidence only. Production generation never imports this reader.
export function readActiveEnumBaseline(key) {
  if (!Object.hasOwn(bindings, key)) throw new Error('Unknown active enum baseline key');
  const [path, digest] = bindings[key];
  const env = { PATH: '/usr/bin:/bin', GIT_OPTIONAL_LOCKS: '0', GIT_NO_LAZY_FETCH: '1' };
  for (const name of ['HOME', 'SystemRoot']) if (process.env[name]) env[name] = process.env[name];
  let bytes;
  try {
    bytes = execFileSync('git', ['--no-pager', '--no-lazy-fetch', 'show', `${BASELINE_COMMIT}:${path}`], {
      cwd: fileURLToPath(new URL('../../', import.meta.url)), env,
      timeout: 5000, maxBuffer: 16 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (error) {
    throw new Error(`Historical active enum baseline unavailable (${error.code || error.status || 'git-error'}); local sealed history is required`);
  }
  if (createHash('sha256').update(bytes).digest('hex') !== digest) throw new Error('Historical active enum baseline digest mismatch');
  return Buffer.from(bytes);
}
