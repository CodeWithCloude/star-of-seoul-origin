// Visual-novel screen: plays one scene from g.at (background, sprite, name tag, lines, choices, mini-games).
import { SCENES } from './data/story/index.js';
import { CAST } from './data/cast.js';
import { t, won, signed } from './i18n.js';
import { applyFx, DAYS, SLOTS, NIGHT_REST } from './state.js';
import { bgHtml, spriteHtml } from './art.js';
import { music, sfx } from './audio.js';
import { runGame } from './games/shell.js';

// Chips for a list of stat changes: [{ k, d }].
export const fxChips = list => list.map(({ k, d }) =>
  `<span class="chg ${d < 0 ? 'bad' : ''}">${k === 'money' ? (d < 0 ? '−' : '+') + won(Math.abs(d)) : signed(d)} ${t('stat.' + k)}</span>`).join('');

export function mountVN(app, g, api) {
  const sc = SCENES[g.at.scene];
  app.innerHTML = `<div class="stage vn" id="stage">
    <div class="bg" id="bg"></div><div class="spr-wrap" id="spr"></div>
    ${api.controls()}
    <div class="fxbar" id="fx"></div>
    <div class="choices" id="ch" hidden></div>
    <div class="dlg" id="dlg" hidden><div class="mepic" id="mp" hidden></div><div class="who" id="who"></div><p id="txt"></p><span class="next" id="nx">▼</span></div>
    <div class="gamehost" id="gh" hidden></div>
  </div>`;
  const $ = id => app.querySelector('#' + id);
  let mode = 'idle', timer = null, full = '';

  const setBg = id => { g.at.bg = id; $('bg').innerHTML = bgHtml(id); };
  const setSpr = id => { if (g.at.spr === id && $('spr').innerHTML) return; g.at.spr = id; $('spr').innerHTML = id ? spriteHtml(id) : ''; };
  const showFx = list => {
    if (!list.length) return;
    const el = document.createElement('div');
    el.className = 'fxrow'; el.innerHTML = fxChips(list);
    $('fx').append(el); setTimeout(() => el.remove(), 2600);
  };
  const sid = who => { const l = g.at.look?.[who]; return l ? `${who}-${l}` : who; }; // picture id with its current variant
  const jump = name => { g.at.i = sc.findIndex(s => s.label === name); };

  function run() {
    for (;;) {
      const s = sc[g.at.i];
      if (!s) return finish('slot');
      if (s.if && !s.if(g)) { g.at.i++; continue; }
      if (s.line) return showLine(s);
      if (s.choice) return showChoices(s);
      if (s.game) return startGame(s);
      if (s.bg) { setBg(typeof s.bg === 'function' ? s.bg(g) : s.bg); setSpr(null); }
      if (s.bgm) { g.at.bgm = s.bgm; music.setMood(s.bgm); }
      if (s.look) g.at.look = { ...g.at.look, ...s.look };
      if (s.fx) showFx(applyFx(g, s.fx));
      if (s.set) Object.assign(g.flags, s.set);
      if (s.end) return finish(s.end);
      if (s.goto) { jump(s.goto); continue; }
      g.at.i++;
    }
  }

  function showLine(s) {
    mode = 'line'; api.save();
    const dlg = $('dlg'), who = $('who');
    dlg.hidden = false; $('ch').hidden = true;
    if (s.look) g.at.look = { ...g.at.look, [s.who || 'me']: s.look };
    const mine = !s.who || s.who === 'me'; // the player's own words and thoughts show the player's portrait
    dlg.className = 'dlg' + (s.who ? '' : ' narr') + (mine ? ' mine' : '');
    $('mp').hidden = !mine;
    if (mine) $('mp').style.backgroundImage = `url(assets/img/ch-${sid('me')}.webp)`;
    if (s.who === 'me') { who.textContent = g.name; who.style.setProperty('--c', '#ff5fa8'); }
    else if (s.who) { who.textContent = t('c.' + s.who); who.style.setProperty('--c', CAST[s.who].color); setSpr(sid(s.who)); }
    who.hidden = !s.who;
    $('spr').classList.toggle('dim', !s.who || s.who === 'me');
    full = t(s.line);
    const txt = $('txt'), chars = [...full];
    let n = 0; txt.textContent = ''; $('nx').hidden = true;
    clearInterval(timer);
    timer = setInterval(() => {
      n += 2; txt.textContent = chars.slice(0, n).join('');
      if (n >= chars.length) endType();
    }, 28);
  }
  function endType() { clearInterval(timer); timer = null; $('txt').textContent = full; $('nx').hidden = false; }
  function advance() {
    if (mode !== 'line') return;
    if (timer) return endType();
    sfx('tap'); g.at.i++; run();
  }

  function showChoices(s) {
    mode = 'choice'; api.save();
    if ($('dlg').hidden) { // came back from a save: show the line that led to this choice again
      const prev = sc.slice(0, g.at.i).reverse().find(x => x.line && (!x.if || x.if(g)));
      if (prev) { showLine(prev); endType(); mode = 'choice'; }
    }
    $('nx').hidden = true;
    const box = $('ch'); box.hidden = false;
    box.innerHTML = s.choice.map((o, j) => {
      const poor = o.cost && g.money < o.cost;
      const hint = [o.tag && t(o.tag), o.cost && won(o.cost), poor && t('choice.nomoney')].filter(Boolean).join(' · ');
      return `<button class="opt" data-j="${j}" ${poor ? 'disabled' : ''}><b>${j + 1}</b><span>${t(o.key)}${hint ? `<small>${hint}</small>` : ''}</span></button>`;
    }).join('');
  }
  function pick(j) {
    const s = sc[g.at.i], o = s.choice?.[j];
    if (mode !== 'choice' || !o || (o.cost && g.money < o.cost)) return;
    sfx('tap'); $('ch').hidden = true;
    if (o.fx) showFx(applyFx(g, o.fx));
    if (o.set) Object.assign(g.flags, o.set);
    if (o.goto) jump(o.goto); else g.at.i++;
    run();
  }

  function startGame(s) {
    mode = 'game'; api.save();
    $('dlg').hidden = true; $('ch').hidden = true;
    const diff = s.diff || g.flags.diff || 'easy';
    const table = (diff === 'hard' && s.hard) || s.gain || {};
    runGame($('gh'), { ...s, diff }, (grade, pct) => {
      g.last = { game: s.game, grade, pct };
      const fx = {};
      for (const [k, arr] of Object.entries(table)) fx[k] = arr[grade];
      return fxChips(applyFx(g, fx));
    }, () => { delete g.flags.diff; g.at.i++; run(); });
  }

  function finish(kind) {
    mode = 'idle';
    if (kind === 'ending') return api.ending();
    if (kind === 'slot') { g.slot++; if (g.slot >= SLOTS) return api.scene('night' + g.day); }
    if (kind === 'day') {
      g.day++; g.slot = 0; applyFx(g, { energy: NIGHT_REST });
      if (g.day >= DAYS) return api.scene('evalMorning');
    }
    g.at = null; api.go('map');
  }

  const onKey = e => {
    if (e.target.closest?.('input')) return;
    if (mode === 'line' && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); advance(); }
    else if (mode === 'choice' && /^Digit[1-9]$/.test(e.code)) pick(+e.code.slice(5) - 1);
  };
  document.addEventListener('keydown', onKey);
  $('stage').addEventListener('click', e => {
    const opt = e.target.closest('.opt');
    if (opt) return pick(+opt.dataset.j);
    if (e.target.closest('.ctl, .gamehost, .choices')) return;
    advance();
  });

  if (g.at.bg) $('bg').innerHTML = bgHtml(g.at.bg);
  if (g.at.spr) $('spr').innerHTML = spriteHtml(g.at.spr);
  if (g.at.bgm) music.setMood(g.at.bgm);
  run();
  return () => { clearInterval(timer); document.removeEventListener('keydown', onKey); };
}
