// Coverage check: every text row has Thai and English, every key the data and code need exists,
// and the story's speakers, jumps and songs point at things that exist. Run: node tools/check-i18n.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { ROWS } from '../src/i18n.js';
import { SCENES } from '../src/data/story/index.js';
import { PLACES } from '../src/data/places.js';
import { CAST } from '../src/data/cast.js';
import { BGM } from '../src/data/music.js';
import { CHARTS } from '../src/data/charts.js';
import { ART } from '../src/data/art.js';
import { existsSync } from 'node:fs';

const bad = [];
const ph = s => (s.match(/\{\w+\}/g) || []).sort().join();
for (const [k, row] of Object.entries(ROWS)) {
  const [th, en] = row;
  if (!th || !en) bad.push(`${k}: missing ${th ? 'English' : 'Thai'}`);
  else if (/[฀-๿]/.test(en)) bad.push(`${k}: Thai letters in the English text`);
  else if (ph(th) !== ph(en)) bad.push(`${k}: placeholders differ`);
}

const need = new Set();
for (const p of PLACES) { need.add(`pl.${p.id}.name`); need.add(`pl.${p.id}.desc`); need.add('map.game.' + (p.game || 'none')); }
for (const id of Object.keys(CAST)) need.add('c.' + id);
for (const k of ['dance', 'vocal', 'charm', 'energy', 'money', 'jiwoo', 'yuna', 'doha']) need.add('stat.' + k);
for (const k of ['slot0', 'slot1', 'day', 'energy', 'eval', 'notyet']) need.add('why.' + k);
for (const e of ['center', 'member', 'trainee']) { need.add(`end.${e}.title`); need.add(`end.${e}.body`); }
for (const gm of ['rhythm', 'pitch', 'memory']) { need.add(`g.${gm}.title`); need.add(`g.${gm}.how`); }
for (const k of ['perfect', 'good', 'miss']) need.add('g.rhythm.' + k);
for (let i = 0; i < 4; i++) need.add('grade.' + i);
need.add('hud.slot0').add('hud.slot1').add('g.diff.easy').add('g.diff.hard');

// Whole keys used in code: t('some.key') or t('some.key', params)
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(f => (f.isDirectory() ? walk(`${d}/${f.name}`) : f.name.endsWith('.js') ? [`${d}/${f.name}`] : []));
const root = new URL('../src', import.meta.url).pathname.replace(/^\/(\w:)/, '$1');
for (const f of walk(root)) for (const m of readFileSync(f, 'utf8').matchAll(/\bt\('([\w.]+)'\s*[,)]/g)) need.add(m[1]);

const here = f => existsSync(new URL('../' + f, import.meta.url));
for (const [id, steps] of Object.entries(SCENES)) {
  const labels = new Set(steps.filter(s => s.label).map(s => s.label));
  const jump = (to, at) => { if (!labels.has(to)) bad.push(`scene ${id} step ${at}: no label "${to}"`); };
  if (!steps.some(s => s.end)) bad.push(`scene ${id}: never ends`);
  steps.forEach((s, i) => {
    if (s.line && s.who && s.who !== 'me' && !CAST[s.who]) bad.push(`scene ${id} step ${i}: unknown speaker "${s.who}"`);
    for (const [who, look] of Object.entries(s.line ? (s.look ? { [s.who || 'me']: s.look } : {}) : s.look || {})) if (!here(`assets/img/ch-${who}-${look}.webp`)) bad.push(`scene ${id} step ${i}: no picture ch-${who}-${look}.webp`);
    if (s.goto) jump(s.goto, i);
    if (s.bgm && !BGM[s.bgm]) bad.push(`scene ${id} step ${i}: unknown music "${s.bgm}"`);
    if (s.game === 'rhythm' && !CHARTS[s.song]) bad.push(`scene ${id} step ${i}: unknown song "${s.song}"`);
    for (const o of s.choice || []) { if (o.goto) jump(o.goto, i); if (o.tag) need.add(o.tag); }
  });
}
for (const p of PLACES) for (const g of [{ slot: 0, day: 1, flags: {}, visits: { [p.id]: 1 } }, { slot: 1, day: 3, flags: {}, visits: { [p.id]: 2 } }, { slot: 1, day: 3, flags: { yunaNight: 1 }, visits: { [p.id]: 3 } }]) {
  const sc = p.scene(g); if (!SCENES[sc]) bad.push(`place ${p.id}: no scene "${sc}"`);
}
for (const f of [...Object.values(BGM), ...Object.values(CHARTS).map(c => c.file), ...ART.bg.map(b => `assets/img/bg-${b}.webp`), ...[...ART.ch, ...ART.cut].map(c => `assets/img/ch-${c}.webp`), ...ART.end.map(e => `assets/img/end-${e}.webp`)]) if (!here(f)) bad.push(`missing file: ${f}`);
for (const d of [1, 2, 3, 4]) if (!SCENES['night' + d]) bad.push(`no scene night${d}`);

for (const k of need) if (!(k in ROWS)) bad.push(`needed but missing: ${k}`);
if (bad.length) console.log(bad.join('\n'));
console.log(bad.length ? `FAIL: ${bad.length} problem(s)` : `OK: ${Object.keys(ROWS).length} keys in both languages, ${Object.keys(SCENES).length} scenes`);
process.exit(bad.length ? 1 : 0);
