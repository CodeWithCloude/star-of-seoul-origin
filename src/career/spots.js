// Career phase: which actions happen at which map place, the backdrop shown there, and the mini-game an action offers.
// Place ids and positions come from src/data/places.js.
export const SPOTS = {
  hall: { acts: ['stage', 'fanmeet', 'ceo', 'pr'], bg: 'hall' },
  vocal: { acts: ['write', 'study'], bg: 'vocal' },
  studio: { acts: ['train', 'gym'], bg: 'studio' },
  dorm: { acts: ['rest', 'sns', 'live'], bg: 'dormDay' },
  store: { acts: ['treat', 'gift'], bg: 'store' },
  street: { acts: ['style', 'job', 'collab'], bg: 'street' },
  river: { acts: ['probe', 'expose'], bg: 'river' },
};

// Playing the mini-game is optional. The grade (C B A S) scales the action's gains by GAME_MULT.
export const ACT_GAME = {
  train: { game: 'rhythm', secs: 30 }, // the player picks the song (songs.js)
  stage: { game: 'rhythm', secs: 34 },
  write: { game: 'pitch' },
  treat: { game: 'memory' },
};
export const GAME_MULT = [0.8, 1, 1.25, 1.5];
export const HARD_FROM_RANK = 3; // mini-games switch to the hard level from this rank
