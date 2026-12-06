// Career-phase rules (seasons, ranks, rivals, events, endings). Pure: takes state + rng, writes log entries as { t, k, p } (text keys, never text).
import { EVENT_EVERY, TOTAL_TURNS, DEBUT_DEADLINE, RENEWAL_TURN, STAT_CAP, RANKS, DEBUT_RANK, INCOME, RIVALS, SCHEMES } from './data/core.js';
import { ACTIONS, clamp, ri } from './data/actions.js';
import { EVENTS } from './data/events.js';
import { SPEAKER, SPEAKER_VARIANT, GREAT_CHANCE, GREAT_KEYS, pickLine, hasVariant } from './data/talk.js';

export const AP_PER_TURN = 2;
export const STORY_CHANCE = 0.4;
const who = id => '@rival.' + id + '.name';

// One-line warning shown on a dialogue card when something is close to going wrong.
function note(s) {
  const st = s.stats;
  if (st.health < 30) return 'note.lowHealth';
  if (st.heat >= 70) return 'note.highHeat';
  if (st.trust < 12) return 'note.lowTrust';
  if (s.rank < DEBUT_RANK && s.turn >= DEBUT_DEADLINE - 3) return 'note.deadline';
  if (s.rank >= DEBUT_RANK && st.pop < 12) return 'note.lowPop';
  return null;
}
// Dialogue card: a character says a line about what just happened.
function talk(s, speaker, key, d, extra) {
  s.pending.push({ type: 'talk', who: speaker, k: key, d: d || {}, note: note(s), ...extra });
}

export function addLog(s, k, p) {
  s.log.unshift({ t: s.turn, k, p: p || {} });
  if (s.log.length > 60) s.log.length = 60;
}

export function apply(s, d) {
  for (const [k, v] of Object.entries(d)) {
    if (k === 'money') s.money = Math.max(0, s.money + v);
    else if (k === 'evidence') s.evidence = clamp(s.evidence + v, 0, 100);
    else if (k === 'songQ') { if (s.song) s.song.q = clamp(s.song.q + v, 0, 100); }
    else if (k === 'flag') s.flags[v] = true;
    else if (k === 'ending') s.ending = v;
    else if (k === 'hostAll') { for (const r of Object.values(s.rivals)) if (!r.out) r.host = clamp(r.host + v, 0, 100); }
    else if (k.startsWith('host_')) { const r = s.rivals[k.slice(5)]; if (r && !r.out) r.host = clamp(r.host + v, 0, 100); }
    else s.stats[k] = clamp(s.stats[k] + v, 0, STAT_CAP[k] || 100);
  }
}

// Start of the career phase. `stats` and `money` come from Chapter 1 (src/career/start.js).
export function newGame({ name, stats, money, hard }) {
  const s = {
    v: 2, name, hard: !!hard, turn: 1, ap: AP_PER_TURN, rank: 0,
    stats: { ...stats }, money,
    evidence: 0, shield: 0, song: null, rivals: {}, flags: {}, seen: [], log: [],
    pending: [{ type: 'intro' }], ending: null,
  };
  for (const r of RIVALS) s.rivals[r.id] = { host: r.host, out: false };
  addLog(s, 'log.start');
  return s;
}

export function meets(s, req) {
  for (const [k, v] of Object.entries(req)) {
    if (k === 'flag') { if (!s.flags[v]) return false; }
    else if (k === 'money') { if (s.money < v) return false; }
    else if (k === 'evidence') { if (s.evidence < v) return false; }
    else if (s.stats[k] < v) return false;
  }
  return true;
}

// null when allowed, else [reasonKey, params]
export function blocked(s, a) {
  if (s.ending || s.pending.length) return ['need.wait'];
  if (s.ap <= 0) return ['need.ap'];
  if (a.cost && s.money < a.cost) return ['need.money', { n: a.cost }];
  return a.can ? a.can(s) : null;
}

