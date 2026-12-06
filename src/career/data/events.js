import trainee from './packs/trainee.js';
import rookie from './packs/rookie.js';
import fame from './packs/fame.js';
import people from './packs/people.js';
import under from './packs/under.js';
import bonds from './packs/bonds.js';
import shady from './packs/shady.js';

// Story events. An event with `line` belongs to a running storyline and is favoured when it is due (engine.js STORY_CHANCE).
// choice: { check:[stat,min], ok:{changes}, fail:{changes}, req:{stat:min} }.
// Text keys: ev.<id>.title/.body/.c0/.c1 and ev.<id>.c<N>.ok / .fail
export const EVENTS = [
  { id: 'evalweek', cond: s => s.rank <= 1, choices: [
    { check: ['skill', 25], ok: { trust: 5, pop: 4 }, fail: { trust: -3 } },
    { check: ['skill', 40], ok: { pop: 10, trust: 6 }, fail: { pop: -2, image: -2 } } ] },
  { id: 'survival', cond: s => s.rank <= 1 && s.turn <= 10, choices: [
    { check: ['skill', 30], ok: { pop: 12, heat: 5 }, fail: { pop: 3, image: -3, health: -8 } },
    { ok: { skill: 5, trust: 4 } } ] },
  { id: 'diet', cond: s => s.rank <= 3, choices: [
    { ok: { visual: 6, health: -15 } },
    { ok: { trust: -5, health: 5, image: 2 } } ] },
  { id: 'injury', cond: () => true, choices: [
    { check: ['health', 50], ok: { pop: 5, skill: 2, health: -15 }, fail: { health: -30 } },
    { ok: { health: 10, trust: -4, pop: -2 } } ] },
  { id: 'friendhelp', cond: s => !s.rivals.friend.out, choices: [
    { req: { money: 30 }, ok: { money: -30, host_friend: -20, image: 3 } },
    { ok: { host_friend: 20 } } ] },
  { id: 'bully', cond: s => s.rank >= 1, choices: [
    { check: ['money', 60], ok: { money: -60, heat: -5, image: 2 }, fail: { heat: 15 } },
    { check: ['image', 35], ok: { image: 6, heat: 3 }, fail: { heat: 14, pop: -5 } } ] },
  { id: 'fancam', cond: s => s.rank >= 2, choices: [
    { check: ['visual', 40], ok: { pop: 10, heat: 3 }, fail: { pop: 3, heat: 3 } },
    { ok: { image: 6, pop: 3 } } ] },
  { id: 'dating', cond: s => s.rank >= 2, choices: [
    { check: ['trust', 40], ok: { heat: 5 }, fail: { heat: 20, image: -5 } },
    { check: ['image', 40], ok: { pop: -5, image: 5, heat: 8 }, fail: { pop: -12, heat: 15 } } ] },
  { id: 'variety', cond: s => s.rank >= 2, choices: [
    { check: ['savvy', 35], ok: { pop: 9 }, fail: { pop: 2, image: -4 } },
    { ok: { skill: 6 } } ] },
  { id: 'conflict', cond: s => s.rank >= 2 && !s.rivals.ace.out, choices: [
    { check: ['savvy', 40], ok: { host_ace: -10, trust: 3 }, fail: { host_ace: 15, heat: 6 } },
    { ok: { health: -5, image: 3, host_ace: 5 } } ] },
  { id: 'cf', cond: s => s.rank >= 3, choices: [
    { ok: { money: 150, heat: 12, image: -4 } },
    { ok: { image: 5, trust: 3 } } ] },
  { id: 'sasaeng', cond: s => s.rank >= 3, choices: [
    { ok: { heat: 4, image: 4, health: 5 } },
    { ok: { health: -12, heat: -2 } } ] },
  { id: 'charity', cond: s => s.rank >= 3 && s.money >= 50, choices: [
    { ok: { money: -50, pop: 5, image: 4, heat: 2 } },
    { ok: { money: -50, image: 9 } } ] },
  { id: 'acting', cond: s => s.rank >= 4, choices: [
    { check: ['visual', 50], ok: { flag: 'actor', pop: 10, money: 80, health: -8 }, fail: { flag: 'actor', pop: -3, image: -3, health: -8 } },
    { ok: { skill: 5, songQ: 8 } } ] },
  { id: 'tour', cond: s => s.rank >= 5, choices: [
    { check: ['health', 60], ok: { pop: 15, money: 200, health: -25 }, fail: { health: -40, pop: 5 } },
    { ok: { pop: 4, health: 5, trust: -3 } } ] },
  { id: 'cafe', cond: s => s.rank >= 2 && s.turn >= 30, choices: [
    { ok: { ending: 'retire' } },
    { ok: { pop: 2, health: 5 } } ] },
  { id: 'renewal', special: true, choices: [
    { ok: { trust: 10, money: 100 } },
    { req: { money: 300, pop: 70 }, ok: { money: -300, flag: 'ownLabel', trust: 20, pop: 5 } } ] },
];
// Packs keep Thai and English side by side; build() turns each into an event plus text keys for both languages.
export const PACK_TEXT = { th: {}, en: {} };
function build(e) {
  for (const L of ['th', 'en']) {
    const T = PACK_TEXT[L], k = 'ev.' + e.id;
    T[k + '.title'] = e[L][0]; T[k + '.body'] = e[L][1];
    e.c.forEach((c, i) => { T[`${k}.c${i}`] = c[L][0]; T[`${k}.c${i}.ok`] = c[L][1]; if (c.fail) T[`${k}.c${i}.fail`] = c[L][2]; });
  }
  const cond = s => (!e.r || (s.rank >= e.r[0] && s.rank <= e.r[1])) && (!e.t || (s.turn >= e.t[0] && s.turn <= e.t[1]))
    && (!e.rival || !s.rivals[e.rival].out) && (!e.need || e.need(s));
  return { id: e.id, img: e.img, line: e.line, cond, choices: e.c.map(({ check, ok, fail, req }) => ({ check, ok, fail, req })) };
}
for (const e of [...trainee, ...rookie, ...fame, ...people, ...under, ...bonds, ...shady]) EVENTS.push(build(e));

export const ENDINGS = ['legend', 'global', 'national', 'label', 'producer', 'actor', 'musical', 'mc', 'top', 'center', 'duo', 'steady', 'obscure',
  'retire', 'wedding', 'trainer', 'abroad', 'freedom', 'disband', 'never_debut', 'dropped', 'faded', 'shelved', 'blacklist', 'scandal', 'collapse',
  'whistle', 'reunion', 'hollow'];
