import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, rm, readdir, chmod } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { homedir } from 'node:os';
import https from 'node:https';
import { spawn, execFileSync } from 'node:child_process';
import { runLab } from './live-validate-lab.mjs';
import { withLabWriterLock } from './lab-writer-lock.mjs';
import { writeUniqueDiagnostic } from './test-support/unique-diagnostic.mjs';

const root = new URL('../test-results/live-lab-rust/', import.meta.url);
const syntheticCredentialFixture = `noncredential-fixture-${process.pid}`;
const env = { PATH: process.env.PATH, WAPI_HOST: '10.113.21.86', WAPI_USERNAME: 'test',
  WAPI_PASSWORD: syntheticCredentialFixture, WAPI_LAB_MUTATION: '1' };
const context = { env, mode: 'run', runId: 'abcdefgh', view: 'default' };
const route = '/wapi/v2.14/?_schema=1&_schema_version=2';
const base = { protocol: 1, mode: 'run', runId: 'abcdefgh', view: 'default', route, method: 'GET' };
const zone = { fqdn: 'wapi-qa-abcdefgh.invalid', view: 'default', comment: 'wapi-lab-owner:abcdefgh', disable: true };
const caa = { name: 'owner-policy.wapi-qa-abcdefgh.invalid', view: 'default', comment: zone.comment,
  disable: true, ca_flag: 0, ca_tag: 'issue', ca_value: ';' };

