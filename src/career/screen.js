// Career phase on the city map: each place holds a few actions, two actions per season, then "End season".
// Places with something to do glow; the rest are grey with a lock. Cards (cards.js) show what happened.
import { PLACES } from '../data/places.js';
import { t, num } from '../i18n.js';
import { mapHtml } from '../art.js';
import { music, sfx } from '../audio.js';
import { runGame } from '../games/shell.js';
import { ACTIONS } from './data/actions.js';
import { STATS, TOTAL_TURNS, DEBUT_RANK, DEBUT_DEADLINE, RENEWAL_TURN } from './data/core.js';
import { AP_PER_TURN, blocked, doAction, endTurn, chooseEvent, dismiss } from './engine.js';
import { SPOTS, ACT_GAME, GAME_MULT, HARD_FROM_RANK } from './spots.js';
import { cardHtml, turnInfo } from './cards.js';
import { panelHtml, danger } from './panel.js';

const SEASON_ICON = ['🌸', '☀️', '🍂', '❄️'];
const act = id => ACTIONS.find(a => a.id === id);

export function mountCareer(app, g, api) {
  const s = g.career;
  let sel = null, panel = false, bg = g.crBg || 'agency', busy = false;
  const open = p => SPOTS[p.id].acts.some(id => !blocked(s, act(id)));

  const hud = () => `<div class="hud">
    <span class="chip day">★ ${t('rank.' + s.rank)}</span><span class="chip money">💰 ${num(s.money)}</span>
    <span class="chip ap">${'<u class="on"></u>'.repeat(s.ap)}${'<u></u>'.repeat(AP_PER_TURN - s.ap)} ${t('ui.ap', { n: num(s.ap) })}</span>
    ${STATS.map(k => `<span class="chip ${danger(s, k) ? 'danger' : ''}"><i>${t('stat.' + k)}</i><b>${num(s.stats[k])}</b></span>`).join('')}
    <button class="chip more" data-cr="panel">📋 ${t('cr.status')}</button></div>`;
  const mark = (turn, key) => `<u style="left:${(turn - 1) / (TOTAL_TURNS - 1) * 100}%" title="${t(key)}"></u>`;
  const timeline = () => `<div class="timeline"><i style="width:${(s.turn - 1) / (TOTAL_TURNS - 1) * 100}%"></i>
    ${s.rank < DEBUT_RANK ? mark(DEBUT_DEADLINE, 'ui.mark.debut') : ''}${s.turn < RENEWAL_TURN ? mark(RENEWAL_TURN, 'ui.mark.renew') : ''}</div>`;

  const pins = () => PLACES.map(p => {
    const o = open(p);
    return `<button class="pin ${o ? 'open' : 'shut'} ${sel === p.id ? 'sel' : ''}" style="left:${p.x}%;top:${p.y}%" data-p="${p.id}" aria-disabled="${!o}">
      <span class="dot">${p.icon}${o ? '' : '<i>🔒</i>'}</span><span class="nm">${t(`pl.${p.id}.name`)}</span></button>`;
  }).join('');

  const actBtn = id => {
    const a = act(id), b = blocked(s, a);
    const why = b && b[0] !== 'need.wait' ? t(b[0], b[1] && { n: num(b[1].n) }) : '';
    return `<div class="cact ${b ? 'shut' : 'open'}"><button class="do" data-do="${id}" ${b ? 'disabled' : ''}><span class="ico">${a.icon}</span>
      <span class="txt"><b>${t(`act.${id}.name`)}</b><small class="${why ? 'why' : ''}">${why ? '🔒 ' + why : t(`act.${id}.hint`, a.h)}</small></span>
      ${a.cost ? `<em>💰 ${num(a.cost)}</em>` : ''}</button>
      ${ACT_GAME[id] && !b ? `<button class="play" data-play="${id}" title="${t('cr.play')}">🎮<small>${t('cr.play')}</small></button>` : ''}</div>`;
  };
  const endBtn = () => `<button class="btn primary endturn ${s.ap === 0 ? 'pulse' : ''}" data-cr="end">${t('ui.endTurn')} ▶</button>`;
  const info = () => {
    const p = PLACES.find(x => x.id === sel);
    if (!p) return `<div class="crfoot"><p class="hint">${t('cr.hint')}</p>${endBtn()}</div>`;
    return `<div class="crfoot"><div class="inf ${open(p) ? 'open' : 'shut'}"><div><h3>${p.icon} ${t(`pl.${p.id}.name`)}</h3>
      <div class="cacts">${SPOTS[p.id].acts.map(actBtn).join('')}</div></div></div>${endBtn()}</div>`;
  };

  function draw() {
    const head = s.pending[0];
    if (head && head.type === 'ending') return api.careerEnd(head.id);
    const tense = s.stats.health < 30 || s.stats.heat >= 70 || (head && head.bad);
    music.setMood(tense ? 'tense' : head && head.type === 'event' ? 'calm' : 'day');
    app.innerHTML = `<div class="stage mapscr career">${api.controls()}
      <header><h2>${SEASON_ICON[(s.turn - 1) % 4]} ${turnInfo(s)}</h2>${hud()}${timeline()}</header>
      <div class="mapwrap"><div class="map">${mapHtml()}${pins()}</div></div>
      <footer id="inf">${info()}</footer>
      ${head ? cardHtml(s, head, bg) : panel ? panelHtml(s) : ''}<div class="gamehost" id="gh" hidden></div></div>`;
  }
  draw();

  function perform(id, mult) {
    if (!doAction(s, id, Math.random, mult)) return;
    if (mult && s.pending[0]) s.pending[0].mult = mult;
    api.save(); draw();
  }

  const onClick = e => {
    if (busy) return;
    const el = e.target.closest('[data-cr],[data-do],[data-play],[data-choose],.pin');
    if (!el) return;
    const d = el.dataset;
    if (d.cr === 'next') { sfx('tap'); dismiss(s); }
    else if (d.cr === 'panel') { sfx('tap'); panel = true; }
    else if (d.cr === 'close') { sfx('tap'); panel = false; }
    else if (d.cr === 'end') { sfx('ok'); sel = null; endTurn(s); }
    else if (d.choose) { sfx('tap'); chooseEvent(s, +d.choose); }
    else if (d.do) { sfx('tap'); g.crBg = bg = SPOTS[sel].bg; return perform(d.do, 0); }
    else if (d.play) {
      const id = d.play;
      if (blocked(s, act(id))) return;
      g.crBg = bg = SPOTS[sel].bg; busy = true;
      let mult = 1;
      return runGame(app.querySelector('#gh'), { ...ACT_GAME[id], diff: s.rank >= HARD_FROM_RANK ? 'hard' : 'easy' },
        grade => { mult = GAME_MULT[grade]; return `<span class="chg ${mult < 1 ? 'bad' : ''}">${t('cr.bonus', { n: num(mult) })}</span>`; },
        () => { busy = false; perform(id, mult); });
    }
    else if (el.classList.contains('pin')) { sel = d.p; sfx(open(PLACES.find(x => x.id === sel)) ? 'tap' : 'bad'); }
    api.save(); draw();
  };
  app.addEventListener('click', onClick);
  return () => app.removeEventListener('click', onClick);
}
