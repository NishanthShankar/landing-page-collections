// Regenerates catalogue/catalogue.json from the roster tables in docs/page-types/*.md.
// Existing entries keep their status, memorable_thing, and distinctiveness fields;
// roster fields (title, language, hero archetype, mandate) are refreshed from the docs.
// Run: npm run sync

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const typesDir = join(root, 'docs', 'page-types');
const cataloguePath = join(root, 'catalogue', 'catalogue.json');

const ROW = /^\|\s*([a-z-]+-\d{3})\s*\|\s*([a-z0-9-]+)\s*\|\s*(.+?)\s*\|\s*(\d{2}-[a-z-]+)\s*\|\s*([A-L])\s*\|\s*(.+?)\s*\|$/;

let existing = [];
try {
  existing = JSON.parse(await readFile(cataloguePath, 'utf8'));
} catch {
  existing = [];
}
const byId = new Map(existing.map((e) => [e.id, e]));

const entries = [];
for (const file of (await readdir(typesDir)).sort()) {
  if (!file.endsWith('.md') || file.startsWith('_')) continue;
  const type = file.replace('.md', '');
  const text = await readFile(join(typesDir, file), 'utf8');
  for (const line of text.split('\n')) {
    const m = line.match(ROW);
    if (!m) continue;
    const [, id, slug, product, language, hero, mandate] = m;
    const prev = byId.get(id) ?? {};
    entries.push({
      id,
      type,
      slug,
      title: product,
      design_language: language,
      status: prev.status ?? 'specced',
      route: `/${type}/${slug}/`,
      memorable_thing: prev.memorable_thing ?? null,
      mandate,
      distinctiveness: {
        hero_archetype: hero, // always from the roster; the roster is authoritative
        display_face: prev.distinctiveness?.display_face ?? null,
        palette_key: prev.distinctiveness?.palette_key ?? null,
      },
    });
  }
}

entries.sort((a, b) => a.id.localeCompare(b.id));
await writeFile(cataloguePath, JSON.stringify(entries, null, 2) + '\n');

const counts = entries.reduce((acc, e) => ((acc[e.type] = (acc[e.type] ?? 0) + 1), acc), {});
console.log(`catalogue.json: ${entries.length} entries`);
for (const [type, n] of Object.entries(counts).sort()) console.log(`  ${type}: ${n}`);
