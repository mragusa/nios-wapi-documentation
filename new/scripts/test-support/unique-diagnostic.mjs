import { randomUUID } from 'node:crypto';
import { writeFile } from 'node:fs/promises';

export async function writeUniqueDiagnostic(directory, prefix, bytes, makeId = randomUUID) {
  const id = makeId();
  for (const component of [prefix, id]) {
    if (typeof component !== 'string' || !/^[A-Za-z0-9_-]+$/.test(component)) {
      throw new TypeError('Invalid diagnostic path component');
    }
  }
  const outputURL = new URL(`${prefix}-${id}.json`, directory);
  await writeFile(outputURL, bytes, { flag: 'wx', mode: 0o600 });
  return outputURL;
}