function child(binary, input, overrides = {}) {
  return new Promise((resolve, reject) => {
    const encoded = typeof input === 'string' ? input : JSON.stringify(input);
    const proc = spawn(binary, [], { env: { ...env, ...overrides }, stdio: ['pipe', 'pipe', 'pipe'] });
    const out = [], err = [];
    let failure;
    const output = b => out.push(b), errorOutput = b => err.push(b);
    const spawnError = error => { failure ??= error; };
    const stdinError = () => {};
    proc.stdout.on('data', output);
    proc.stderr.on('data', errorOutput);
    proc.on('error', spawnError);
    proc.stdin.on('error', stdinError);
    const timer = setTimeout(() => {
      failure = new Error('TEST_CHILD_DEADLINE');
      proc.kill('SIGKILL');
    }, 19_000);
    proc.once('close', (code, signal) => {
      clearTimeout(timer);
      proc.stdout.off('data', output);
      proc.stderr.off('data', errorOutput);
      proc.off('error', spawnError);
      proc.stdin.off('error', stdinError);
      if (failure) reject(failure);
      else resolve({ code, signal, stdout: Buffer.concat(out).toString(), stderr: Buffer.concat(err).toString() });
    });
    proc.stdin.end(encoded);
  });
}
async function fixture(callback) {
  await mkdir(root, { recursive: true });
  const dir = await mkdtemp(new URL('suite-', root).pathname);
  let server;
  const sockets = new Set();
  try {
    execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', path.join(dir, 'key'),
      '-out', path.join(dir, 'cert'), '-days', '1', '-subj', '/CN=localhost'], { stdio: 'ignore' });
    const state = { behavior: 'ok', calls: [], rows: new Map(), lateLand: undefined };
    server = https.createServer({ key: await readFile(path.join(dir, 'key')), cert: await readFile(path.join(dir, 'cert')) }, (req, res) => {
      let body = '';
      req.on('data', b => body += b);
      req.on('end', () => {
        const url = new URL(req.url, 'https://localhost');
        const endpoint = url.pathname.slice('/wapi/v2.14/'.length), kind = endpoint.split('/')[0];
        state.calls.push({ method: req.method, endpoint, body });
        const send = (value, status = 200) => { res.writeHead(status); res.end(JSON.stringify(value)); };
        switch (state.behavior) {
          case 'error': res.writeHead(403); res.end('private-not-json'); return;
          case 'redirect': res.writeHead(302, { location: 'https://127.0.0.1/forbidden' }); res.end(); return;
          case 'oversize': res.end('x'.repeat(1048577)); return;
          case 'utf8': res.end(Buffer.from([0xe2, 0x82])); return;
          case 'invalid-utf8': res.end(Buffer.from([255])); return;
          case 'truncated': res.writeHead(200, { 'content-length': '100' }); res.end('short'); return;
          case 'trickle': {
            res.writeHead(200);
            const timer = setInterval(() => res.write(' '), 100);
            res.on('close', () => clearInterval(timer)); return;
          }
        }
        if (!endpoint) return send({ requested_version: '2.14', supported_objects: ['view', 'zone_auth', 'record:caa'] });
        if (endpoint === 'view') return send([{ name: 'default', _ref: 'view/default' }]);
        if (req.method === 'POST') {
          const data = JSON.parse(body), ref = kind + '/opaque:owned/default';
          const land = () => state.rows.set(ref, { ...data, _ref: ref });
          if (state.behavior === 'POST' && kind === 'record:caa') {
            state.behavior = 'ok'; state.lateLand = land; req.socket.destroy(); return;
          }
          land(); return send(ref);
        }
        if (req.method === 'DELETE') {
          if (state.behavior === 'DELETE' && kind === 'record:caa') {
            state.behavior = 'ok'; state.lateLand = () => state.rows.delete(endpoint); req.socket.destroy(); return;
          }
          state.rows.delete(endpoint); return send(endpoint);
        }
        if (endpoint.includes('/')) return state.rows.has(endpoint) ? send(state.rows.get(endpoint)) : send({}, 404);
        send([...state.rows.values()].filter(row => row._ref.startsWith(kind + '/') &&
          [...url.searchParams].every(([k, v]) => k.startsWith('_') || row[k] === v)));
      });
    });
    server.on('connection', socket => {
      sockets.add(socket);
      socket.once('close', () => sockets.delete(socket));
    });
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    });
    const crate = new URL('./live-lab-rust/', import.meta.url);
    await mkdir(path.join(dir, 'src'));
    const source = (await readFile(new URL('src/main.rs', crate), 'utf8'))
      .replaceAll('https://10.113.21.86', `https://127.0.0.1:${server.address().port}`);
    assert.notEqual(source, await readFile(new URL('src/main.rs', crate), 'utf8'));
    await writeFile(path.join(dir, 'src/main.rs'), source);
    for (const name of ['Cargo.toml', 'Cargo.lock'])
      await writeFile(path.join(dir, name), await readFile(new URL(name, crate)));
    const settings = await readFile(path.join(homedir(), '.rustup/settings.toml'), 'utf8');
    const toolchain = settings.match(/^default_toolchain\s*=\s*"([A-Za-z0-9][A-Za-z0-9._-]*)"\s*$/m)[1];
    const bin = path.join(homedir(), '.rustup/toolchains', toolchain, 'bin');
    const target = path.join(dir, 'target');
    const binary = path.join(target, 'debug/live-lab-rust');
    execFileSync(path.join(bin, 'cargo'), ['build', '--offline', '--locked', '--quiet',
      '--manifest-path', path.join(dir, 'Cargo.toml'), '--target-dir', target], {
      env: { PATH: `${bin}:/usr/bin:/bin`, HOME: homedir(), TMPDIR: dir,
        CARGO_HOME: path.join(homedir(), '.cargo'), CARGO_NET_OFFLINE: 'true', CARGO_TARGET_DIR: target,
        RUSTC: path.join(bin, 'rustc'), RUSTDOC: path.join(bin, 'rustdoc') },
      timeout: 120000, maxBuffer: 65536, stdio: 'pipe',
    });
    await callback({ binary, state, dir });
  } finally {
    if (server) await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('TEST_SERVER_CLOSE_DEADLINE')), 3000);
      server.close(error => {
        clearTimeout(timer);
        if (error && error.code !== 'ERR_SERVER_NOT_RUNNING') reject(error); else resolve();
      });
      for (const socket of sockets) socket.destroy();
      server.closeAllConnections();
    });
    await rm(dir, { recursive: true, force: true });
  }
}

