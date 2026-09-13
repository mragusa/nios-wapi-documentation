import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const contentRoot = path.join(root, "src/content");
const workRoot = fs.mkdtempSync(path.join(os.tmpdir(), "wapi-example-compile-"));
const failures = [];
const compiled = { go: 0, rust: 0 };
const skipped = { go: [], rust: [] };

function commandExists(command) {
  const result = spawnSync("/bin/sh", ["-lc", `command -v ${command}`], { encoding: "utf8" });
  return result.status === 0;
}

function run(command, args, options = {}) {
  return spawnSync(command, args, {
    cwd: options.cwd || root,
    encoding: "utf8",
    env: { ...process.env, ...(options.env || {}) },
    timeout: options.timeout || 120000,
    maxBuffer: 1024 * 1024 * 20
  });
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.isFile() && entry.name.endsWith(".md")) files.push(full);
  }
  return files;
}

function relative(file) {
  return path.relative(root, file).replace(/\\/g, "/");
}

function lineNumberForOffset(text, offset) {
  return text.slice(0, offset).split(/\n/).length;
}

function hash(value) {
  return crypto.createHash("sha256").update(value).digest("hex").slice(0, 12);
}

function collect(language) {
  const blocks = new Map();
  const fence = new RegExp("(?:^|\\n)\\s*(```|~~~)" + language + "\\n([\\s\\S]*?)\\n\\s*\\1", "g");
  for (const file of walk(contentRoot)) {
    const text = fs.readFileSync(file, "utf8");
    for (const match of text.matchAll(fence)) {
      const code = match[2].trim();
      const key = hash(`${language}\n${code}`);
      const location = `${relative(file)}:${lineNumberForOffset(text, match.index || 0)}`;
      if (!blocks.has(key)) blocks.set(key, { key, language, code, locations: [] });
      blocks.get(key).locations.push(location);
    }
  }
  return [...blocks.values()];
}

function writeFile(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function compileGo(blocks) {
  const dir = path.join(workRoot, "go");
  writeFile(path.join(dir, "go.mod"), `module examples

go 1.25.1

require github.com/infobloxopen/infoblox-nios-go-client v0.2.1
`);

  for (const block of blocks) {
    if (!/^package\s+main\b/m.test(block.code)) {
      skipped.go.push(`${block.locations[0]}: Go fragment is not a complete package`);
      continue;
    }
    writeFile(path.join(dir, `example_${block.key}`, "main.go"), `${block.code}\n`);
    compiled.go += 1;
  }

  if (!compiled.go) return;

  const tidy = run("go", ["mod", "tidy"], { cwd: dir, timeout: 300000 });
  if (tidy.status !== 0) {
    failures.push(`go mod tidy failed\n${tidy.stderr || tidy.stdout}`.trim());
    return;
  }

  const test = run("go", ["test", "./..."], { cwd: dir, timeout: 300000 });
  if (test.status !== 0) {
    failures.push(`go test failed\n${test.stderr || test.stdout}`.trim());
  }
}

function compileRust(blocks) {
  const dir = path.join(workRoot, "rust");
  writeFile(path.join(dir, "Cargo.toml"), `[package]
name = "wapi_generated_examples"
version = "0.0.0"
edition = "2021"

[dependencies]
reqwest = { version = "0.12", default-features = false, features = ["blocking", "json", "rustls-tls"] }
serde_json = "1"
`);

  for (const block of blocks) {
    if (!/fn\s+main\s*\(/m.test(block.code)) {
      skipped.rust.push(`${block.locations[0]}: Rust fragment is not a complete main program`);
      continue;
    }
    writeFile(path.join(dir, "src/bin", `example_${block.key}.rs`), `${block.code}\n`);
    compiled.rust += 1;
  }

  if (!compiled.rust) return;

  const check = run("cargo", ["check", "--bins", "--quiet"], { cwd: dir, timeout: 600000 });
  if (check.status !== 0) {
    failures.push(`cargo check failed\n${check.stderr || check.stdout}`.trim());
  }
}

try {
  if (!commandExists("go")) failures.push("go is required for Go example compilation checks");
  if (!commandExists("cargo")) failures.push("cargo is required for Rust example compilation checks");

  const goBlocks = collect("go");
  const rustBlocks = collect("rust");

  if (!failures.length) {
    compileGo(goBlocks);
    compileRust(rustBlocks);
  }

  if (failures.length) {
    console.error(`Example compiler checks failed: ${failures.length}`);
    failures.slice(0, 20).forEach((failure) => console.error(failure));
    console.error(`Temporary work directory retained for debugging: ${workRoot}`);
    process.exit(1);
  }

  fs.rmSync(workRoot, { recursive: true, force: true });
  console.log(`Example compiler checks passed. Compiled ${compiled.go} unique Go examples and ${compiled.rust} unique Rust examples.`);
  if (skipped.go.length || skipped.rust.length) {
    console.log(`Skipped ${skipped.go.length} Go fragments and ${skipped.rust.length} Rust fragments that are not complete programs.`);
  }
} catch (error) {
  console.error(error.stack || error.message);
  console.error(`Temporary work directory retained for debugging: ${workRoot}`);
  process.exit(1);
}
