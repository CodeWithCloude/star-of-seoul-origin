// Conversation scenes for career events (played by ../../scene.js before the event's result card). Recipe: systems/story.md.
// One scene file per event pack, so each file has one writer. An event without a scene shows as a plain card.
// Written step: [who, thai, english, { look, as: [thai, english] }] · { ask: [[thai, english, { goto }]] } · { label } · { goto } · { pick: true } · { end: true }.
// who: '' narration · 'me' (look = a ch-me-<look> picture) · a key of SPEAKERS · `as` replaces the name tag (for 'other').
// `ask` only changes what is said next; stats and flags change at `pick`, which shows the event's own choices (events.js / packs/*.js).
// After choice N the scene jumps to label r<N>, or r<N>f when its check failed.
import core from './core.js';
import trainee from './trainee.js';
import rookie from './rookie.js';
import fame from './fame.js';
import people from './people.js';
import under from './under.js';
import bonds from './bonds.js';
import shady from './shady.js';

const face = (file, name) => ({ face: file, name });
// spr: stands as a sprite ch-<id>[-look].webp (name row c.<id>, colour in data/cast.js) · face: one portrait in the text box + name row.
export const SPEAKERS = {
  gu: { spr: true }, nari: { spr: true }, danbi: { spr: true }, sol: { spr: true },
  jiwoo: { spr: true }, yuna: { spr: true }, doha: { spr: true }, kang: { spr: true }, oh: { spr: true }, baek: { spr: true }, boss: { spr: true },
  ...Object.fromEntries(['queen', 'ace', 'friend', 'reporter', 'junior'].map(id => [id, face('rv-' + id, `rival.${id}.name`)])),
  ...Object.fromEntries(['ceo', 'coach', 'fan', 'manager', 'pr', 'producer', 'staff', 'stylist'].map(id => [id, face('npc-' + id, 'npc.' + id)])),
  other: { name: 'cs.other' }, // a passing person with no picture; give the name tag with `as`
};

export const SCENES = {};
export const SCENE_TEXT = {}; // rows [Thai, English]: cs.<event>.<step> · cs.<event>.<step>.as · cs.<event>.<step>.a<option>
for (const [id, steps] of Object.entries({ ...core, ...trainee, ...rookie, ...fame, ...people, ...under, ...bonds, ...shady })) {
  SCENES[id] = steps.map((s, i) => {
    const k = `cs.${id}.${i}`;
    if (Array.isArray(s)) {
      SCENE_TEXT[k] = [s[1], s[2]];
      if (s[3]?.as) SCENE_TEXT[k + '.as'] = s[3].as;
      return { who: s[0], line: k, look: s[3]?.look, as: s[3]?.as && k + '.as' };
    }
    if (s.ask) return { ask: s.ask.map((o, j) => { SCENE_TEXT[`${k}.a${j}`] = [o[0], o[1]]; return { key: `${k}.a${j}`, goto: o[2].goto }; }) };
    return s;
  });
}
