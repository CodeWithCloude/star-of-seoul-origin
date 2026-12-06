// How Chapter 1 carries into the career phase: the evaluation result and the five days set the starting values.
import { BASE } from './data/core.js';
import { newGame } from './engine.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const BOND_MIN = 2;
export const RESULT_START = {
  center: { pop: 16, trust: 30 },
  member: { pop: 12, trust: 20 },
  trainee: { pop: 8, trust: 12 },
};

export function careerFrom(g, result) {
  const b = g.bond;
  const stats = { ...BASE, ...RESULT_START[result],
    skill: clamp(14 + Math.round((g.stats.dance + g.stats.vocal) / 5), 14, 34),
    visual: clamp(18 + Math.round(g.stats.charm / 4), 18, 30),
    image: clamp(12 + b.jiwoo + b.yuna + b.doha, 12, 30),
    health: clamp(60 + Math.round(g.energy * 0.3), 60, 90) };
  const s = newGame({ name: g.name, stats, money: clamp(20 + Math.round(g.money / 500), 20, 120) });
  // closeness from Chapter 1 opens extra choices in the 'old' storyline (packs/bonds.js)
  if (b.jiwoo >= BOND_MIN) s.flags.bondJiwoo = true;
  if (b.yuna >= BOND_MIN) s.flags.bondYuna = true;
  if (b.doha >= BOND_MIN) s.flags.bondDoha = true;
  return s;
}

// Starting at the career phase without playing Chapter 1 (open after Chapter 1 was finished once).
export const careerFresh = name => newGame({ name, stats: { ...BASE, ...RESULT_START.member }, money: 40 });
