// Rules: the run's state, stat changes, which places are open, evaluation result. No screen code.
export const DAYS = 5;        // day 5 is evaluation day
export const SLOTS = 2;       // afternoon, evening
export const NIGHT_REST = 15; // energy back after each night
export const PASS = { center: 68, member: 46 };

export const newGame = name => ({
  v: 1, name, day: 1, slot: 0,
  stats: { dance: 8, vocal: 8, charm: 8 }, energy: 70, money: 5000,
  bond: { jiwoo: 0, yuna: 0, doha: 0 },
  flags: {}, visits: {}, last: null, ending: null,
  screen: 'vn', at: { scene: 'prologue', i: 0, bg: null, spr: null },
});

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Apply { dance: 2, energy: -20, money: 3000, jiwoo: 1 } and return what really changed: [{ k, d }].
export function applyFx(g, fx) {
  const out = [];
  for (const [k, v] of Object.entries(fx)) {
    if (!v) continue;
    let before, after;
    if (k in g.stats) { before = g.stats[k]; after = g.stats[k] = clamp(before + v, 0, 99); }
    else if (k === 'energy') { before = g.energy; after = g.energy = clamp(before + v, 0, 100); }
    else if (k === 'money') { before = g.money; after = g.money = Math.max(0, before + v); }
    else if (k in g.bond) { before = g.bond[k]; after = g.bond[k] = clamp(before + v, 0, 9); }
    else continue;
    if (after !== before) out.push({ k, d: after - before });
  }
  return out;
}

// Is a place open right now? Returns { open, why, n } — `why` is a text key suffix under "why.".
export function placeState(g, p) {
  if (g.day >= DAYS) return p.evalOnly ? { open: true } : { open: false, why: 'eval' };
  if (p.evalOnly) return { open: false, why: 'notyet', n: DAYS };
  if (p.fromDay && g.day < p.fromDay) return { open: false, why: 'day', n: p.fromDay };
  if (!p.slots.includes(g.slot)) return { open: false, why: 'slot' + p.slots[0] };
  if (p.energy && g.energy < p.energy) return { open: false, why: 'energy', n: p.energy };
  return { open: true };
}

export const GRADE_BONUS = [0, 8, 16, 24];
export const evalScore = g => g.stats.dance + g.stats.vocal + g.stats.charm + GRADE_BONUS[g.last?.grade ?? 0];
export const evalResult = g => { const s = evalScore(g); return s >= PASS.center ? 'center' : s >= PASS.member ? 'member' : 'trainee'; };
