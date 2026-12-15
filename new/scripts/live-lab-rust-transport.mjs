import { spawn } from 'node:child_process';
import { mkdtemp, mkdir, rm, readFile, stat } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createNativeTransport, validateNativeContext } from './live-lab-native-transport.mjs';

const root = fileURLToPath(new URL('../test-results/live-lab-rust/', import.meta.url));
const source = fileURLToPath(new URL('./live-lab-rust/Cargo.toml', import.meta.url));
const failure = () => Object.assign(new Error('RUST_TRANSPORT_ERROR'), { code: 'RUST_TRANSPORT_ERROR' });

async function installedToolchain() {
  const home = homedir();
  const settings = await readFile(join(home, '.rustup', 'settings.toml'), 'utf8');
  const match = settings.match(/^default_toolchain\s*=\s*"([A-Za-z0-9][A-Za-z0-9._-]*)"\s*$/m);
  if (!match) throw failure();
  const bin = join(home, '.rustup', 'toolchains', match[1], 'bin');
  for (const name of ['cargo', 'rustc', 'rustdoc']) {
    const info = await stat(join(bin, name));
    if (!info.isFile() || !(info.mode & 0o111)) throw failure();
  }
  return { home, bin };
}

async function compile(directory) {
  const { home, bin } = await installedToolchain();
  const env = {
    PATH: `${bin}:/usr/bin:/bin`, HOME: home, CARGO_HOME: join(home, '.cargo'),
    TMPDIR: directory, CARGO_NET_OFFLINE: 'true', CARGO_TARGET_DIR: directory,
    RUSTC: join(bin, 'rustc'), RUSTDOC: join(bin, 'rustdoc'),
  };
  await new Promise((resolve, reject) => {
    let child;
    // Unix process group contains the compiler and its tool subprocesses.
    try { child = spawn(join(bin, 'cargo'), ['build', '--offline', '--locked', '--quiet', '--manifest-path', source, '--target-dir', directory], { env, detached: true, shell: false, stdio: ['ignore', 'pipe', 'pipe'] }); }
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

export async function createRustTransport(options) {
  if (options.canaryCase !== undefined && options.canaryCase !== 'caa' && options.canaryCase !== 'srv') throw failure();
  const context = validateNativeContext(options, 'RUST_TRANSPORT_ERROR');
  let directory;
  try {
    await mkdir(root, { recursive: true, mode: 0o700 });
    directory = await mkdtemp(join(root, 'build-'));
    const binary = join(directory, 'debug', 'live-lab-rust');
    await compile(directory);
    const native = createNativeTransport({
      ...context, env: options.env, command: binary, args: [], errorCode: 'RUST_TRANSPORT_ERROR',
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
