// Coverage check: every text row has Thai and English, every key the data and code need exists,
// and the story's speakers, jumps and songs point at things that exist. Run: node tools/check-i18n.mjs
import { GENRES, SONG_IDS, SONG_LIST } from '../src/career/songs.js';
import { readFileSync, readdirSync } from 'node:fs';
import { ROWS } from '../src/i18n.js';
import { SCENES } from '../src/data/story/index.js';
import { PLACES } from '../src/data/places.js';
import { CAST } from '../src/data/cast.js';
import { BGM } from '../src/data/music.js';
import { CHARTS } from '../src/data/charts.js';
import { ART } from '../src/data/art.js';
import { existsSync } from 'node:fs';
import { ACTIONS } from '../src/career/data/actions.js';
import { EVENTS, ENDINGS } from '../src/career/data/events.js';
import { RIVALS, RANKS, STATS, SCHEMES } from '../src/career/data/core.js';
import { SPEAKER, SPEAKER_VARIANT, hasVariant } from '../src/career/data/talk.js';
import { SPOTS, ACT_GAME } from '../src/career/spots.js';
import { evPic, endPic } from '../src/career/cards.js';
import { SCENES as TALKS, SPEAKERS } from '../src/career/data/scenes/index.js';

const bad = [];
const noSprite = new Set();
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
for (const e of ['center', 'member', 'trainee']) { need.add(`ch1.${e}.title`); need.add(`ch1.${e}.body`); }
for (const gm of ['rhythm', 'pitch', 'memory']) { need.add(`g.${gm}.title`); need.add(`g.${gm}.how`); }
for (const k of ['perfect', 'good', 'miss']) need.add('g.rhythm.' + k);
for (let i = 0; i < 4; i++) need.add('grade.' + i);
for (const gn of GENRES) need.add('genre.' + gn);
for (const id of SONG_IDS) need.add('song.' + id);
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
for (const f of [...Object.values(BGM), ...Object.values(CHARTS).map(c => c.file), ...ART.bg.map(b => `assets/img/bg-${b}.webp`), ...[...ART.ch, ...ART.cut].map(c => `assets/img/ch-${c}.webp`), ...ART.ch1.map(e => `assets/img/ch1-${e}.webp`)]) if (!here(f)) bad.push(`missing file: ${f}`);
for (const d of [1, 2, 3, 4]) if (!SCENES['night' + d]) bad.push(`no scene night${d}`);

// Career phase: every action, event, ending, rival, rank, stat and speaker has its text and its picture.
const img = f => { if (!here(`assets/img/${f}.webp`)) bad.push(`missing file: assets/img/${f}.webp`); };
for (const a of ACTIONS) {
  need.add(`act.${a.id}.name`).add(`act.${a.id}.hint`);
  if (!SPEAKER[a.id]) bad.push(`action ${a.id}: no speaker`);
  if (!Object.keys(ROWS).some(k => k.startsWith(`talk.${a.id}.`))) bad.push(`action ${a.id}: no dialogue lines`);
  if (!Object.values(SPOTS).some(sp => sp.acts.includes(a.id))) bad.push(`action ${a.id}: not on the map`);
}
for (const [id, sp] of Object.entries(SPOTS)) {
  if (!PLACES.some(p => p.id === id)) bad.push(`spot ${id}: no such place`);
  if (!ART.bg.includes(sp.bg)) bad.push(`spot ${id}: no backdrop "${sp.bg}"`);
  for (const a of sp.acts) if (!ACTIONS.some(x => x.id === a)) bad.push(`spot ${id}: unknown action "${a}"`);
}
for (const p of PLACES) if (!SPOTS[p.id]) bad.push(`place ${p.id}: nothing to do there in the career phase`);
// career rhythm games let the player pick from SONG_LIST; every genre in play needs at least one song with a chart
if (!SONG_LIST.length) bad.push('no rhythm songs with a chart');
for (const id of SONG_IDS) if (!CHARTS[id]) console.log(`note: song ${id} has no chart yet (not offered in the game)`);
for (const e of EVENTS) {
  need.add(`ev.${e.id}.title`).add(`ev.${e.id}.body`); img(evPic(e.id));
  e.choices.forEach((c, i) => { need.add(`ev.${e.id}.c${i}`).add(`ev.${e.id}.c${i}.ok`); if (c.fail) need.add(`ev.${e.id}.c${i}.fail`); });
}
for (const e of ENDINGS) { need.add(`end.${e}.title`).add(`end.${e}.body`); img(endPic(e)); }
for (const r of RIVALS) { need.add(`rival.${r.id}.name`).add(`rival.${r.id}.role`).add(`stat.host`); img('rv-' + r.id); if (!hasVariant('taunt', r.id)) bad.push(`rival ${r.id}: no taunt lines`); }
for (const who of new Set([...Object.values(SPEAKER), ...Object.values(SPEAKER_VARIANT)])) if (who !== 'me' && !RIVALS.some(r => r.id === who)) { need.add('npc.' + who); img('npc-' + who); }
RANKS.forEach((_, i) => need.add('rank.' + i));
for (const k of [...STATS, 'money', 'songQ', 'evidence', 'hostAll']) need.add('stat.' + k);
for (const k of Object.keys(SCHEMES)) need.add('scheme.' + k);
for (let i = 0; i < 4; i++) need.add('season.' + i);
for (const k of ['sure', 'high', 'mid', 'low', 'none']) need.add('ui.odds.' + k);
for (const k of ['wait', 'ap', 'money', 'debut', 'health', 'rival', 'evidence', 'song', 'friend']) need.add('need.' + k);
for (const k of ['lowHealth', 'highHeat', 'lowTrust', 'deadline', 'lowPop']) need.add('note.' + k);
for (const k of ['scheme.blocked', 'friend.help', 'warn.health', 'contest.win', 'contest.lose', 'contest.none', 'log.rankup', 'log.ending', 'ui.reqFlag.titleTrack', 'ui.result.ok', 'ui.result.fail', 'modal.contest.win', 'modal.contest.lose']) need.add(k);
img('cr-intro');

