// Screens (title, name, story, map, Chapter 1 result, career, ending, ending book) and the top-right controls.
import { t, num, setLang, getLang, setVars } from './i18n.js';
import * as store from './store.js';
import { newGame, evalScore, evalResult, PASS } from './state.js';
import { music, sfx } from './audio.js';
import { mountVN } from './vn.js';
import { mountMap, hudHtml } from './map.js';
import { titleArt, ch1Art } from './art.js';
import { mountCareer } from './career/screen.js';
import { careerFrom, careerFresh } from './career/start.js';
import { turnInfo, endPic, evPic } from './career/cards.js';
import { EVENTS, ENDINGS } from './career/data/events.js';
import { SPEEDS, getSpeed, setSpeed } from './reader.js';
import { icon } from './icons.js';

const app = document.getElementById('app');
const prefs = { lang: 'en', music: true, ...store.loadPrefs() };
let g = null, screen = 'title', unmount = null, skip = false, fresh = false, menu = false, note = '', big = '';
setLang(prefs.lang);
music.setOn(prefs.music);
window.SOS = { auto: false, get g() { return g; } }; // testing handle

const esc = s => String(s).replace(/[&<>"]/g, ''); // names go into both text and markup, so drop markup characters

const api = {
  save() { store.saveGame(g); },
  go(scr) { g.screen = scr; api.save(); render(); },
  scene(id) { g.at = { scene: id, i: 0, bg: null, spr: null }; api.go('vn'); },
  ending() { g.ch1 = evalResult(g); g.at = null; prefs.ch1 = true; store.savePrefs(prefs); api.go('ch1end'); }, // end of Chapter 1
  careerEnd(id) { g.ending = id; fresh = store.addEnding(id); api.go('ending'); },
  controls: () => `<div class="ctl">
    <button class="seg" data-act="lang" aria-label="${t('ctl.lang')}"><span class="${getLang() === 'th' ? 'on' : ''}">ไทย</span><span class="${getLang() === 'en' ? 'on' : ''}">EN</span></button>
    <button data-act="music" class="${prefs.music ? '' : 'off'}" aria-label="${t('ctl.music')}">${icon('music')}</button>
    <button data-act="menu" aria-label="${t('ctl.menu')}">${icon('gear')}</button>
    ${screen === 'title' ? '' : `<button data-act="home" aria-label="${t('ctl.home')}">${icon('home')}</button>`}</div>`,
};

// One line saying where a saved run is.
const whereIs = save => (save.ending ? t('end.' + save.ending + '.title')
  : save.career ? t('title.continue.career', { rank: '@rank.' + save.career.rank, t: num(save.career.turn), name: esc(save.name) })
    : t('title.continue.at', { d: save.day, name: esc(save.name) }));

// Settings sheet over any screen: text speed, save slots (the running game itself is the autosave).
function menuHtml() {
  const inGame = screen === 'game' && g && !g.ending;
  const slots = Array.from({ length: store.SLOTS }, (_, i) => {
    const n = i + 1, v = store.loadSlot(n);
    return `<div class="slot ${v ? '' : 'empty'}"><div><b>${t('set.slot', { n: num(n) })}</b><span>${v ? whereIs(v.g) : t('set.empty')}</span>${v ? `<small>${new Date(v.when).toLocaleString(getLang() === 'th' ? 'th-TH' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</small>` : ''}</div>
      ${inGame ? `<button class="btn sm" data-act="save${n}">${icon('save')} ${t('set.save')}</button>` : ''}<button class="btn sm" data-act="load${n}" ${v ? '' : 'disabled'}>${icon('load')} ${t('set.load')}</button></div>`;
  }).join('');
  return `<div class="overlay" data-act="menuclose"><div class="sheet setbox" role="dialog" aria-label="${t('set.title')}">
    <header><h3>${icon('gear')} ${t('set.title')}</h3><button class="iconbtn" data-act="menuclose" aria-label="${t('rd.close')}">${icon('close')}</button></header>
    <h4>${icon('speed')} ${t('set.speed')}</h4>
    <div class="segrow">${Object.keys(SPEEDS).map(k => `<button data-act="speed-${k}" class="${getSpeed() === k ? 'on' : ''}">${t('set.speed.' + k)}</button>`).join('')}</div>
    <h4>${icon('save')} ${t('set.slots')}</h4><p class="muted">${t('set.auto')}</p>
    <div class="slots">${slots}</div>${note ? `<p class="toast">${icon('check')} ${note}</p>` : ''}</div></div>`;
}

// Gallery: event and ending pictures the player has met, kept across saves.
function galleryHtml() {
  const seen = new Set([...store.loadPics(), ...store.loadBook().map(endPic)]);
  const all = [...EVENTS.map(e => evPic(e.id)), ...ENDINGS.map(endPic)];
  const got = all.filter(p => seen.has(p)).length;
  return `<div class="stage title book">${titleArt()}${api.controls()}<div class="card bookbox"><h2>${icon('gallery')} ${t('gal.title')} ${num(got)}/${num(all.length)}</h2>
    <div class="ends pics">${all.map(p => (seen.has(p)
      ? `<button class="end got" data-act="pic:${p}"><img src="assets/img/${p}.webp" alt="" loading="lazy"></button>`
      : `<div class="end"><div class="q">${icon('lock')}</div></div>`)).join('')}</div>
    <button class="btn" data-act="home">${t('end.home')}</button></div>
    ${big ? `<div class="overlay" data-act="picclose"><img class="bigpic" src="assets/img/${big}.webp" alt=""></div>` : ''}</div>`;
}

function titleHtml() {
  const save = store.loadGame();
  return `<div class="stage title">${titleArt()}${api.controls()}
    <div class="logo"><small>STAR OF SEOUL</small><h1>ORIGIN</h1><p>${t('title.sub')}</p></div>
    <div class="menu">
      ${save ? `<button class="btn primary" data-act="continue">${t('title.continue')}<small>${whereIs(save)}</small></button>` : ''}
      <button class="btn ${save ? '' : 'primary'}" data-act="new">${t('title.new')}</button>
      ${prefs.ch1 ? `<button class="btn" data-act="newcareer">${t('title.career')}<small>${t('title.career.hint')}</small></button>` : ''}
      <div class="row2"><button class="btn ghost" data-act="book">${icon('trophy')} ${t('book.title')} ${num(store.loadBook().length)}/${num(ENDINGS.length)}</button>
      <button class="btn ghost" data-act="gallery">${icon('gallery')} ${t('gal.title')}</button></div>
    </div><p class="foot">${t('title.foot')}</p></div>`;
}

const nameHtml = () => `<div class="stage title">${titleArt()}${api.controls()}
  <form class="card namebox" id="nameform"><div class="mepic big" style="background-image:url(assets/img/ch-me.webp)"></div><h2>${t('name.title')}</h2><p class="muted">${t('name.hint')}</p>
  <input id="nm" maxlength="14" value="${t('name.default')}" autocomplete="off">
  <button class="btn primary" type="submit">${t('name.start')}</button></form></div>`;

function bookHtml() {
  const seen = store.loadBook();
  return `<div class="stage title book">${titleArt()}${api.controls()}<div class="card bookbox"><h2>${t('book.title')} ${num(seen.length)}/${num(ENDINGS.length)}</h2>
    <div class="ends">${ENDINGS.map(e => (seen.includes(e)
      ? `<div class="end got"><img src="assets/img/${endPic(e)}.webp" alt="" loading="lazy"><b>${t(`end.${e}.title`)}</b><span>${t(`end.${e}.body`, { name: t('name.default') })}</span></div>`
      : `<div class="end"><div class="q">${icon('lock')}</div><b>${t('book.locked')}</b></div>`)).join('')}</div>
    <button class="btn" data-act="home">${t('end.home')}</button></div></div>`;
}

// Result of Chapter 1 (the five days): it decides the starting values of the career phase.
function ch1Html() {
  const e = g.ch1;
  return `<div class="stage title ending e-${e}">${ch1Art(e)}${api.controls()}
    <div class="card endbox"><small>${t('ch1.done')}</small><h2>${t(`ch1.${e}.title`)}</h2><p>${t(`ch1.${e}.body`)}</p>
    ${hudHtml(g)}
    <p class="score">${t('end.score', { n: num(evalScore(g)) })}<small>${t('end.need', { a: num(PASS.center), b: num(PASS.member) })}</small></p>
    <button class="btn primary" data-act="career">${t('ch1.next')} ${icon('play')}</button></div></div>`;
}

function endingHtml() {
  const e = g.ending, s = g.career;
  return `<div class="stage title ending"><img class="hero" src="assets/img/${endPic(e)}.webp" alt="">${api.controls()}
    <div class="card endbox"><small>${t(fresh ? 'ui.endingNew' : 'cr.end.tag')}</small><h2>${t(`end.${e}.title`)}</h2><p>${t(`end.${e}.body`)}</p>
    <p class="where">${t('cr.where', { rank: '@rank.' + s.rank, when: turnInfo(s) })}</p>
    <button class="btn primary" data-act="new">${t('end.again')}</button><button class="btn" data-act="book">${t('book.title')}</button><button class="btn ghost" data-act="home">${t('end.home')}</button></div></div>`;
}

function render() {
  unmount?.(); unmount = null;
  document.documentElement.lang = getLang();
  if (g) setVars({ name: esc(g.name) });
  if (screen === 'title') { music.setMood('title'); app.innerHTML = titleHtml(); }
  else if (screen === 'book') { music.setMood('title'); app.innerHTML = bookHtml(); }
  else if (screen === 'gallery') { music.setMood('title'); app.innerHTML = galleryHtml(); }
  else if (screen === 'name') {
    app.innerHTML = nameHtml();
    app.querySelector('#nameform').onsubmit = e => {
      e.preventDefault();
      g = newGame(esc(app.querySelector('#nm').value.trim()) || t('name.default'));
      if (skip) { g.career = careerFresh(g.name); g.at = null; g.screen = 'career'; }
      screen = 'game'; api.save(); render();
    };
  }
  else if (g.screen === 'vn') unmount = mountVN(app, g, api);
  else if (g.screen === 'map') unmount = mountMap(app, g, api);
  else if (g.screen === 'career') unmount = mountCareer(app, g, api);
  else if (g.screen === 'ch1end') { music.setMood('title'); app.innerHTML = ch1Html(); }
  else { music.setMood('title'); app.innerHTML = endingHtml(); }
  if (menu) { app.querySelector('.stage').insertAdjacentHTML('beforeend', menuHtml()); app.querySelector('.setbox .iconbtn')?.focus(); } // the sheet takes keyboard focus
}

app.addEventListener('click', e => {
  music.unlock();
  const act = e.target.closest('[data-act]')?.dataset.act;
  if (!act) return;
  e.stopPropagation();
  sfx('tap');
  if (act === 'lang') { prefs.lang = getLang() === 'th' ? 'en' : 'th'; setLang(prefs.lang); store.savePrefs(prefs); }
  else if (act === 'music') { prefs.music = !prefs.music; music.setOn(prefs.music); store.savePrefs(prefs); }
  else if (act === 'home') { screen = 'title'; big = ''; }
  else if (act === 'menu') { menu = true; note = ''; }
  else if (act === 'menuclose') { if (e.target.closest('.sheet') && !e.target.closest('.iconbtn')) return; menu = false; }
  else if (act.startsWith('speed-')) setSpeed(act.slice(6));
  else if (/^save\d$/.test(act)) { store.saveSlot(+act[4], g); note = t('set.saved', { n: num(+act[4]) }); }
  else if (/^load\d$/.test(act)) { const v = store.loadSlot(+act[4]); if (v) { g = JSON.parse(JSON.stringify(v.g)); store.saveGame(g); screen = 'game'; menu = false; } }
  else if (act === 'gallery') screen = 'gallery';
  else if (act.startsWith('pic:')) big = act.slice(4);
  else if (act === 'picclose') big = '';
  else if (act === 'new' || act === 'newcareer') { screen = 'name'; skip = act === 'newcareer'; }
  else if (act === 'career') { g.career = careerFrom(g, g.ch1); g.screen = 'career'; api.save(); }
  else if (act === 'book') screen = 'book';
  else if (act === 'continue') { g = store.loadGame(); screen = g ? 'game' : 'title'; }
  render();
}, true);
document.addEventListener('keydown', () => music.unlock(), { once: true });
// Escape goes back one layer: big picture, then the settings sheet.
document.addEventListener('keydown', e => { if (e.code === 'Escape' && (big || menu)) { e.stopPropagation(); if (big) big = ''; else menu = false; render(); } }, true);

render();
