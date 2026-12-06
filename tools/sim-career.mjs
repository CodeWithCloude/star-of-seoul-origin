// Plays the career phase many times without the screen, to see that every ending can be reached and nothing throws.
// Run: node tools/sim-career.mjs [runs]
import { ACTIONS } from '../src/career/data/actions.js';
import { EVENTS, ENDINGS } from '../src/career/data/events.js';
import { blocked, doAction, endTurn, chooseEvent, choiceOpen, dismiss } from '../src/career/engine.js';
import { careerFresh } from '../src/career/start.js';

const runs = +process.argv[2] || 3000, seen = {}, evSeen = new Set();
const pick = a => a[Math.floor(Math.random() * a.length)];
// planned = a sensible player: rests when tired, trains until debut, then works; the other half plays at random.
function choose(s, planned) {
  const ok = ACTIONS.filter(a => !blocked(s, a));
  if (!planned) return pick(ok);
  const can = id => ok.find(a => a.id === id), st = s.stats;
  return (st.health < 40 && can('rest')) || (st.heat >= 60 && can('rest')) || (st.trust < 20 && can('ceo')) || (s.rank < 2 && st.skill < 32 && can('train'))
    || (s.rank >= 2 && can('stage')) || (st.image < 40 + s.rank * 6 && can('ceo')) || can('live') || pick(ok);
}
for (let n = 0; n < runs; n++) {
  const s = careerFresh('Sim'), planned = n % 2 === 0;
  for (let guard = 0; !s.ending && guard < 5000; guard++) {
    const h = s.pending[0];
    if (h && h.type === 'event') {
      evSeen.add(h.id);
      const ev = EVENTS.find(e => e.id === h.id);
      chooseEvent(s, pick(ev.choices.map((c, i) => i).filter(i => choiceOpen(s, ev.choices[i]))));
    } else if (h) dismiss(s);
    else if (s.ap > 0) doAction(s, choose(s, planned).id);
    else endTurn(s);
  }
  seen[s.ending] = (seen[s.ending] || 0) + 1;
}
console.log(ENDINGS.map(e => `${e} ${seen[e] || 0}`).join(' · '));
console.log(`endings reached ${ENDINGS.filter(e => seen[e]).length}/${ENDINGS.length} · events met ${evSeen.size}/${EVENTS.length} in ${runs} runs`);
