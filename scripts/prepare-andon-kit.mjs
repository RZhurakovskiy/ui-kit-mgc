import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const source = fileURLToPath(new URL('../src/kit/', import.meta.url));
const target = path.resolve(process.argv[2] || '.andon-kit');

async function copyModules(inputDir, outputDir, folders) {
  await mkdir(outputDir, { recursive: true });

  for (const entry of await readdir(inputDir, { withFileTypes: true })) {
    const input = path.join(inputDir, entry.name);
    if (entry.isDirectory()) {
      if (!folders || folders.includes(entry.name)) await copyModules(input, path.join(outputDir, entry.name));
    } else if (entry.name.endsWith('.ts') && !entry.name.endsWith('.d.ts')) {
      const code = await readFile(input, 'utf8');
      const { outputText } = ts.transpileModule(code, {
        fileName: input,
        compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
      });
      await writeFile(path.join(outputDir, entry.name.replace(/\.ts$/, '.js')), outputText);
    }
  }
}

await copyModules(source, target, ['logo', 'runtime', 'vue2', 'vue27']);
await cp(path.join(source, 'styles'), path.join(target, 'styles'), { recursive: true });

const tokensPath = path.join(target, 'styles', 'tokens.css');
const tokens = await readFile(tokensPath, 'utf8');
await writeFile(tokensPath, tokens.replaceAll('url("/fonts/', 'url("./fonts/'));
await cp(fileURLToPath(new URL('../public/fonts/', import.meta.url)), path.join(target, 'styles', 'fonts'), {
  recursive: true,
});
