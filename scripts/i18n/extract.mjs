// Extract all unique translatable BG strings from EN content files.
// Usage: node scripts/i18n/extract.mjs [dir]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformFile, isSkippableText } from './lib.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const dir = process.argv[2] ? path.resolve(root, process.argv[2]) : path.join(root, 'src/content/pages/en');

const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : [],
  );

const strings = new Set();
let files = 0;
for (const file of walk(dir)) {
  files++;
  const content = fs.readFileSync(file, 'utf8');
  transformFile(content, (s) => {
    if (!isSkippableText(s)) strings.add(s);
    return s;
  });
}

const out = [...strings].sort((a, b) => a.localeCompare(b, 'bg'));
fs.writeFileSync(path.join(root, 'scripts/i18n/strings.json'), JSON.stringify(out, null, 0));
console.log(`files=${files} uniqueStrings=${out.length}`);
