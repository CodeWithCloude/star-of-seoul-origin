// Rhythm mini-game: four lanes (D F J K or tap). Notes come from data/charts.js (beat-matched to the song file).
import { CHARTS } from '../data/charts.js';
import { t } from '../i18n.js';
import { playSong } from '../audio.js';

const KEYS = { KeyD: 0, KeyF: 1, KeyJ: 2, KeyK: 3, ArrowLeft: 0, ArrowDown: 1, ArrowUp: 2, ArrowRight: 3 };
const COLORS = ['#f4b740', '#f7f0e1', '#7ccf9f', '#ef6a57'];
const PERFECT = 0.065, GOOD = 0.15, TRAVEL = 1.5; // seconds
export const grade = pct => (pct >= 90 ? 3 : pct >= 75 ? 2 : pct >= 50 ? 1 : 0);

export async function play(area, cfg, finish) {
  const secs = cfg.secs || 40;
  const notes = CHARTS[cfg.song][cfg.diff === 'hard' ? 'hard' : 'easy'].filter(n => n[0] < secs - 1.5).map(([t, lane]) => ({ t, lane }));
  area.innerHTML = `<div class="rh"><div class="rh-top"><span id="rhc"></span><b id="rhs">0%</b></div><canvas></canvas></div>`;
  const cv = area.querySelector('canvas'), c = cv.getContext('2d');
  const elC = area.querySelector('#rhc'), elS = area.querySelector('#rhs');
  let W = 0, H = 0;
  const fit = () => {
    const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
  };
  fit(); window.addEventListener('resize', fit);

  const p = await playSong(cfg.song, { secs });
  let score = 0, combo = 0, judge = '', judgeAt = -9, done = false, raf = 0;
  const flash = [-9, -9, -9, -9];

  const mark = (n, kind, now) => {
    n.hit = kind;
    if (kind === 'miss') combo = 0; else { combo++; score += kind === 'perfect' ? 1 : 0.6; }
    judge = kind; judgeAt = now;
    elC.textContent = combo > 1 ? t('g.rhythm.combo', { n: combo }) : '';
    elS.textContent = Math.round(100 * score / notes.length) + '%';
  };
  const press = lane => {
    if (done) return;
    const now = p.now(); flash[lane] = now;
    const n = notes.find(x => !x.hit && x.lane === lane && Math.abs(x.t - now) <= GOOD);
    if (n) mark(n, Math.abs(n.t - now) <= PERFECT ? 'perfect' : 'good', now);
    else if (now > 0) { score = Math.max(0, score - 0.25); mark({}, 'miss', now); } // pressing on nothing costs a little
  };

  function update() {
    if (done) return;
    const now = p.now();
    for (const n of notes) {
      if (n.hit) continue;
      if (window.SOS?.auto && n.t <= now) { flash[n.lane] = now; mark(n, 'perfect', now); }
      else if (n.t < now - GOOD) mark(n, 'miss', now);
      else if (n.t > now) break;
    }
    if (now > p.dur + 0.3) return end();
    draw(now);
  }

  function draw(now) {
    if (!W) fit();
    const lw = Math.min(110, W / 4), x0 = (W - lw * 4) / 2, hitY = H - 84;
    c.clearRect(0, 0, W, H);
    for (let i = 0; i < 4; i++) {
      const x = x0 + i * lw, glow = Math.max(0, 1 - (now - flash[i]) / 0.18);
      c.fillStyle = i % 2 ? '#2b2622e6' : '#231f1ce6'; c.fillRect(x, 0, lw, H);
      if (glow > 0) { c.fillStyle = COLORS[i] + '55'; c.globalAlpha = glow; c.fillRect(x, 0, lw, H); c.globalAlpha = 1; }
      c.fillStyle = COLORS[i]; c.globalAlpha = 0.25 + glow * 0.6;
      c.beginPath(); c.roundRect(x + 6, hitY + 14, lw - 12, 56, 3); c.fill(); c.globalAlpha = 1;
      c.fillStyle = '#f7f0e1'; c.font = '700 20px system-ui'; c.textAlign = 'center';
      c.fillText('DFJK'[i], x + lw / 2, hitY + 49);
    }
    c.fillStyle = '#f7f0e1'; c.fillRect(x0, hitY - 2, lw * 4, 4);
    for (const n of notes) {
      const dt = n.t - now;
      if (dt > TRAVEL) break;
      if (n.hit && n.hit !== 'miss') continue;
      const y = hitY - (dt / TRAVEL) * hitY;
      if (y > H + 20) continue;
      c.fillStyle = COLORS[n.lane]; c.globalAlpha = n.hit === 'miss' ? 0.25 : 1;
      c.beginPath(); c.roundRect(x0 + n.lane * lw + 8, y - 11, lw - 16, 22, 3); c.fill(); c.globalAlpha = 1;
    }
    const a = 1 - (now - judgeAt) / 0.5;
    if (judge && a > 0) {
      c.globalAlpha = a; c.font = '800 30px system-ui'; c.textAlign = 'center';
      c.fillStyle = judge === 'perfect' ? '#f4b740' : judge === 'good' ? '#7ccf9f' : '#ef6a57';
      c.fillText(t('g.rhythm.' + judge), W / 2, hitY - 70 - (1 - a) * 16); c.globalAlpha = 1;
    }
    if (now < 0) { c.fillStyle = '#fff'; c.globalAlpha = 0.5 + 0.5 * Math.sin(now * 6); c.beginPath(); c.arc(W / 2, H / 2, 16, 0, 7); c.fill(); c.globalAlpha = 1; } // lead-in before the first note
  }

  const onKey = e => { if (e.code in KEYS && !e.repeat) { e.preventDefault(); press(KEYS[e.code]); } };
  const onPtr = e => {
    e.preventDefault();
    const r = cv.getBoundingClientRect(), lw = Math.min(110, r.width / 4), x0 = (r.width - lw * 4) / 2;
    const lane = Math.floor((e.clientX - r.left - x0) / lw);
    if (lane >= 0 && lane < 4) press(lane);
  };
  document.addEventListener('keydown', onKey);
  cv.addEventListener('pointerdown', onPtr);
  const loop = () => { update(); if (!done) raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  const backup = setInterval(update, 200); // keeps judging if the tab stops drawing

  function end() {
    done = true; cancelAnimationFrame(raf); clearInterval(backup); p.stop();
    document.removeEventListener('keydown', onKey); window.removeEventListener('resize', fit);
    finish(Math.round(100 * score / notes.length));
  }
}