test('actual Rust child strict protocol, TLS, private HTTP envelope, bounds, deadline, runner journal', async t => {
  await fixture(async ({ binary, state }) => {
    await t.test('strict rejection is silent and precedes connections', async () => {
      const post = { ...base, route: '/wapi/v2.14/record:caa?', method: 'POST', data: caa };
      const bad = [
        { ...base, protocol: true }, { ...base, protocol: 1.0, Protocol: 1 }, { ...base, extra: 1 },
        { ...base, 'protocol|mode': 1 }, { ...base, 'mode|runId': 1 }, { ...base, 'method|data': 1 },
        { ...base, data: null }, { ...post, mode: 'recover' },
        { ...base, method: 'PUT' }, { ...base, route: route + '&_schema=1' },
        { ...base, route: '/wapi/v2.14/zone_auth/a%2fb?', method: 'DELETE' },
        { ...base, route: '/wapi/v2.14/zone_auth/../x?', method: 'DELETE' },
        { ...post, data: { ...caa, ca_flag: false } }, { ...post, data: { ...caa, disable: 1 } },
        { ...post, data: { ...caa, ca_flag: 0.5 } }, { ...post, data: { ...caa, name: 'foreign.invalid' } },
        { ...post, data: zone }, { ...post, data: { ...caa, unknown: true } },
        JSON.stringify(base).replace('"protocol":1', '"protocol":1,"protocol":1'),
        JSON.stringify(base).replace('"method"', '"Method"'),
        JSON.stringify(base) + '{}',
        JSON.stringify(base).slice(0, -1),
        { ...base, data: { kind: 'zone_auth' } },
        JSON.stringify(post).replace('"disable":true', '"disable":true,"disable":true'),
        JSON.stringify(post).replace('"ca_flag":0', '"ca_flag":0.0'),
      ];
      for (const value of bad) assert.deepEqual(await child(binary, value), { code: 1, signal: null, stdout: '', stderr: '' });
      for (const override of [{ WAPI_USERNAME: 'bad:user' }, { WAPI_PASSWORD: '' },
        { WAPI_PASSWORD: 'bad\n' }, { WAPI_ALLOW_INSECURE_TLS: 'yes' }])
        assert.deepEqual(await child(binary, base, override), { code: 1, signal: null, stdout: '', stderr: '' });
      assert.equal(state.calls.length, 0);
    });
    const transport = async (r, method, data, mode = 'run') => {
      const result = await child(binary, { ...base, mode, route: r, method, ...(data === undefined ? {} : { data }) },
        { WAPI_ALLOW_INSECURE_TLS: '1', WAPI_PASSWORD: syntheticCredentialFixture + ':suffix',
          HTTPS_PROXY: 'http://127.0.0.1:1', HTTP_PROXY: 'http://127.0.0.1:1' });
      assert.equal(result.stderr, '');
      if (result.code !== 0) { assert.equal(result.stdout, ''); throw new Error('RUST_TRANSPORT_ERROR'); }
      return JSON.parse(result.stdout);
    };
    await t.test('TLS default fails; scoped exception, proxy isolation, status and bounds', async () => {
      assert.deepEqual(await child(binary, base), { code: 1, signal: null, stdout: '', stderr: '' });
      assert.equal(state.calls.length, 0);
      assert.equal((await transport(route, 'GET')).statusCode, 200);
      for (const [r, data] of [['zone_auth', zone], ['record:caa', caa]]) await transport('/wapi/v2.14/' + r + '?', 'POST', data);
      assert.deepEqual(state.calls.filter(c => c.method === 'POST').map(c => JSON.parse(c.body)), [zone, caa]);
      state.behavior = 'error';
      assert.deepEqual(await transport(route, 'GET'), { statusCode: 403, body: 'private-not-json' });
      state.behavior = 'redirect';
      assert.equal((await transport(route, 'GET')).statusCode, 302);
      assert.equal(state.calls.some(c => c.endpoint === 'forbidden'), false);
      for (const behavior of ['oversize', 'utf8', 'invalid-utf8', 'truncated']) {
        state.behavior = behavior; await assert.rejects(transport(route, 'GET'), /RUST_TRANSPORT_ERROR/);
      }
      state.behavior = 'trickle';
      const start = Date.now();
      const result = await child(binary, base, { WAPI_ALLOW_INSECURE_TLS: '1' });
      const elapsedMs = Date.now() - start;
      await writeUniqueDiagnostic(root, 'trickle-deadline', JSON.stringify({ elapsedMs, ...result }) + '\n');
      assert.deepEqual(result, { code: 1, signal: null, stdout: '', stderr: '' });
      assert.ok(elapsedMs >= 14000 && elapsedMs < 17500);
    });
    await t.test('healthy and lost mutation journal has no duplicate POST or PUT', async () => {
      for (const scenario of ['healthy', 'POST', 'DELETE']) {
        state.rows = new Map(); state.calls = []; state.behavior = scenario; state.lateLand = undefined;
        let manifest;
        const options = { env: { ...env, WAPI_ALLOW_INSECURE_TLS: '1' }, runId: 'abcdefgh',
          profile: 'canary', canaryCase: 'caa', persist: async m => { manifest = structuredClone(m); } };
        const result = await runLab({ ...options, mode: 'run', transport });
        assert.equal(state.calls.filter(c => c.method === 'POST').length, 2);
        for (const kind of ['zone_auth', 'record:caa'])
          assert.equal(state.calls.filter(c => c.method === 'POST' && c.endpoint === kind).length, 1);
        assert.equal(state.calls.filter(c => c.method === 'PUT').length, 0);
        assert.equal(state.calls.filter(c => c.method === 'DELETE').length,
          scenario === 'healthy' ? 2 : scenario === 'DELETE' ? 1 : 0);
        if (scenario === 'healthy') {
          assert.equal(result.status, 'passed');
          assert.deepEqual(state.calls.filter(c => c.method === 'DELETE').map(c => c.endpoint.split('/')[0]), ['record:caa', 'zone_auth']);
          assert.equal(state.rows.size, 0);
        } else {
          assert.notEqual(result.status, 'passed');
          assert.equal(manifest.entries.find(e => e.type === 'record:caa').unresolved, true);
          assert.equal(state.calls.some(c => c.method === 'DELETE' && c.endpoint.startsWith('zone_auth/')), false);
          assert.equal(typeof state.lateLand, 'function'); state.lateLand();
          const start = state.calls.length;
          const recover = async (r, method, data) => {
            assert.ok(!['POST', 'PUT'].includes(method));
            return transport(r, method, data, 'recover');
          };
          await runLab({ ...options, mode: 'recover', manifest, transport: recover });
          assert.equal(state.calls.slice(start).some(c => ['POST', 'PUT'].includes(c.method)), false);
          assert.equal(state.calls.slice(start).some(c => c.method === 'DELETE' && c.endpoint.startsWith('zone_auth/')), false);
          assert.equal(state.calls.filter(c => c.method === 'POST').length, 2);
          if (scenario === 'DELETE')
            assert.equal(state.calls.filter(c => c.method === 'DELETE' && c.endpoint.startsWith('record:caa/')).length, 1);
        }
        await writeFile(new URL(`wire-counts-${scenario}.json`, root), JSON.stringify({
          scenario, post: state.calls.filter(c => c.method === 'POST').length,
          put: state.calls.filter(c => c.method === 'PUT').length,
          delete: state.calls.filter(c => c.method === 'DELETE').map(c => c.endpoint.split('/')[0]),
        }) + '\n');
      }
    });
  });
});