// Conversation scenes of career events: speakers, jumps, the pick step and what is said after each choice.
need.add('cs.skip');
for (const [id, sc] of Object.entries(TALKS)) {
  const ev = EVENTS.find(e => e.id === id), labels = new Set(sc.filter(x => x.label).map(x => x.label));
  if (!ev) { bad.push(`talk ${id}: no such event`); continue; }
  if (sc.filter(x => x.pick).length !== 1) bad.push(`talk ${id}: needs exactly one pick step`);
  if (!sc.some(x => x.ask)) bad.push(`talk ${id}: needs at least one mid-talk choice (ask)`);
  const before = sc.slice(0, sc.findIndex(x => x.pick)).filter(x => x.line).length;
  if (before < 4) bad.push(`talk ${id}: only ${before} lines before the choices`);
  sc.forEach((x, i) => {
    if (x.line && x.who === 'me' && x.look) img('ch-me-' + x.look);
    if (x.line && x.who && x.who !== 'me') {
      const sp = SPEAKERS[x.who];
      if (!sp) return bad.push(`talk ${id} step ${i}: unknown speaker "${x.who}"`);
      if (!sp.spr) { need.add(sp.name); if (sp.face) img(sp.face); } else { need.add('c.' + x.who); if (!CAST[x.who]) bad.push(`talk ${id}: speaker ${x.who} has no colour`); }
      const base = x.who, pic = x.look ? `${base}-${x.look}` : base;
      if (sp.spr && [...ART.cut, ...ART.ch].includes(base)) img('ch-' + pic);
      else if (sp.spr) noSprite.add(base);
    }
    for (const g of [x.goto, ...(x.ask || []).map(o => o.goto)]) if (g && !labels.has(g)) bad.push(`talk ${id} step ${i}: jump to unknown label "${g}"`);
  });
  ev.choices.forEach((c, i) => {
    if (!labels.has('r' + i)) bad.push(`talk ${id}: no label r${i}`);
    if (c.fail && !labels.has(`r${i}f`)) bad.push(`talk ${id}: choice ${i} can fail but there is no label r${i}f`);
    if (!c.fail && labels.has(`r${i}f`)) bad.push(`talk ${id}: label r${i}f but choice ${i} cannot fail`);
  });
}
if (noSprite.size) console.log('note: talk speakers without a sprite yet (a drawn placeholder shows):', [...noSprite].join(' '));

for (const k of need) if (!(k in ROWS)) bad.push(`needed but missing: ${k}`);
if (bad.length) console.log(bad.join('\n'));
console.log(bad.length ? `FAIL: ${bad.length} problem(s)` : `OK: ${Object.keys(ROWS).length} keys in both languages, ${Object.keys(SCENES).length} scenes, ${EVENTS.length} events (${Object.keys(TALKS).length} as conversation scenes), ${ENDINGS.length} endings`);
process.exit(bad.length ? 1 : 0);
