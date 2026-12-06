// Career cards in visual-novel form: a full picture behind, a text box in front.
// One card per entry of s.pending (intro, talk, rank, contest, event, result).
import { t, num, signed } from '../i18n.js';
import { bgHtml } from '../art.js';
import { RIVALS, TOTAL_TURNS } from './data/core.js';
import { EVENTS } from './data/events.js';
import { choiceOpen } from './engine.js';
import { icon } from '../icons.js';

const pic = f => `<img class="bgimg" src="assets/img/${f}.webp" alt="">`;
export const evPic = id => 'ev-' + id.replace(/_/g, '');
export const endPic = id => 'end-' + id.replace(/_/g, '');
const nl = s => s.split('\n\n').map(p => `<p>${p}</p>`).join('');
const isRival = id => RIVALS.some(r => r.id === id);

export const turnInfo = s => t('ui.turnInfo', {
  y: num(Math.floor((s.turn - 1) / 4) + 1), season: '@season.' + ((s.turn - 1) % 4), t: num(s.turn), max: num(TOTAL_TURNS) });

export const reqText = req => Object.entries(req).map(([k, v]) =>
  (k === 'flag' ? t('ui.reqFlag.' + v) : `${t('stat.' + k)} ${num(v)}+`)).join(' · ');

export function deltaList(d) {
  const out = [];
  for (const [k, v] of Object.entries(d)) {
    if (k === 'flag' || k === 'ending' || !v) continue;
    const label = k.startsWith('host_') ? t('stat.host', { who: '@rival.' + k.slice(5) + '.name' }) : t('stat.' + k);
    const bad = k === 'heat' || k.startsWith('host') ? v > 0 : v < 0;
    out.push(`<span class="chg ${bad ? 'bad' : ''}">${label} ${signed(v)}</span>`);
  }
  return out.join('');
}

// Chance tier for a choice that tests a stat (the roll is stat ±8).
function odds(s, c) {
  const [k, min] = c.check;
  const have = k === 'money' ? s.money : s.stats[k];
  const p = k === 'money' ? +(have >= min) : Math.max(0, Math.min(17, 9 - (min - have))) / 17;
  const tier = p >= 1 ? 'sure' : p >= 0.65 ? 'high' : p >= 0.35 ? 'mid' : p > 0 ? 'low' : 'none';
  return `<small class="odds o-${tier}">${icon('dice')} ${t('ui.checks', { stat: '@stat.' + k, have: num(have), min: num(min) })} · ${t('ui.odds.' + tier)}</small>`;
}

// The choice buttons of an event, with odds and locks (also used by the conversation scenes).
export const optsHtml = (s, id) => EVENTS.find(e => e.id === id).choices.map((c, i) => {
  const open = choiceOpen(s, c);
  return `<button class="opt" data-choose="${i}" ${open ? '' : 'disabled'}><b>${'ABC'[i]}</b><span>${t(`ev.${id}.c${i}`)}
    ${open ? (c.check ? odds(s, c) : '') : `<small class="odds o-none">${icon('lock')} ${t('ui.need', { req: reqText(c.req) })}</small>`}</span></button>`;
}).join('');

const next = label => `<button class="btn primary" data-cr="next">${label} ${icon('play')}</button>`;
const frame = (bg, cls, inner) => `<div class="cv"><div class="cvbg">${bg}</div><div class="cvbox ${cls}">${inner}</div></div>`;

// `bg` is the backdrop id of the place the player is at (used by talk cards).
export function cardHtml(s, h, bg) {
  if (h.type === 'talk') {
    const rival = isRival(h.who);
    const name = h.who === 'me' ? s.name : t(rival ? `rival.${h.who}.name` : 'npc.' + h.who);
    const face = h.who === 'me' ? '<div class="cvpic mepic" style="background-image:url(assets/img/ch-me.webp)"></div>'
      : `<img class="cvpic" src="assets/img/${rival ? 'rv-' : 'npc-'}${h.who}.webp" alt="">`;
    return frame(bgHtml(h.bad ? 'corridor' : bg), `talk ${h.bad ? 'bad' : ''} ${h.great ? 'great' : ''}`, `${face}
      <span class="who">${name}</span>${h.great ? `<span class="tag gold">${icon('star')} ${t('ui.great')}</span>` : ''}
      ${h.mult ? `<span class="tag">${icon('pad')} ${t('cr.bonus', { n: num(h.mult) })}</span>` : ''}
      <p class="quote">“${t(h.k)}”</p>${h.sub ? `<p class="sub">${t(h.sub, h.p)}</p>` : ''}
      <div class="deltas">${deltaList(h.d)}</div>${h.note ? `<p class="note">${icon('warn')} ${t(h.note)}</p>` : ''}${next(t('ui.next'))}`);
  }
  if (h.type === 'intro') return frame(pic('cr-intro'), '', `<h3>${t('modal.intro.title')}</h3>${nl(t('modal.intro.body'))}${next(t('modal.intro.btn'))}`);
  if (h.type === 'rank') return frame(bgHtml('hall'), 'rank', `<div class="emblem"><span>${icon('star')}</span><b>${num(h.rank + 1)}</b></div>
    <span class="tag gold">${t('ui.rankUp')}</span><h3>${t('rank.' + h.rank)}</h3>${nl(t('modal.rank.body', { rank: '@rank.' + h.rank }))}${next(t('ui.ok'))}`);
  if (h.type === 'contest') return frame(bgHtml('agency'), h.win ? 'great' : 'bad',
    `<h3>${t('modal.contest.title')}</h3>${nl(t(h.win ? 'modal.contest.win' : 'modal.contest.lose', { q: num(h.q), rq: num(h.rq) }))}${next(t('ui.ok'))}`);
  if (h.type === 'event') return frame(pic(evPic(h.id)), 'event', `<h3>${t(`ev.${h.id}.title`)}</h3>${nl(t(`ev.${h.id}.body`))}<div class="cvopts">${optsHtml(s, h.id)}</div>`);
  if (h.type === 'result') {
    const id = h.k.split('.')[1];
    const ev = EVENTS.find(e => e.id === id);
    const ch = ev.choices[+h.k.match(/\.c(\d)\./)[1]];
    const tag = ch.check ? `<span class="tag ${h.ok ? 'gold' : 'warn'}">${t(h.ok ? 'ui.result.ok' : 'ui.result.fail')}</span>` : '';
    return frame(pic(evPic(id)), h.ok ? '' : 'bad', `${tag}<h3>${t(`ev.${id}.title`)}</h3>${nl(t(h.k))}<div class="deltas">${deltaList(h.d)}</div>${next(t('ui.ok'))}`);
  }
  return '';
}