// `mult` is set when the player played the action's mini-game: it scales the gains and replaces the lucky "great" roll.
export function doAction(s, id, rng = Math.random, mult = 0) {
  const a = ACTIONS.find(x => x.id === id);
  if (!a || blocked(s, a)) return false;
  s.ap--;
  if (a.cost) s.money -= a.cost;
  const res = a.run(s, rng);
  const great = !res.v && hasVariant(id, 'g') && (mult ? mult >= 1.5 : rng() < GREAT_CHANCE);
  const x = mult || (great ? 1.5 : 1);
  if (x !== 1) {
    for (const k of GREAT_KEYS) if (res.d[k] > 0) res.d[k] = Math.round(res.d[k] * x);
    if (res.p) for (const k of ['n', 'm']) if (res.p[k] > 0) res.p[k] = Math.round(res.p[k] * x);
  }
  apply(s, res.d);
  const logKey = 'actlog.' + id + (res.v ? '.' + res.v : '');
  addLog(s, logKey, res.p);
  const shown = { ...res.d };
  if (a.cost) shown.money = (shown.money || 0) - a.cost;
  talk(s, SPEAKER_VARIANT[id + '.' + res.v] || SPEAKER[id], pickLine(id, great ? 'g' : res.v || 'n', rng), shown, { sub: logKey, p: res.p, great });
  return true;
}

function end(s, id) {
  s.ending = id;
  s.pending = [{ type: 'ending', id }];
  addLog(s, 'log.ending', { end: '@end.' + id + '.title' });
}

function finalEnding(s) {
  const f = s.flags, fr = s.rivals.friend;
  if (f.ownLabel && s.rank >= 5) return 'label';
  if (f.fake2 && !f.clean && s.rank >= 5) return 'hollow';   // a career held up by bought numbers
  if (s.rank >= 8) return 'legend';
  if (f.global && s.rank >= 6) return 'global';
  if (s.rank === 7) return 'national';
  if (f.whistle && s.rank >= 3) return 'whistle';            // exposed the stream or rumour trade
  if (f.producer && s.rank >= 4) return 'producer';
  if (f.actor && s.rank >= 4) return 'actor';
  if (f.musical && s.rank >= 3) return 'musical';
  if (f.mc && s.rank >= 3) return 'mc';
  if (f.reunion && s.rank >= 3 && s.rank <= 5) return 'reunion';
  if (s.rank === 6) return 'top';
  if (s.rank === 5) return 'center';
  if (f.duo && !fr.out && fr.host < 30 && s.rank >= 3) return 'duo';
  if (s.rank >= 3) return 'steady';
  return 'obscure';
}

function failEnding(s) {
  const st = s.stats;
  if (st.health <= 0) return 'collapse';
  if (st.heat >= 100) return 'scandal';
  if (st.trust <= 0) return 'shelved';
  if (s.rank >= DEBUT_RANK && st.pop <= 0) return 'faded';
  return null;
}

