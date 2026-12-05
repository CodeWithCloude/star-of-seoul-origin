// Builds scenes and their text from the story files.
// A scene is a list of steps:
//   [who, thai, english, { if }]   a line. who: '' narration · 'me' player · a CAST id
//   { bg, bgm }                    change background (id or g => id) / music mood
//   { choice: [[thai, english, { goto, fx, set, cost, tag }], ...] }
//   { label } · { goto, if } · { fx, set, if }
//   { game, song, secs, diff, gain, hard }   mini-game; gain = stat: [C, B, A, S]; level from flags.diff
//   { end: 'map' | 'slot' | 'day' | 'ending' }
// Text keys are made from the scene id and step number: s.<scene>.<n> and s.<scene>.<n>.c<choice>.
import prologue from './prologue.js';
import places from './places.js';
import nights from './nights.js';
import finale from './finale.js';

const RAW = { ...prologue, ...places, ...nights, ...finale };
export const SCENES = {};
export const STORY_TEXT = {};

for (const [id, steps] of Object.entries(RAW)) {
  SCENES[id] = steps.map((s, i) => {
    if (Array.isArray(s)) {
      const [who, th, en, opt] = s, key = `s.${id}.${i}`;
      STORY_TEXT[key] = [th, en];
      return { line: key, who, ...(opt || {}) };
    }
    if (s.choice) return { ...s, choice: s.choice.map(([th, en, o], j) => {
      const key = `s.${id}.${i}.c${j}`;
      STORY_TEXT[key] = [th, en];
      return { key, ...(o || {}) };
    }) };
    return s;
  });
}