test('factory rejects invalid context before build; missing compiler cleans owned directory', async () => {
  const { createRustTransport } = await import('./live-lab-rust-transport.mjs');
  await mkdir(root, { recursive: true });
  const before = (await readdir(root)).sort();
  await assert.rejects(createRustTransport({ ...context, mode: 'dry-run' }), /RUST_TRANSPORT_ERROR/);
  assert.deepEqual((await readdir(root)).sort(), before);
  const previous = process.env.PATH;
  try {
    const text = (await readFile(new URL('./live-lab-rust-transport.mjs', import.meta.url), 'utf8'))
      .replace("'./live-lab-native-transport.mjs'", JSON.stringify(new URL('./live-lab-native-transport.mjs', import.meta.url).href))
      .replace('const home = homedir();', "const home = '/nonexistent';")
      .replace("fileURLToPath(new URL('../test-results/live-lab-rust/', import.meta.url))", JSON.stringify(root.pathname));
    const moduleFile = new URL('missing-toolchain.mjs', root);
    await writeFile(moduleFile, text);
    try { await assert.rejects((await import(moduleFile.href)).createRustTransport(context), /RUST_TRANSPORT_ERROR/); }
    finally { await rm(moduleFile); }
  } finally { process.env.PATH = previous; }
  assert.deepEqual((await readdir(root)).sort(), before);
});

