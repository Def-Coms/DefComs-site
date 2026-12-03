// Apply translations from map.json back into EN content files.
// Usage: node scripts/i18n/apply.mjs [dir]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformFile, isSkippableText } from './lib.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const dir = process.argv[2] ? path.resolve(root, process.argv[2]) : path.join(root, 'src/content/pages/en');
const map = JSON.parse(fs.readFileSync(path.join(root, 'scripts/i18n/map.json'), 'utf8'));

const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : [],
  );

let files = 0, replaced = 0, missing = new Set();
for (const file of walk(dir)) {
  const content = fs.readFileSync(file, 'utf8');
  let changed = false;
  const out = transformFile(content, (s) => {
    if (isSkippableText(s)) return s;
    const t = map[s];
    if (t === undefined) {
      missing.add(s);
      return s;
    }
    if (t !== s) changed = true;
    replaced++;
    return t;
  });
  if (changed) {
    files++;
    fs.writeFileSync(file, out);
  }
}
console.log(`filesChanged=${files} slotsReplaced=${replaced} missingTranslations=${missing.size}`);
if (missing.size) {
  fs.writeFileSync(path.join(root, 'scripts/i18n/missing.json'), JSON.stringify([...missing], null, 2));
}
