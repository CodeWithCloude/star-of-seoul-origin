// One entry per action. run() returns { d: stat changes, p: text params, v: text variant }.
import { DEBUT_RANK, RENEWAL_TURN } from './core.js';

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const ri = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));

export function topRival(s) {
  let best = null;
  for (const [id, r] of Object.entries(s.rivals)) {
    if (!r.out && r.host >= 50 && (!best || r.host > s.rivals[best].host)) best = id;
  }
  return best;
}

export const ACTIONS = [
  { id: 'train', icon: 'vocal', h: { a: 4, b: 7, c: 5 },
    run: (s, r) => { const n = ri(r, 4, 7); return { d: { skill: n, health: -5 }, p: { n } }; } },
  { id: 'style', icon: 'lipstick', cost: 20, h: { a: 5 },
    run: () => ({ d: { visual: 5 }, p: { n: 5 } }) },
  { id: 'live', icon: 'phone', h: { c: 3 },
    run: (s, r) => {
      const ch = clamp(0.25 + (s.stats.visual + s.stats.skill) / 250, 0.25, 0.85);
      if (r() < ch) { const n = ri(r, 5, 8); return { v: 'ok', d: { pop: n, health: -3 }, p: { n } }; }
      return { v: 'fail', d: { pop: 1, health: -3 }, p: { n: 1 } };
    } },
  { id: 'stage', icon: 'stage', h: { c: 14 },
    can: s => s.rank < DEBUT_RANK ? ['need.debut'] : s.stats.health < 25 ? ['need.health', { n: 25 }] : null,
    run: (s, r) => {
      const n = ri(r, 5, 8) + Math.floor(s.stats.skill / 25);
      const m = 20 + s.rank * 15;
      const d = { pop: n, money: m, health: -14, heat: 3 };
      if (!s.song && r() < 0.35) { s.song = { q: 20 }; return { v: 'song', d, p: { n, m } }; }
      if (s.song && !s.flags.titleTrack && s.turn > RENEWAL_TURN && s.song.q >= 80) {
        d.flag = 'titleTrack'; d.pop = n + 12;
        return { v: 'hit', d, p: { n: n + 12, m } };
      }
      return { d, p: { n, m } };
    } },
  { id: 'job', icon: 'camera', h: { c: 6 },
    run: s => { const m = 25 + Math.floor(s.stats.visual / 4); return { d: { money: m, health: -6 }, p: { m } }; } },
  { id: 'ceo', icon: 'office', h: { a: 5, b: 2 },
    run: () => ({ d: { trust: 5, image: 2 } }) },
  { id: 'treat', icon: 'lunch', cost: 30, h: { a: 6 },
    run: () => ({ d: { image: 6 } }) },
  { id: 'study', icon: 'books', h: { a: 4, b: 6 },
    run: (s, r) => { const n = ri(r, 4, 6); return { d: { savvy: n }, p: { n } }; } },
  { id: 'pr', icon: 'shield', cost: 40, h: { a: 2 },
    run: s => { s.shield = 2; return { d: {} }; } },
  { id: 'probe', icon: 'search', h: { a: 15, b: 30, c: 5 },
    can: s => topRival(s) ? null : ['need.rival'],
    run: (s, r) => { const n = ri(r, 15, 30); return { d: { evidence: n, heat: 5 }, p: { n } }; } },
  { id: 'expose', icon: 'horn', h: {},
    can: s => s.evidence < 100 ? ['need.evidence'] : topRival(s) ? null : ['need.rival'],
    run: s => {
      const id = topRival(s);
      s.rivals[id].out = true; s.evidence = 0;
      return { d: { image: 5, pop: 5, heat: 5 }, p: { who: '@rival.' + id + '.name' } };
    } },
  { id: 'gift', icon: 'gift', cost: 25, h: { a: 8 },
    run: () => ({ d: { hostAll: -8 } }) },
  { id: 'rest', icon: 'bed', h: { a: 20, b: 3 },
    run: () => ({ d: { health: 20, heat: -3 } }) },
  { id: 'fanmeet', icon: 'letter', cost: 15, h: { a: 3, b: 3, c: 5 },
    can: s => s.rank < DEBUT_RANK ? ['need.debut'] : null,
    run: () => ({ d: { pop: 3, image: 3, health: -5 } }) },
  { id: 'gym', icon: 'gym', cost: 10, h: { a: 10, b: 2 },
    run: () => ({ d: { health: 10, visual: 2 } }) },
  { id: 'sns', icon: 'chat', h: { a: 2, b: 4, c: 2 },
    run: (s, r) => { const n = ri(r, 2, 4); return { d: { pop: n, heat: 2 }, p: { n } }; } },
  { id: 'collab', icon: 'duo', h: { a: 5 },
    can: s => s.rivals.friend.out || s.rivals.friend.host >= 30 ? ['need.friend'] : null,
    run: () => ({ d: { pop: 5, host_friend: -5, health: -3 } }) },
  { id: 'write', icon: 'pen', h: { a: 6, b: 10, c: 4 },
    can: s => s.song ? null : ['need.song'],
    run: (s, r) => { const n = ri(r, 6, 10) + Math.floor(s.stats.skill / 25); return { d: { songQ: n, health: -4 }, p: { n } }; } },
];

// How the action list is grouped on screen (group name = text key ui.group.<id>).
export const ACTION_GROUPS = {
  grow: ['train', 'gym', 'style', 'study', 'write', 'rest'],
  work: ['live', 'stage', 'job', 'fanmeet', 'sns', 'collab'],
  people: ['ceo', 'treat', 'gift'],
  scheme: ['pr', 'probe', 'expose'],
};