test('real offline factory build is ready once and disposed before writer unlock', async () => {
  const { createRustTransport } = await import('./live-lab-rust-transport.mjs');
  await mkdir(root, { recursive: true });
  const lockDirectory = await mkdtemp(new URL('lock-', root).pathname);
  try {
    const before = (await readdir(root)).sort();
    await withLabWriterLock(lockDirectory, async () => {
      const { transport, close } = await createRustTransport(context);
      assert.equal((await readdir(root)).filter(p => !before.includes(p)).length, 1);
      await close();
      await close();
      assert.deepEqual((await readdir(root)).sort(), before);
      await assert.rejects(transport(route, 'GET'), /RUST_TRANSPORT_ERROR/);
      await readFile(path.join(lockDirectory, '.writer.lock'));
    });
    await assert.rejects(readFile(path.join(lockDirectory, '.writer.lock')), { code: 'ENOENT' });
  } finally { await rm(lockDirectory, { recursive: true, force: true }); }
});

test('factory build once, private compiler environment, disposal and compile failure matrix', async () => {
  await mkdir(root, { recursive: true });
  const dir = await mkdtemp(new URL('lifecycle-', root).pathname);
  const originalPath = process.env.PATH;
  const poisonKeys = ['WAPI_USERNAME', 'WAPI_PASSWORD', 'HTTPS_PROXY', 'HTTP_PROXY', 'ALL_PROXY',
    'RUSTFLAGS', 'CARGO_ENCODED_RUSTFLAGS', 'RUSTC_WRAPPER', 'RUSTC_WORKSPACE_WRAPPER',
    'RUSTUP_TOOLCHAIN', 'CARGO_HOME', 'CARGO_TARGET_DIR', 'RUSTC', 'RUSTDOC'];
  const saved = Object.fromEntries(poisonKeys.map(key => [key, process.env[key]]));
  try {
    for (const key of poisonKeys) process.env[key] = syntheticCredentialFixture;
    const original = await readFile(new URL('./live-lab-rust-transport.mjs', import.meta.url), 'utf8');
    const shared = new URL('./live-lab-native-transport.mjs', import.meta.url).href;
    const buildRoot = path.join(dir, 'builds');
    const marker = path.join(dir, 'compile-count');
    const pidMarker = path.join(dir, 'compiler-pid');
    const compiler = path.join(dir, 'cargo');
    const moduleText = original
      .replace("'./live-lab-native-transport.mjs'", JSON.stringify(shared))
      .replace("fileURLToPath(new URL('../test-results/live-lab-rust/', import.meta.url))", JSON.stringify(buildRoot))
      .replace("fileURLToPath(new URL('./live-lab-rust/Cargo.toml', import.meta.url))",
        JSON.stringify(new URL('./live-lab-rust/Cargo.toml', import.meta.url).pathname))
      .replace('const { home, bin } = await installedToolchain();', `const home = ${JSON.stringify(dir)}, bin = ${JSON.stringify(dir)};`)
      .replace('120_000', '2000');
    const helper = `#!${process.execPath}\nprocess.stdin.resume();process.stdin.on('end',()=>process.stdout.write(JSON.stringify({statusCode:200,body:'[]'})));\n`;
    process.env.PATH = dir;
    for (const scenario of ['success', 'active-close', 'disposal-failure', 'initialization-failure', 'failure', 'timeout', 'overflow']) {
      await writeFile(compiler, `#!${process.execPath}
import fs from 'node:fs';
fs.appendFileSync(${JSON.stringify(marker)},'1');
fs.writeFileSync(${JSON.stringify(pidMarker)},String(process.pid));
if (Object.keys(process.env).some(k=>/^(WAPI_|RUSTFLAGS|CARGO_ENCODED_RUSTFLAGS|RUSTC_.*WRAPPER|RUSTUP_TOOLCHAIN|HTTPS?_PROXY|ALL_PROXY)/.test(k))) process.exit(3);
if(process.env.CARGO_NET_OFFLINE!=='true'||process.env.CARGO_TARGET_DIR!==process.argv[9]||
process.env.CARGO_HOME!==${JSON.stringify(path.join(dir, '.cargo'))}||
process.env.RUSTC!==${JSON.stringify(path.join(dir, 'rustc'))}||
process.env.RUSTDOC!==${JSON.stringify(path.join(dir, 'rustdoc'))})process.exit(4);
${['success', 'active-close', 'disposal-failure', 'initialization-failure'].includes(scenario) ? `fs.mkdirSync(process.argv[9]+'/debug',{recursive:true});fs.writeFileSync(process.argv[9]+'/debug/live-lab-rust',${JSON.stringify(scenario === 'active-close' ? `#!${process.execPath}\nprocess.stdin.resume();setInterval(()=>{},1000);\n` : helper)},{mode:0o700});` :
    scenario === 'failure' ? 'process.stderr.write("private compiler detail");process.exit(1);' :
      scenario === 'timeout' ? 'setInterval(()=>{},1000);' : 'process.stdout.write("x".repeat(100000));setInterval(()=>{},1000);'}
`);
      await chmod(compiler, 0o700);
      const moduleFile = path.join(dir, scenario + '.mjs');
      await writeFile(moduleFile, scenario === 'initialization-failure' ? moduleText.replace(
        'const native = createNativeTransport({', 'throw new Error("test-initialization-failure"); const native = createNativeTransport({')
        : scenario === 'disposal-failure' ? moduleText.replace(
        'await rm(directory, { recursive: true, force: true });', 'throw new Error("test-disposal-failure");') : moduleText);
      const { createRustTransport } = await import(pathToFileURL(moduleFile));
      const previous = (await readFile(marker, 'utf8').catch(() => '')).length;
      if (['success', 'active-close', 'disposal-failure'].includes(scenario)) {
        const { transport, close } = await createRustTransport(context);
        if (scenario === 'active-close') {
          const pending = assert.rejects(transport(route, 'GET'), /RUST_TRANSPORT_ERROR/);
          await close();
          await pending;
        } else if (scenario === 'disposal-failure') {
          await assert.rejects(close(), /RUST_TRANSPORT_ERROR/);
          await assert.rejects(close(), /RUST_TRANSPORT_ERROR/);
          await assert.rejects(transport(route, 'GET'), /RUST_TRANSPORT_ERROR/);
          const owned = await readdir(buildRoot);
          assert.equal(owned.length, 1);
          assert.ok(owned[0].startsWith('build-'));
          await rm(path.join(buildRoot, owned[0]), { recursive: true, force: true });
        } else try {
          assert.deepEqual(await transport(route, 'GET'), { statusCode: 200, body: '[]' });
          assert.deepEqual(await transport(route, 'GET'), { statusCode: 200, body: '[]' });
          assert.equal((await readFile(marker, 'utf8')).length, previous + 1);
        } finally { await close(); }
        if (scenario !== 'disposal-failure') await close();
        await assert.rejects(transport(route, 'GET'), /RUST_TRANSPORT_ERROR/);
      } else await assert.rejects(createRustTransport(context), error => {
        assert.equal(error.message, 'RUST_TRANSPORT_ERROR');
        assert.equal(error.code, 'RUST_TRANSPORT_ERROR');
        return true;
      });
      assert.equal((await readFile(marker, 'utf8')).length, previous + 1);
      const compilerPid = Number(await readFile(pidMarker, 'utf8'));
      assert.throws(() => process.kill(compilerPid, 0), { code: 'ESRCH' });
      assert.deepEqual(await readdir(buildRoot), []);
    }
  } finally {
    process.env.PATH = originalPath;
    for (const key of poisonKeys) {
      if (saved[key] === undefined) delete process.env[key]; else process.env[key] = saved[key];
    }
    await rm(dir, { recursive: true, force: true });
  }
});

