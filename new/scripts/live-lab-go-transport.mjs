import { spawn } from 'node:child_process';
import { mkdtemp, mkdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createNativeTransport, validateNativeContext } from './live-lab-native-transport.mjs';

const root = fileURLToPath(new URL('../test-results/live-lab-go/', import.meta.url));
const source = fileURLToPath(new URL('./live-lab-go/main.go', import.meta.url));
const failure = () => Object.assign(new Error('GO_TRANSPORT_ERROR'), { code: 'GO_TRANSPORT_ERROR' });

async function compile(directory, binary) {
  await mkdir(join(directory, 'cache'));
  await mkdir(join(directory, 'path'));
  const env = {
    PATH: process.env.PATH || '/usr/bin:/bin', HOME: directory,
    TMPDIR: directory, GO111MODULE: 'off', GOPROXY: 'off', GOSUMDB: 'off',
    GOTOOLCHAIN: 'local', GOENV: 'off', GOWORK: 'off', CGO_ENABLED: '0',
    GOCACHE: join(directory, 'cache'), GOPATH: join(directory, 'path'),
  };
  await new Promise((resolve, reject) => {
    let child;
    // Unix process group contains the compiler and its tool subprocesses.
    try { child = spawn('go', ['build', '-o', binary, source], { env, detached: true, shell: false, stdio: ['ignore', 'pipe', 'pipe'] }); }
    catch { reject(failure()); return; }
    let failed = false;
    let bytes = 0;
    let groupKillFailed = false;
    let groupSignaled = false;
    const killGroup = () => {
      if (!child.pid || groupSignaled) return;
      try {
        process.kill(-child.pid, 'SIGKILL');
        groupSignaled = true;
      }
      catch (error) {
        if (error.code === 'ESRCH') groupSignaled = true;
        else {
          failed = true;
          groupKillFailed = true;
          child.kill('SIGKILL');
        }
      }
    };
    const stop = () => { failed = true; killGroup(); };
    const timer = setTimeout(stop, 120_000);
    for (const stream of [child.stdout, child.stderr]) {
      stream.on('error', stop);
      stream.on('data', chunk => {
        bytes += chunk.length;
        if (bytes > 65536) stop();
      });
    }
    child.on('error', stop);
    child.on('exit', (code, signal) => {
      if (code !== 0 || signal) failed = true;
      // Even a successful compiler may not leave descendants running.
      killGroup();
    });
    child.on('close', code => {
      clearTimeout(timer);
      killGroup();
      if (groupKillFailed) {
        // Do not remove a work directory if signaling its group failed.
        reject(Object.assign(failure(), { preserveDirectory: true }));
      } else if (failed || code !== 0) reject(failure()); else resolve();
    });
  });
}

export async function createGoTransport(options) {
  if (options.canaryCase !== undefined && options.canaryCase !== 'caa' && options.canaryCase !== 'srv') throw failure();
  const context = validateNativeContext(options, 'GO_TRANSPORT_ERROR');
  let directory;
  try {
    await mkdir(root, { recursive: true, mode: 0o700 });
    directory = await mkdtemp(join(root, 'build-'));
    const binary = join(directory, 'helper');
    await compile(directory, binary);
    const native = createNativeTransport({
      ...context, env: options.env, command: binary, args: [], errorCode: 'GO_TRANSPORT_ERROR',
    });
    let closed = false;
    let closing;
    const transport = async (...args) => {
      if (closed) throw failure();
      return native(...args);
    };
    const close = () => {
      if (!closing) {
        closed = true;
        closing = (async () => {
          await native.close();
          await rm(directory, { recursive: true, force: true });
        })().catch(() => { throw failure(); });
      }
      return closing;
    };
    transport.close = close;
    return { transport, close };
  } catch (error) {
    if (directory && !error.preserveDirectory) {
      try { await rm(directory, { recursive: true, force: true }); }
      catch { throw failure(); }
    }
    throw failure();
  }
}
