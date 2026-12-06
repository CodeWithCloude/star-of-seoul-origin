// Text lookup. Rows are [Thai, English]; English is the default language.
// Param values starting with "@" are looked up as keys. Shared params (player name) come from setVars.
import UI from './lang/ui.js';
import CAREER from './lang/career.js';
import CAREER_STORY from './lang/career-story.js';
import MUSIC from './lang/music.js';
import { STORY_TEXT } from './data/story/index.js';
import { PACK_TEXT } from './career/data/events.js';
import { TALK_TEXT } from './career/data/talk.js';
import { SCENE_TEXT } from './career/data/scenes/index.js';

// Event packs and dialogue cards keep their two languages next to their data; turn them into rows too.
const pairs = T => Object.fromEntries(Object.keys(T.en).map(k => [k, [T.th[k], T.en[k]]]));
export const ROWS = { ...CAREER, ...CAREER_STORY, ...MUSIC, ...pairs(PACK_TEXT), ...pairs(TALK_TEXT), ...SCENE_TEXT, ...UI, ...STORY_TEXT };
export const LANGS = { th: {}, en: {} };
for (const [k, [th, en]] of Object.entries(ROWS)) { LANGS.th[k] = th; LANGS.en[k] = en; }

let cur = 'en', vars = {};
export const getLang = () => cur;
export const setLang = l => { cur = LANGS[l] ? l : 'en'; };
export const setVars = v => { vars = { ...vars, ...v }; };

export function t(k, p) {
  const s = LANGS[cur][k] ?? LANGS.en[k] ?? k;
  const all = p ? { ...vars, ...p } : vars;
  return s.replace(/\{(\w+)\}/g, (m, n) => {
    let v = all[n];
    if (typeof v === 'string' && v[0] === '@') v = t(v.slice(1));
    return v ?? m;
  });
}

// Template functions for numbers.
export const num = n => Number(n).toLocaleString(cur === 'th' ? 'th-TH' : 'en-US');
export const won = n => t('fmt.won', { n: num(n) });
export const signed = n => (n > 0 ? '+' : '−') + num(Math.abs(n));
