// Shared frame for mini-games: intro card, play, result card (grade, gains).
// A game module exports play(area, cfg, finish(pct)) and grade(pct) giving 0..3 (C B A S).
// Testing: set window.SOS.auto = true and the games play themselves.
import { t } from '../i18n.js';
import { music, sfx } from '../audio.js';
import * as rhythm from './rhythm.js';
import * as pitch from './pitch.js';
import * as memory from './memory.js';

const GAMES = { rhythm, pitch, memory };
export const LETTER = ['C', 'B', 'A', 'S'];

// apply(grade, pct) stores the result and returns chips html; done() continues the story.
export function runGame(host, cfg, apply, done) {
  const G = GAMES[cfg.game];
  host.hidden = false;
  host.innerHTML = `<div class="gcard"><small>${t('g.diff.' + cfg.diff)}</small><h2>${t(`g.${cfg.game}.title`)}</h2>${cfg.label ? `<p class="gsong">${cfg.label}</p>` : ''}
    <p>${t(`g.${cfg.game}.how`)}</p><button class="btn primary" id="gstart">${t('g.start')}</button></div>`;
  host.querySelector('#gstart').onclick = () => {
    music.unlock(); music.hold(true);
    host.innerHTML = '<div class="garea"></div>';
    G.play(host.firstChild, cfg, pct => {
      music.hold(false);
      const grade = G.grade(pct), chips = apply(grade, pct);
      sfx(grade >= 2 ? 'ok' : 'tap');
      host.innerHTML = `<div class="gcard result g${grade}"><div class="letter">${LETTER[grade]}</div><h2>${t('grade.' + grade)}</h2>
        <p>${t('g.acc', { n: pct })}</p><p class="gains">${chips}</p><button class="btn primary" id="gdone">${t('g.continue')}</button></div>`;
      host.querySelector('#gdone').onclick = () => { host.hidden = true; host.innerHTML = ''; done(); };
    });
  };
}
