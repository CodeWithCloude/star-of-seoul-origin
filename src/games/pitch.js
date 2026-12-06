// Pitch mini-game: hold to raise the note, release to let it fall; stay inside the moving band.
import { t } from '../i18n.js';
import { voice } from '../audio.js';
import { icon } from '../icons.js';

const DUR = 15;
export const grade = pct => (pct >= 80 ? 3 : pct >= 65 ? 2 : pct >= 45 ? 1 : 0);

export function play(area, cfg, finish) {
  const half = cfg.diff === 'hard' ? 0.10 : 0.15, speed = cfg.diff === 'hard' ? 1.2 : 1;
  area.innerHTML = `<div class="pt"><div class="pt-top"><span id="ptt"></span><b id="ptp">0%</b></div>
    <div class="pt-bar"><div class="pt-zone"></div><div class="pt-cur">${icon('music')}</div></div><p class="pt-hold">${t('g.pitch.hold')}</p></div>`;
  const root = area.firstChild, zone = root.querySelector('.pt-zone'), curEl = root.querySelector('.pt-cur');
  const elT = root.querySelector('#ptt'), elP = root.querySelector('#ptp');
  const v = voice();
  let y = 0.3, vel = 0, hold = false, time = 0, inside = 0, last = performance.now(), done = false, raf = 0;
  const target = s => 0.5 + 0.27 * Math.sin(s * 1.3 * speed) + 0.1 * Math.sin(s * 3.1 * speed + 1);

  function tick(dt) {
    const c = target(time);
    if (window.SOS?.auto) hold = y < c;
    vel += ((hold ? 0.75 : -0.7) - vel) * Math.min(1, 9 * dt); // eases toward a steady rise or fall
    y += vel * dt;
    if (y < 0) { y = 0; vel = 0; } else if (y > 1) { y = 1; vel = 0; }
    if (Math.abs(y - c) <= half) inside += dt;
    time += dt;
  }
  function update() {
    if (done) return;
    const nowMs = performance.now();
    let acc = Math.min(0.5, (nowMs - last) / 1000); last = nowMs;
    while (acc > 0 && time < DUR) { const dt = Math.min(acc, 0.02); tick(dt); acc -= dt; }
    const c = target(time), ok = Math.abs(y - c) <= half;
    zone.style.bottom = (c - half) * 100 + '%'; zone.style.height = half * 200 + '%';
    curEl.style.bottom = y * 100 + '%'; curEl.classList.toggle('ok', ok);
    elT.textContent = t('g.pitch.time', { n: Math.ceil(DUR - time) });
    elP.textContent = Math.round(100 * inside / Math.max(time, 0.01)) + '%';
    v.set(220 * 2 ** y, hold);
    if (time >= DUR) end();
  }

  const down = e => { e.preventDefault(); hold = true; };
  const up = () => { hold = false; };
  const kd = e => { if (e.code === 'Space') { e.preventDefault(); hold = true; } };
  const ku = e => { if (e.code === 'Space') hold = false; };
  root.addEventListener('pointerdown', down);
  window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  const loop = () => { update(); if (!done) raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  const backup = setInterval(update, 200);

  function end() {
    done = true; cancelAnimationFrame(raf); clearInterval(backup); v.stop();
    window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
    document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku);
    finish(Math.round(100 * inside / DUR));
  }
}
