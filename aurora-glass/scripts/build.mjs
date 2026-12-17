import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const css = await readFile(path.join(root, 'src/client/styles.css'), 'utf8');
const runtime = await readFile(path.join(root, 'src/client/runtime.js'), 'utf8');
const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));

const banner = [
  '/*',
  ' * Aurora Glass · 渊光 — generated client bundle. Do not edit directly.',
  ' * Source: src/client/runtime.js + src/client/styles.css · Build: npm run build',
  ' */',
].join('\n');

const bundle = [
  banner,
  `window.__ModuleLoader__.load({`,
  `  id: ${JSON.stringify(pkg.name)},`,
  `  factory(require) {`,
  `    const CSS_SOURCE = ${JSON.stringify(css)};`,
  runtime,
  `  },`,
  `});`,
  '',
].join('\n');

await writeFile(path.join(root, 'client.js'), bundle, 'utf8');
process.stdout.write(`Built client.js (${Buffer.byteLength(bundle)} bytes) for ${pkg.name}@${pkg.version}\n`);
