// Sound: background music by mood (looping files, cross-faded), rhythm-game songs with a precise clock, small effects.
import { BGM } from './data/music.js';
import { CHARTS } from './data/charts.js';

const VOL = 0.4;
const els = {}, buffers = {};
let ctx, out, on = true, unlocked = false, held = false, mood = 'title', timer;

function ac() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    out = ctx.createGain(); out.gain.value = 0.8; out.connect(ctx.destination);
  }
  return ctx;
}
function el(name) {
  if (!els[name]) { const a = new Audio(BGM[name]); a.loop = true; a.volume = 0; a.preload = 'auto'; els[name] = a; }
  return els[name];
}

// Start the wanted track and slide every track's volume toward its goal.
function sync() {
  if (!unlocked) return;
  const target = on && !held && !document.hidden ? mood : null;
  if (target) { const a = el(target); if (a.paused) a.play().catch(() => { /* blocked until a click */ }); }
  clearInterval(timer);
  timer = setInterval(() => {
    let moving = false;
    for (const [name, a] of Object.entries(els)) {
      const goal = name === target ? VOL : 0, d = goal - a.volume;
      if (Math.abs(d) > 0.03) { a.volume = Math.min(1, Math.max(0, a.volume + Math.sign(d) * 0.03)); moving = true; }
      else { a.volume = goal; if (!goal && !a.paused) a.pause(); }
    }
    if (!moving) clearInterval(timer);
  }, 50);
}

export const music = {
  // Call from a click or key press: browsers only allow sound after one.
  unlock() { ac(); if (ctx.state === 'suspended') ctx.resume(); if (!unlocked) { unlocked = true; sync(); } },
  setOn(v) { on = v; sync(); },
  setMood(m) { if (BGM[m] && m !== mood) { mood = m; sync(); } },
  hold(v) { held = v; sync(); }, // silence while a mini-game plays its own sound
};
document.addEventListener('visibilitychange', sync);

// Plays the first `secs` seconds of a rhythm-game song. Resolves to { dur, now(), stop() };
// now() is seconds into the song (negative during the lead-in).
export async function playSong(id, { secs, delay = 1.2 } = {}) {
  const c = ac();
  if (!buffers[id]) buffers[id] = c.decodeAudioData(await (await fetch(CHARTS[id].file)).arrayBuffer());
  const buf = await buffers[id];
  const dur = Math.min(secs ?? buf.duration, buf.duration);
  const src = c.createBufferSource(), g = c.createGain();
  src.buffer = buf; src.connect(g); g.connect(out);
  const t0 = c.currentTime + delay;
  g.gain.setValueAtTime(on ? 0.9 : 0, t0);
  g.gain.setValueAtTime(on ? 0.9 : 0, t0 + dur - 1.2);
  g.gain.linearRampToValueAtTime(0, t0 + dur);
  src.start(t0); src.stop(t0 + dur + 0.1);
  const perf0 = performance.now() / 1000 + delay + (c.outputLatency || c.baseLatency || 0);
  return {
    dur,
    now: () => performance.now() / 1000 - perf0,
    stop() { try { src.stop(); } catch { /* already stopped */ } g.disconnect(); },
  };
}

function tone(type, freq, t, dur, vol) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.02);
}
// Small effects: 'tap' | 'ok' | 'bad'.
export function sfx(kind) {
  if (!unlocked || !on) return;
  const t = ctx.currentTime + 0.01;
  if (kind === 'tap') tone('sine', 660, t, 0.07, 0.08);
  else if (kind === 'ok') { tone('triangle', 660, t, 0.12, 0.14); tone('triangle', 990, t + 0.09, 0.2, 0.14); }
  else if (kind === 'bad') tone('sawtooth', 150, t, 0.25, 0.06);
}

// A held note for the pitch game: returns { set(freq, on), stop() }.
export function voice() {
  const c = ac(), o = c.createOscillator(), g = c.createGain();
  o.type = 'sine'; g.gain.value = 0; o.connect(g); g.connect(out); o.start();
  return {
    set(freq, isOn) { o.frequency.setTargetAtTime(freq, c.currentTime, 0.03); g.gain.setTargetAtTime(isOn && on ? 0.1 : 0, c.currentTime, 0.05); },
    stop() { g.gain.setTargetAtTime(0, c.currentTime, 0.03); setTimeout(() => { o.stop(); g.disconnect(); }, 200); },
  };
}
