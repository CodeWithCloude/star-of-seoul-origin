// Screens (title, name, story, map, ending) and the top-right controls.
import { t, setLang, getLang, setVars } from './i18n.js';
import * as store from './store.js';
import { newGame, evalScore, evalResult, PASS } from './state.js';
import { music, sfx } from './audio.js';
import { mountVN } from './vn.js';
import { mountMap, hudHtml } from './map.js';
import { titleArt } from './art.js';

const app = document.getElementById('app');
const prefs = { lang: 'en', music: true, ...store.loadPrefs() };
let g = null, screen = 'title', unmount = null;
setLang(prefs.lang);
music.setOn(prefs.music);
window.SOS = { auto: false, get g() { return g; } }; // testing handle

const esc = s => String(s).replace(/[&<>"]/g, ''); // names go into both text and markup, so drop markup characters

const api = {
  save() { store.saveGame(g); },
  go(scr) { g.screen = scr; api.save(); render(); },
  scene(id) { g.at = { scene: id, i: 0, bg: null, spr: null }; api.go('vn'); },
  ending() { g.ending = evalResult(g); g.at = null; api.go('ending'); },
  controls: () => `<div class="ctl">
    <button class="seg" data-act="lang" aria-label="${t('ctl.lang')}"><span class="${getLang() === 'th' ? 'on' : ''}">ไทย</span><span class="${getLang() === 'en' ? 'on' : ''}">EN</span></button>
    <button data-act="music" class="${prefs.music ? '' : 'off'}" aria-label="${t('ctl.music')}">♪</button>
    ${screen === 'title' ? '' : `<button data-act="home" aria-label="${t('ctl.home')}">⌂</button>`}</div>`,
};

function titleHtml() {
  const save = store.loadGame();
  return `<div class="stage title">${titleArt()}${api.controls()}
    <div class="logo"><small>STAR OF SEOUL</small><h1>ORIGIN</h1><p>${t('title.sub')}</p></div>
    <div class="menu">
      ${save ? `<button class="btn primary" data-act="continue">${t('title.continue')}<small>${save.ending ? t('end.' + save.ending + '.title') : t('title.continue.at', { d: save.day, name: esc(save.name) })}</small></button>` : ''}
      <button class="btn ${save ? '' : 'primary'}" data-act="new">${t('title.new')}</button>
    </div><p class="foot">${t('title.foot')}</p></div>`;
}

const nameHtml = () => `<div class="stage title">${titleArt()}${api.controls()}
  <form class="card namebox" id="nameform"><h2>${t('name.title')}</h2><p class="muted">${t('name.hint')}</p>
  <input id="nm" maxlength="14" value="${t('name.default')}" autocomplete="off">
  <button class="btn primary" type="submit">${t('name.start')}</button></form></div>`;

function endingHtml() {
  const e = g.ending;
  return `<div class="stage title ending e-${e}">${titleArt()}${api.controls()}
    <div class="card endbox"><small>${t('end.tbc')}</small><h2>${t(`end.${e}.title`)}</h2><p>${t(`end.${e}.body`)}</p>
    ${hudHtml(g)}
    <p class="score">${t('end.score', { n: evalScore(g) })}<small>${t('end.need', { a: PASS.center, b: PASS.member })}</small></p>
    <button class="btn primary" data-act="new">${t('end.again')}</button><button class="btn" data-act="home">${t('end.home')}</button></div></div>`;
}

function render() {
  unmount?.(); unmount = null;
  document.documentElement.lang = getLang();
  if (g) setVars({ name: esc(g.name) });
  if (screen === 'title') { music.setMood('title'); app.innerHTML = titleHtml(); }
  else if (screen === 'name') {
    app.innerHTML = nameHtml();
    app.querySelector('#nameform').onsubmit = e => {
      e.preventDefault();
      g = newGame(app.querySelector('#nm').value.trim() || t('name.default'));
      screen = 'game'; api.save(); render();
    };
  }
  else if (g.screen === 'vn') unmount = mountVN(app, g, api);
  else if (g.screen === 'map') unmount = mountMap(app, g, api);
  else { music.setMood('title'); app.innerHTML = endingHtml(); }
}

app.addEventListener('click', e => {
  music.unlock();
  const act = e.target.closest('[data-act]')?.dataset.act;
  if (!act) return;
  e.stopPropagation();
  sfx('tap');
  if (act === 'lang') { prefs.lang = getLang() === 'th' ? 'en' : 'th'; setLang(prefs.lang); store.savePrefs(prefs); }
  else if (act === 'music') { prefs.music = !prefs.music; music.setOn(prefs.music); store.savePrefs(prefs); }
  else if (act === 'home') screen = 'title';
  else if (act === 'new') screen = 'name';
  else if (act === 'continue') { g = store.loadGame(); screen = g ? 'game' : 'title'; }
  render();
}, true);
document.addEventListener('keydown', () => music.unlock(), { once: true });

render();
