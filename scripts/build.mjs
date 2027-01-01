import { cpSync, lstatSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import './check-i18n.mjs';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
const directory = fileURLToPath(output);
if (lstatSync(directory, { throwIfNoEntry: false })?.isSymbolicLink()) {
  throw new Error('dist deve ser uma pasta local.');
}
rmSync(directory, { recursive: true, force: true });
mkdirSync(directory);
for (const name of ['index.html', 'obrigado', 'favicon.ico', 'assets']) {
  cpSync(new URL(name, root), new URL(name, output), { recursive: true });
}
console.log('Arquivos estáticos preparados em dist/.');