export function endTurn(s, rng = Math.random) {
  if (s.ending || s.pending.length) return;
  const st = s.stats;
  const debuted = s.rank >= DEBUT_RANK;

  for (const R of RIVALS) {
    const r = s.rivals[R.id];
    if (r.out) continue;
    if (r.host >= 50) {
      const ch = (r.host - 30) / 100 * (1 - st.savvy / 200) * (s.hard ? 1.3 : 1);
      if (rng() < ch) {
        if (s.shield > 0) {
          addLog(s, 'scheme.blocked', { who: who(R.id) });
          talk(s, 'pr', pickLine('blocked', 'n', rng), {}, { sub: 'scheme.blocked', p: { who: who(R.id) } });
        } else {
          const type = Object.keys(SCHEMES)[ri(rng, 0, 2)];
          apply(s, SCHEMES[type]);
          addLog(s, 'scheme.' + type, { who: who(R.id) });
          talk(s, R.id, pickLine('taunt', R.id, rng), SCHEMES[type], { sub: 'scheme.' + type, p: { who: who(R.id) }, bad: true });
        }
      }
    } else if (R.id === 'friend' && r.host < 25 && rng() < 0.15) {
      apply(s, { pop: 3, health: 3 });
      addLog(s, 'friend.help', { who: who(R.id) });
      talk(s, 'friend', pickLine('friendhelp', 'n', rng), { pop: 3, health: 3 }, { sub: 'friend.help', p: { who: who(R.id) } });
    }
  }
  apply(s, { host_queen: s.rank >= 3 ? 3 : 1, host_ace: debuted ? 3 : 2, host_friend: s.rank >= 4 ? 2 : 0,
    host_reporter: st.heat >= 40 ? 4 : -1, host_junior: s.rank >= 4 ? 3 : 0 });

  apply(s, { heat: -1 });
  if (debuted) apply(s, { pop: -(s.rank - 1 + (s.hard ? 1 : 0)), trust: s.flags.ownLabel ? 0 : -1 });
  if (st.health < 20) { apply(s, { pop: -3 }); addLog(s, 'warn.health'); }
  s.money += INCOME[s.rank];
  if (s.shield > 0) s.shield--;

  const fail = failEnding(s);
  if (fail) return end(s, fail);

  const nx = RANKS[s.rank + 1];
  if (nx && meets(s, nx)) {
    s.rank++;
    addLog(s, 'log.rankup', { rank: '@rank.' + s.rank });
    s.pending.push({ type: 'rank', rank: s.rank });
  }

  if (s.turn === DEBUT_DEADLINE && s.rank < DEBUT_RANK) return end(s, 'never_debut');
  if (s.turn === TOTAL_TURNS) return end(s, finalEnding(s));

  s.turn++;
  s.ap = AP_PER_TURN;

  if (s.turn === RENEWAL_TURN) {
    if (st.trust < 20 && st.pop < 50) return end(s, 'dropped');
    if (s.song) {
      const rq = s.rivals.ace.out ? 35 : 40 + RENEWAL_TURN - 1;
      const win = s.song.q >= rq;
      if (win) apply(s, { flag: 'titleTrack', pop: 15 });
      addLog(s, win ? 'contest.win' : 'contest.lose', { q: s.song.q, rq });
      s.pending.push({ type: 'contest', win, q: s.song.q, rq });
    } else addLog(s, 'contest.none');
    s.pending.push({ type: 'event', id: 'renewal' });
  } else if (s.turn % EVENT_EVERY === 0) {
    const pool = EVENTS.filter(e => !e.special && !s.seen.includes(e.id) && e.cond(s));
    if (pool.length) {
      const story = pool.filter(e => e.line);   // storyline parts that are due go first, most of the time
      const from = story.length && rng() < STORY_CHANCE ? story : pool;
      const e = from[ri(rng, 0, from.length - 1)];
      s.seen.push(e.id);
      s.pending.push({ type: 'event', id: e.id });
    }
  }
}

export function choiceOpen(s, c) { return !c.req || meets(s, c.req); }

export function chooseEvent(s, i, rng = Math.random) {
  const head = s.pending[0];
  if (!head || head.type !== 'event') return;
  const ev = EVENTS.find(e => e.id === head.id);
  const c = ev.choices[i];
  if (!c || !choiceOpen(s, c)) return;
  let ok = true;
  if (c.check) {
    const [k, min] = c.check;
    ok = k === 'money' ? s.money >= min : s.stats[k] + ri(rng, -8, 8) >= min;
  }
  const d = ok ? c.ok : c.fail;
  const key = 'ev.' + ev.id + '.c' + i + '.' + (ok ? 'ok' : 'fail');
  apply(s, d);
  addLog(s, key);
  s.pending[0] = { type: 'result', k: key, d, ok };
  if (s.ending) { end(s, s.ending); return ok; }
  const fail = failEnding(s);
  if (fail) { s.ending = fail; s.pending.push({ type: 'ending', id: fail }); addLog(s, 'log.ending', { end: '@end.' + fail + '.title' }); }
  return ok; // whether the check passed (undefined: the choice was not open)
}

export function dismiss(s) {
  const h = s.pending[0];
  if (h && h.type !== 'event' && h.type !== 'ending') s.pending.shift();
}
