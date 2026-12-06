// Reading conveniences shared by the Chapter 1 scenes (vn.js) and the career conversation scenes (career/scene.js):
// text speed, typewriter reveal, seen lines (kept across all saves), skip read text, auto-forward, backlog.
import { t } from './i18n.js';
import { icon } from './icons.js';
import * as store from './store.js';

export const SPEEDS = { slow: 22, normal: 45, fast: 90, instant: 0 }; // characters per second (0 = whole line at once)
const set = { speed: 'normal', ...store.loadReader() };
export const getSpeed = () => (set.speed in SPEEDS ? set.speed : 'normal');
export const setSpeed = k => { set.speed = k; store.saveReader(set); };

const seen = new Set(store.loadSeen());
let dirty = 0;
export const wasSeen = k => seen.has(k);
export function markSeen(k) {
  if (seen.has(k)) return;
  seen.add(k);
  if (++dirty >= 8) flushSeen(); // write in small batches
}
export function flushSeen() { if (dirty) { dirty = 0; store.saveSeen([...seen]); } }

// Backlog: the last lines read in this sitting.
const LOG_MAX = 150;
const log = [];
export function logLine(who, text, color) { log.push({ who, text, color }); if (log.length > LOG_MAX) log.shift(); }
export const logHtml = () => `<div class="overlay" data-rd="closelog"><div class="sheet logbox" role="dialog" aria-label="${t('rd.log')}">
  <header><h3>${icon('log')} ${t('rd.log')}</h3><button class="iconbtn" data-rd="closelog" aria-label="${t('rd.close')}">${icon('close')}</button></header>
  <div class="loglist">${log.length ? log.map(l => `<p>${l.who ? `<b style="color:${l.color || 'var(--pink)'}">${l.who}</b>` : ''}<span class="${l.who ? '' : 'narr'}">${l.text}</span></p>`).join('') : `<p class="muted">${t('rd.log.empty')}</p>`}</div></div></div>`;

// The three reading buttons shown beside the text box.
export const barHtml = () => `<div class="rdbar">
  <button data-rd="log" aria-label="${t('rd.log')}">${icon('log')}<span>${t('rd.log')}</span></button>
  <button data-rd="auto" aria-label="${t('rd.auto')}">${icon('auto')}<span>${t('rd.auto')}</span></button>
  <button data-rd="skip" aria-label="${t('rd.skip')}">${icon('skip')}<span>${t('rd.skip')}</span></button></div>`;

// Reveal `text` in `el` without re-wrapping: the whole line is laid out at once and the unread part is only hidden.
// Returns { finish() }; `done` runs once when the line is fully shown.
export function typeLine(el, text, done, instant) {
  const chars = [...text], cps = instant ? 0 : SPEEDS[getSpeed()];
  const shown = document.createElement('span'), rest = document.createElement('span');
  rest.className = 'unread';
  el.replaceChildren(shown, rest);
  let n = 0, timer = null, over = false;
  const paint = () => { shown.textContent = chars.slice(0, n).join(''); rest.textContent = chars.slice(n).join(''); };
  const finish = () => { if (over) return; over = true; clearInterval(timer); n = chars.length; paint(); done(); };
  if (!cps) { finish(); return { finish }; }
  paint();
  const step = Math.max(1, Math.round(cps / 30));
  timer = setInterval(() => { n = Math.min(chars.length, n + step); paint(); if (n >= chars.length) finish(); }, 1000 * step / cps);
  return { finish, stop: () => { over = true; clearInterval(timer); } };
}

export const autoDelay = text => 900 + [...text].length * 45; // ms to wait after a line before moving on by itself

// One reading session for a player. The player calls line(...) for each line and gives `next` to move on.
// host: the element holding .rdbar; next(): go to the following step.
export function makeReader(host, next) {
  let auto = false, skip = false, cur = null, wait = null;
  const paintBar = () => {
    host.querySelector('[data-rd=auto]')?.classList.toggle('on', auto);
    host.querySelector('[data-rd=skip]')?.classList.toggle('on', skip);
  };
  const clearWait = () => { clearTimeout(wait); wait = null; };
  const api = {
    // Show one line. key: stable id of the line; el: text element; onShown: called when fully revealed.
    line(key, el, who, text, color, onShown) {
      clearWait(); cur?.stop?.();
      const read = wasSeen(key);
      if (skip && !read) { skip = false; paintBar(); } // skip stops at the first unread line
      const typing = typeLine(el, text, () => {
        markSeen(key); logLine(who, text, color); onShown();
        if (skip) wait = setTimeout(next, 60);
        else if (auto) wait = setTimeout(next, autoDelay(text));
      }, skip);
      cur = typing;
      return typing;
    },
    typing: () => cur,
    // Stop auto and skip (a choice appeared, or the player touched the screen). Returns true if something was running.
    halt() { const was = auto || skip; auto = skip = false; clearWait(); paintBar(); return was; },
    toggle(kind, lineDone) {
      if (kind === 'auto') { auto = !auto; skip = false; } else { skip = !skip; auto = false; }
      clearWait(); paintBar();
      if ((auto || skip) && lineDone) wait = setTimeout(next, skip ? 60 : 500);
    },
    stop() { clearWait(); cur?.stop?.(); flushSeen(); },
  };
  return api;
}