test('compiler process group dies before owned cleanup and writer unlock', async () => {
  await mkdir(root, { recursive: true });
  const dir = await mkdtemp(new URL('descendants-', root).pathname);
  const previousPath = process.env.PATH;
  try {
    const buildRoot = path.join(dir, 'builds');
    const compilerPid = path.join(dir, 'compiler.pid');
    const descendantPid = path.join(dir, 'descendant.pid');
    const compiler = path.join(dir, 'cargo');
    const original = (await readFile(new URL('./live-lab-rust-transport.mjs', import.meta.url), 'utf8'))
      .replace("'./live-lab-native-transport.mjs'", JSON.stringify(new URL('./live-lab-native-transport.mjs', import.meta.url).href))
      .replace("fileURLToPath(new URL('../test-results/live-lab-rust/', import.meta.url))", JSON.stringify(buildRoot))
      .replace("fileURLToPath(new URL('./live-lab-rust/Cargo.toml', import.meta.url))",
        JSON.stringify(new URL('./live-lab-rust/Cargo.toml', import.meta.url).pathname))
      .replace('const { home, bin } = await installedToolchain();', `const home = ${JSON.stringify(dir)}, bin = ${JSON.stringify(dir)};`)
      .replace('120_000', '1500');
    process.env.PATH = dir;
    for (const streams of ['inherit', 'ignore']) {
      for (const scenario of ['timeout', 'overflow', 'nonzero', 'success']) {
        const descendant = `
const fs=require('node:fs'),path=require('node:path');
const owned=process.argv[1];
fs.writeFileSync(${JSON.stringify(descendantPid)},String(process.pid));
const beat=()=>{fs.mkdirSync(owned,{recursive:true});fs.appendFileSync(path.join(owned,'heartbeat'),'1');};
beat();setInterval(beat,10);process.send('ready');
`;
        await writeFile(compiler, `#!${process.execPath}
import fs from 'node:fs';
import path from 'node:path';
import { homedir } from 'node:os';
import {spawn} from 'node:child_process';
fs.writeFileSync(${JSON.stringify(compilerPid)},String(process.pid));
const owned=process.argv[9];
const descendant=spawn(process.execPath,['-e',${JSON.stringify(descendant)},owned],
  {stdio:['ignore',${JSON.stringify(streams)},${JSON.stringify(streams)},'ipc']});
descendant.on('message',()=>{
${scenario === 'overflow' ? 'process.stdout.write("x".repeat(100000));setInterval(()=>{},1000);' :
    scenario === 'nonzero' ? 'process.exit(1);' :
      scenario === 'success' ? 'fs.mkdirSync(process.argv[9]+"/debug",{recursive:true});fs.writeFileSync(process.argv[9]+"/debug/live-lab-rust","unused");process.exit(0);' : 'setInterval(()=>{},1000);'}
});

`);
        await chmod(compiler, 0o700);
        const modulePath = path.join(dir, `${streams}-${scenario}.mjs`);
        await writeFile(modulePath, original);
        const { createRustTransport } = await import(pathToFileURL(modulePath));
        await withLabWriterLock(dir, async () => {
          if (scenario === 'success') {
            const { close } = await createRustTransport(context);
            await close();
          } else await assert.rejects(createRustTransport(context), error => {
            assert.equal(error.message, 'RUST_TRANSPORT_ERROR');
            assert.equal(error.code, 'RUST_TRANSPORT_ERROR');
            return true;
          });
          for (const marker of [compilerPid, descendantPid]) {
            const pid = Number(await readFile(marker, 'utf8'));
            try {
              process.kill(pid, 0);
              // An orphan can remain as a dead zombie until the OS reaps it.
              const status = execFileSync('/bin/ps', ['-o', 'stat=', '-p', String(pid)], { encoding: 'utf8' }).trim();
              assert.match(status, /^Z/, `${streams}/${scenario}: descendant must not be alive`);
            } catch (error) {
              if (error.code === 'ESRCH') continue;
              if (error.status === 1 && error.stdout === '') {
                assert.throws(() => process.kill(pid, 0), { code: 'ESRCH' });
              } else throw error;
            }
          }
          assert.deepEqual(await readdir(buildRoot), [], `${streams}/${scenario}: cleanup`);
          await readFile(path.join(dir, '.writer.lock'));
          await new Promise(resolve => setTimeout(resolve, 100));
          assert.deepEqual(await readdir(buildRoot), []);
        });
        await assert.rejects(readFile(path.join(dir, '.writer.lock')), { code: 'ENOENT' });
        await new Promise(resolve => setTimeout(resolve, 100));
        assert.deepEqual(await readdir(buildRoot), []);
      }
    }
  } finally {
    process.env.PATH = previousPath;
    await rm(dir, { recursive: true, force: true });
  }
});

