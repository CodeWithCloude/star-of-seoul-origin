// Plays a career event as a conversation: picture behind, sprite, name tag, lines one at a time,
// small choices that change the talk, then the event's own choices and what is said after.
import { t } from '../i18n.js';
import { spriteHtml } from '../art.js';
import { CAST } from '../data/cast.js';
import { sfx } from '../audio.js';
import { SCENES, SPEAKERS } from './data/scenes/index.js';
import { chooseEvent } from './engine.js';
import { evPic, optsHtml } from './cards.js';
import { icon } from '../icons.js';
import { makeReader, barHtml, logHtml } from '../reader.js';

export const hasScene = id => !!SCENES[id];

export const sceneHtml = id => `<div class="cv scene" id="scn">
  <div class="cvbg"><img class="bgimg" src="assets/img/${evPic(id)}.webp" alt=""></div>
  <div class="spr-wrap" id="sspr"></div>
  <button class="btn skip" data-skip>${t('cs.skip')} ${icon('skip')}</button>
  ${barHtml()}<div id="sov"></div>
  <div class="choices" id="sch" hidden></div>
  <div class="dlg" id="sdlg" hidden><div class="mepic" id="smp" hidden></div><div class="who" id="swho"></div><p id="stxt"></p><span class="next" id="snx">${icon('down')}</span></div>
</div>`;

// s: career state · id: event id · on.save() · on.card(): show the plain card instead · on.done(): the scene is over.
export function playScene(root, s, id, on) {
  const sc = SCENES[id], $ = q => root.querySelector('#' + q);
  let i = 0, mode = 'idle', shown = false, picked = false;
  const reader = makeReader(root, () => { if (mode === 'line') { i++; run(); } });
  const jump = name => { const n = sc.findIndex(x => x.label === name); i = n < 0 ? sc.length : n; };

  function run() {
    for (;;) {
      const st = sc[i];
      if (!st || st.end) return finish();
      if (st.line) return showLine(st);
      if (st.ask) return showOpts(st.ask.map((o, j) => `<button class="opt" data-ask="${j}"><b>${j + 1}</b><span>${t(o.key)}</span></button>`).join(''), 'ask');
      if (st.pick) return showOpts(optsHtml(s, id), 'pick');
      if (st.goto) { jump(st.goto); continue; }
      i++;
    }
  }

  function showLine(st) {
    mode = 'line';
    const sp = SPEAKERS[st.who], dlg = $('sdlg'), who = $('swho'), mp = $('smp');
    dlg.hidden = false; $('sch').hidden = true;
    const face = st.who === 'me' ? (st.look ? 'ch-me-' + st.look : 'ch-me') : sp?.face;
    dlg.className = 'dlg' + (st.who ? '' : ' narr') + (face ? ' mine' : '');
    mp.hidden = !face; mp.className = 'mepic' + (sp?.face ? ' face' : '');
    if (face) mp.style.backgroundImage = `url(assets/img/${face}.webp)`;
    who.hidden = !st.who;
    if (st.who === 'me') { who.textContent = s.name; who.style.setProperty('--c', '#ff5fa8'); }
    else if (sp) { who.textContent = t(st.as || sp.name || 'c.' + st.who); who.style.setProperty('--c', CAST[st.who]?.color || '#ffd166'); }
    const spr = $('sspr');
    if (sp?.spr) { const pic = st.look ? `${st.who}-${st.look}` : st.who; if (spr.dataset.id !== pic) { spr.dataset.id = pic; spr.innerHTML = spriteHtml(pic); } }
    else if (st.who !== 'me') { spr.dataset.id = ''; spr.innerHTML = ''; }
    spr.classList.toggle('dim', st.who === 'me');
    root.classList.toggle('soft', !!spr.innerHTML);
    shown = false; $('snx').hidden = true;
    reader.line(st.line, $('stxt'), who.hidden ? '' : who.textContent, t(st.line), who.style.getPropertyValue('--c'), () => { shown = true; $('snx').hidden = false; });
  }
  const endType = () => reader.typing()?.finish();
  function advance() {
    if (mode !== 'line') return;
    if (!shown) return endType();
    sfx('tap'); i++; run();
  }

  function showOpts(html, m) {
    reader.halt(); mode = m; endType();
    $('snx').hidden = true;
    const box = $('sch'); box.hidden = false; box.innerHTML = html;
  }
  function ask(j) {
    const o = sc[i].ask?.[j];
    if (mode !== 'ask' || !o) return;
    sfx('tap'); $('sch').hidden = true; jump(o.goto); run();
  }
  function pick(j) {
    if (mode !== 'pick') return;
    const ok = chooseEvent(s, j); // the result card or an ending is now at the head of the queue
    if (ok === undefined) return; // locked choice
    sfx('tap'); picked = true; on.save();
    $('sch').hidden = true;
    jump(`r${j}${ok ? '' : 'f'}`);
    if (!sc[i]) jump(`r${j}`);
    run();
  }
  function finish() { mode = 'idle'; reader.stop(); picked ? on.done() : on.card(); }

  const onKey = e => {
    if (e.target.closest?.('input')) return;
    if (mode === 'line' && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); advance(); }
    else if (mode === 'ask' && /^Digit[1-9]$/.test(e.code)) ask(+e.code.slice(5) - 1);
  };
  document.addEventListener('keydown', onKey);
  root.addEventListener('click', e => {
    e.stopPropagation();
    const d = e.target.closest('[data-skip],[data-ask],[data-choose]')?.dataset;
    if (d?.skip !== undefined) { sfx('tap'); return finish(); }
    if (d?.ask) return ask(+d.ask);
    if (d?.choose) return pick(+d.choose);
    const rd = e.target.closest('[data-rd]')?.dataset.rd;
    if (rd === 'log') { reader.halt(); $('sov').innerHTML = logHtml(); const l = $('sov').querySelector('.loglist'); l.scrollTop = l.scrollHeight; return; }
    if (rd === 'closelog') { if (e.target.closest('.sheet') && !e.target.closest('button')) return; $('sov').innerHTML = ''; return; }
    if (rd === 'auto' || rd === 'skip') { if (mode === 'line') reader.toggle(rd, shown); return; }
    if (e.target.closest('.choices')) return;
    if (reader.halt()) return; // a touch first stops auto / skip
    advance();
  });
  run();
  return () => { reader.stop(); document.removeEventListener('keydown', onKey); };
}
