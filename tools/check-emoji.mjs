// Fails if an emoji or pictograph character appears in the game's code, text or styles.
// Icons are image files from the Gemini-made set (systems/icons.md), shown with icon() in src/icons.js.
// Run: node tools/check-emoji.mjs [--list]     (--list prints every character and where, without failing)
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const BAD = /[\p{Extended_Pictographic}←-∑∓-⓿▀-⯿️\u{1F1E6}-\u{1F1FF}]/gu; // emoji, arrows, shapes, dingbats, misc symbols (the minus sign and box-drawing lines in comments are allowed)
const walk = d => readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = [...walk('src'), ...walk('css'), 'index.html'].filter(p => /\.(js|css|html)$/.test(p));
const list = process.argv.includes('--list');
let total = 0;
for (const p of files) {
  const found = new Map();
  readFileSync(p, 'utf8').split('\n').forEach((line, i) => { for (const ch of line.match(BAD) || []) found.set(ch, [...(found.get(ch) || []), i + 1]); });
  if (!found.size) continue;
  total += found.size;
  console.log(p.replace(/\\/g, '/') + ': ' + [...found].map(([ch, at]) => `${ch} ${list ? at.length : 'line ' + at.slice(0, 4).join(',')}`).join(' · '));
}
// Every icon the code or data names must exist as a file.
const names = new Set();
for (const p of files) for (const m of readFileSync(p, 'utf8').matchAll(/icon\(([^)]*)\)|icon: ('[a-z]+')|ITEMS = \[([^\]]+)\]|SEASON_ICON = \[([^\]]+)\]/g)) {
  for (const x of ((m[1] || m[2] || m[3] || m[4] || '').match(/'[a-z]+'/g) || [])) names.add(x.slice(1, -1)); // every quoted name inside
}
for (const n of names) if (!existsSync(`assets/img/ui/ic-${n}.webp`)) { console.log('icon file missing: ic-' + n); total++; }
console.log(total ? `${list ? 'LIST' : 'FAIL'}: ${total} emoji or pictograph character(s) in ${files.length} files` : `OK: no emoji in ${files.length} files, ${names.size} icons used and present`);
process.exit(total && !list ? 1 : 0);
