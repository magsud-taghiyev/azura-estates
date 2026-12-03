import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname } from 'node:path';

const action = process.argv[2];
if (action !== 'build' && action !== 'dev') throw new Error('Expected build or dev.');

const require = createRequire(import.meta.url);
const env = { ...process.env, NEXT_TELEMETRY_DISABLED: process.env.NEXT_TELEMETRY_DISABLED ?? '1' };
if (process.platform === 'win32' && !env.NEXT_TEST_WASM_DIR) {
  const nextRequire = createRequire(require.resolve('next/package.json'));
  try {
    nextRequire(`@next/swc-win32-${process.arch}-msvc`);
  } catch {
    env.NEXT_TEST_WASM_DIR = dirname(require.resolve('@next/swc-wasm-nodejs/package.json'));
  }
}
const compiler = spawn(process.execPath, [require.resolve('next/dist/bin/next'), action, '--webpack', ...process.argv.slice(3)], { env, stdio: 'inherit' });
compiler.on('exit', code => { process.exitCode = code ?? 1; });
