// Order-memory mini-game: watch each customer's order, then tap the items in the same order.
import { t } from '../i18n.js';
import { sfx } from '../audio.js';
import { icon } from '../icons.js';

const ITEMS = ['rice', 'soda', 'noodle', 'choco', 'juice', 'bread'];
const LENS = { easy: [3, 4, 5], hard: [4, 5, 6] };
export const grade = pct => (pct >= 100 ? 3 : pct >= 66 ? 2 : pct >= 33 ? 1 : 0);
const wait = ms => new Promise(r => setTimeout(r, ms));

export async function play(area, cfg, finish) {
  const lens = LENS[cfg.diff] || LENS.easy;
  area.innerHTML = `<div class="mm"><div class="mm-top"><span id="mmr"></span><b id="mms"></b></div>
    <div class="mm-ticket" id="mmt"></div>
    <div class="mm-items">${ITEMS.map((it, i) => `<button data-i="${i}" disabled>${icon(it)}</button>`).join('')}</div></div>`;
  const root = area.firstChild, ticket = root.querySelector('#mmt'), btns = [...root.querySelectorAll('.mm-items button')];
  const elR = root.querySelector('#mmr'), elS = root.querySelector('#mms');
  const enable = v => btns.forEach(b => { b.disabled = !v; });
  let right = 0;

  for (let r = 0; r < lens.length; r++) {
    const seq = Array.from({ length: lens[r] }, () => Math.floor(Math.random() * ITEMS.length));
    elR.textContent = t('g.memory.round', { n: r + 1, m: lens.length });
    elS.textContent = t('g.memory.watch'); elS.className = '';
    ticket.innerHTML = seq.map(() => '<span>·</span>').join('');
    const cells = [...ticket.children];
    await wait(500);
    for (let i = 0; i < seq.length; i++) { cells[i].innerHTML = icon(ITEMS[seq[i]]); cells[i].className = 'show'; sfx('tap'); await wait(650); }
    await wait(700);
    cells.forEach(c => { c.textContent = '?'; c.className = ''; });
    elS.textContent = t('g.memory.go');
    enable(true);

    const ok = await new Promise(res => {
      let at = 0;
      const tap = i => {
        if (i !== seq[at]) { cells[at].innerHTML = icon(ITEMS[i]); cells[at].className = 'bad'; return res(false); }
        cells[at].innerHTML = icon(ITEMS[i]); cells[at].className = 'ok'; sfx('tap');
        if (++at === seq.length) res(true);
      };
      btns.forEach(b => { b.onclick = () => tap(+b.dataset.i); });
      if (window.SOS?.auto) (async () => { for (const i of seq) { await wait(120); tap(i); } })();
    });
    enable(false);
    if (ok) right++;
    sfx(ok ? 'ok' : 'bad');
    elS.textContent = t(ok ? 'g.memory.ok' : 'g.memory.bad'); elS.className = ok ? 'ok' : 'bad';
    if (!ok) seq.forEach((v, i) => { if (!cells[i].className) cells[i].innerHTML = icon(ITEMS[v]); });
    await wait(1100);
  }
  finish(Math.round(100 * right / lens.length));
}
