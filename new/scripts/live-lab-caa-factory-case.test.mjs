import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const syntheticCredentialFixture = `noncredential-fixture-${process.pid}`;

// Exercise the exported factories without compiling helpers or launching clients.
// Tripwires replace only filesystem/process boundaries; validation stays real.
async function loadFactory(file) {
  const url = new URL(file, import.meta.url);
  let source = await readFile(url, 'utf8');
  source = source.replace(/import \{[^}]+\} from ['"]node:fs\/promises['"];/,
    'const mkdtemp = tripwire, mkdir = tripwire, rm = tripwire, readFile = tripwire, stat = tripwire;');
  source = source.replace(/import \{ spawn \} from ['"]node:child_process['"];/,
    'const spawn = tripwire;');
  source = source.replaceAll('import.meta.url', JSON.stringify(url.href));
  source = source.replaceAll("'./live-lab-native-transport.mjs'",
    JSON.stringify(new URL('./live-lab-native-transport.mjs', import.meta.url).href));
  source = source.replaceAll('"./live-lab-native-transport.mjs"',
    JSON.stringify(new URL('./live-lab-native-transport.mjs', import.meta.url).href));
  source = source.replace('validateNativeContext }', 'validateNativeContext as realValidateNativeContext }');
  source = source.replace('validateNativeContext,', 'validateNativeContext as realValidateNativeContext,');
  source += `
export const probes = { boundaries: 0, contexts: [] };
function tripwire() { probes.boundaries++; throw new Error('UNEXPECTED_BUILD_OR_READINESS'); }
function validateNativeContext(...args) {
  const context = realValidateNativeContext(...args);
  probes.contexts.push(context);
  return context;
}
`;
  return import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
}

const options = () => ({
  env: {
    WAPI_HOST: '10.113.21.86', WAPI_LAB_MUTATION: '1',
    WAPI_USERNAME: 'offline-test', WAPI_PASSWORD: syntheticCredentialFixture,
  },
  mode: 'run', runId: 'abcdefgh', view: 'default',
});

for (const [name, file, factoryName, code] of [
  ['go', './live-lab-go-transport.mjs', 'createGoTransport', 'GO_TRANSPORT_ERROR'],
  ['rust', './live-lab-rust-transport.mjs', 'createRustTransport', 'RUST_TRANSPORT_ERROR'],
  ['curl', './live-lab-curl-transport.mjs', 'createCurlTransport', 'CURL_TRANSPORT_ERROR'],
  ['bash', './live-lab-curl-transport.mjs', 'createCurlTransport', 'CURL_TRANSPORT_ERROR'],
]) {
  test(`${name} factory rejects unsupported cases before validation/build/readiness`, async () => {
    const module = await loadFactory(file);
    const before = module.probes.boundaries;
    const contextsBefore = module.probes.contexts.length;
    for (const canaryCase of [...(['go', 'rust'].includes(name) ? [] : ['srv']), null, 'unknown', '', false, 0, {}]) {
      await assert.rejects(module[factoryName]({...options(), language: name, canaryCase}), {code});
    }
    assert.equal(module.probes.boundaries, before);
    assert.equal(module.probes.contexts.length, contextsBefore);
  });

  test(`${name} default and explicit CAA retain the same legacy context`, async () => {
    const module = await loadFactory(file);
    const before = module.probes.boundaries;
    const contextsBefore = module.probes.contexts.length;
    for (const extra of [{}, {canaryCase: 'caa'}]) {
      await assert.rejects(module[factoryName]({...options(), language: name, ...extra}), {code});
    }
    assert.equal(module.probes.boundaries, before + 2);
    const contexts = module.probes.contexts.slice(contextsBefore);
    assert.equal(contexts.length, 2);
    assert.equal(JSON.stringify(contexts[0]), JSON.stringify(contexts[1]));
    assert.deepEqual(contexts[0], {protocol: 1, mode: 'run', runId: 'abcdefgh', view: 'default'});
  });
}