test('compiler group signaling failure is fixed-error and preserves owned directory', async () => {
  await mkdir(root, { recursive: true });
  const dir = await mkdtemp(new URL('signal-failure-', root).pathname);
  try {
    const buildRoot = path.join(dir, 'builds');
    const compiler = path.join(dir, 'cargo');
    await writeFile(compiler, `#!${process.execPath}\nprocess.exit(1);\n`, { mode: 0o700 });
    const text = (await readFile(new URL('./live-lab-rust-transport.mjs', import.meta.url), 'utf8'))
      .replace("'./live-lab-native-transport.mjs'", JSON.stringify(new URL('./live-lab-native-transport.mjs', import.meta.url).href))
      .replace("fileURLToPath(new URL('../test-results/live-lab-rust/', import.meta.url))", JSON.stringify(buildRoot))
      .replace("fileURLToPath(new URL('./live-lab-rust/Cargo.toml', import.meta.url))",
        JSON.stringify(new URL('./live-lab-rust/Cargo.toml', import.meta.url).pathname))
      .replace('const { home, bin } = await installedToolchain();', `const home = ${JSON.stringify(dir)}, bin = ${JSON.stringify(dir)};`)
      .replace("process.kill(-child.pid, 'SIGKILL');", 'throw Object.assign(new Error("private signaling detail"), { code: "EPERM" });');
    const moduleFile = path.join(dir, 'factory.mjs');
    await writeFile(moduleFile, text);
    await assert.rejects((await import(pathToFileURL(moduleFile))).createRustTransport(context), error => {
      assert.equal(error.message, 'RUST_TRANSPORT_ERROR');
      assert.equal(error.code, 'RUST_TRANSPORT_ERROR');
      return true;
    });
    const owned = await readdir(buildRoot);
    assert.equal(owned.length, 1);
    assert.match(owned[0], /^build-/);
  } finally { await rm(dir, { recursive: true, force: true }); }
});
