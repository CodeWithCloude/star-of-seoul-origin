// Career-phase tables: ranks, rivals, income. Text lives in src/lang/career.js.
export const TOTAL_TURNS = 48;
export const DEBUT_DEADLINE = 12;
export const RENEWAL_TURN = 25;
export const EVENT_EVERY = 2;
export const STATS = ['pop', 'image', 'visual', 'skill', 'savvy', 'trust', 'health', 'heat'];
export const STAT_CAP = { pop: 150 };

export const BASE = { pop: 10, image: 15, visual: 22, skill: 20, savvy: 14, trust: 15, health: 80, heat: 0 };

// Requirement to reach each rank (index = rank).
export const RANKS = [
  {},
  { pop: 15 },
  { pop: 25, skill: 30 },
  { pop: 40, image: 15 },
  { pop: 55, image: 25 },
  { pop: 70, image: 35 },
  { pop: 85, image: 45 },
  { pop: 100, image: 60 },
  { pop: 120, image: 75, flag: 'titleTrack' },
];
export const DEBUT_RANK = 2;
export const INCOME = [0, 0, 10, 20, 30, 45, 60, 80, 100];

export const RIVALS = [
  { id: 'queen', icon: 'crown', host: 20 },
  { id: 'ace', icon: 'fire', host: 35 },
  { id: 'friend', icon: 'trust', host: 5 },
  { id: 'reporter', icon: 'news', host: 10 },
  { id: 'junior', icon: 'sprout', host: 0, fromRank: 4 },
];
export const SCHEMES = {
  rumor: { image: -6, heat: 8 },
  sabotage: { health: -10 },
  steal: { pop: -6 },
};
