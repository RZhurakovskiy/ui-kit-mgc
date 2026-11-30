import { spawn } from 'node:child_process';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const repo = 'ui-kit-mgc';
const env = { ...process.env, GITHUB_PAGES: '1', NEXT_PUBLIC_BASE_PATH: `/${repo}` };
const nextBin = path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next');

const code = await new Promise((resolve, reject) => {
  const child = spawn(process.execPath, [nextBin, 'build'], { stdio: 'inherit', env, cwd: root });
  child.on('error', reject);
  child.on('exit', (status) => resolve(status ?? 1));
});
if (code !== 0) process.exit(code);

const out = path.join(root, 'out');

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(file);
      continue;
    }
    if (!entry.name.endsWith('.css') && !entry.name.endsWith('.html')) continue;
    const text = await readFile(file, 'utf8');
    const next = text.replace(/url\(\s*(['"]?)\/fonts\//g, `url($1/${repo}/fonts/`);
    if (next !== text) await writeFile(file, next);
  }
}

await walk(out);
