// City map hub: hotspots that are open glow, closed ones are grey with a lock and a reason.
import { PLACES } from './data/places.js';
import { t, won } from './i18n.js';
import { placeState, DAYS } from './state.js';
import { mapHtml } from './art.js';
import { music, sfx } from './audio.js';
import { icon } from './icons.js';

export function hudHtml(g) {
  const slot = icon(g.day >= DAYS ? 'star' : g.slot ? 'moon' : 'sun') + ' ' + (g.day >= DAYS ? t('hud.eval') : t('hud.slot' + g.slot));
  return `<div class="hud">
    <span class="chip day">${t('hud.day', { d: g.day, n: DAYS })}</span><span class="chip slot">${slot}</span>
    <span class="chip en"><i>${t('stat.energy')}</i><em class="bar"><em style="width:${g.energy}%"></em></em><b>${g.energy}</b></span>
    ${['dance', 'vocal', 'charm'].map(k => `<span class="chip"><i>${t('stat.' + k)}</i><b>${g.stats[k]}</b></span>`).join('')}
    <span class="chip money">${won(g.money)}</span>
  </div>`;
}

export function mountMap(app, g, api) {
  music.setMood(g.day >= DAYS ? 'tense' : 'day');
  let sel = null;
  const st = p => placeState(g, p);
  const why = s => t('why.' + s.why, { n: s.n });

  const pins = () => PLACES.map(p => {
    const s = st(p);
    return `<button class="pin ${s.open ? 'open' : 'shut'} ${sel === p.id ? 'sel' : ''}" style="left:${p.x}%;top:${p.y}%" data-p="${p.id}" aria-disabled="${!s.open}">
      <span class="dot">${icon(p.icon)}${s.open ? '' : `<i>${icon('lock')}</i>`}</span><span class="nm">${t(`pl.${p.id}.name`)}</span></button>`;
  }).join('');

  const info = () => {
    const p = PLACES.find(x => x.id === sel);
    if (!p) return `<p class="hint">${t('map.hint')}</p>`;
    const s = st(p);
    return `<div class="inf ${s.open ? 'open' : 'shut'}"><div><h3>${icon(p.icon)} ${t(`pl.${p.id}.name`)}</h3><p>${t(`pl.${p.id}.desc`)}</p>
      <p class="tags"><span class="tag">${t('map.game.' + (p.game || 'none'))}</span>${p.energy ? `<span class="tag warn">${t('map.cost', { n: p.energy })}</span>` : ''}</p></div>
      ${s.open ? `<button class="btn primary go" data-go="${p.id}">${t('map.go')} ${icon('play')}</button>` : `<div class="lock">${icon('lock')} ${t('map.shut')}<small>${why(s)}</small></div>`}</div>`;
  };

  const draw = () => {
    app.innerHTML = `<div class="stage mapscr">${api.controls()}
      <header><h2>${t('map.title')}</h2>${hudHtml(g)}
        <p class="legend"><span class="lg open"></span>${t('map.legend.open')}<span class="lg shut"></span>${t('map.legend.shut')}</p></header>
      <div class="mapwrap"><div class="map">${mapHtml(g.slot === 0 && g.day < DAYS)}${pins()}</div></div>
      <footer id="inf">${info()}</footer></div>`;
  };
  draw();

  const onClick = e => {
    const go = e.target.closest('[data-go]');
    if (go) {
      const p = PLACES.find(x => x.id === go.dataset.go);
      if (!st(p).open) return;
      g.visits[p.id] = (g.visits[p.id] || 0) + 1;
      return api.scene(p.scene(g));
    }
    const pin = e.target.closest('.pin');
    if (!pin) return;
    sel = pin.dataset.p;
    sfx(st(PLACES.find(x => x.id === sel)).open ? 'tap' : 'bad');
    draw();
  };
  app.addEventListener('click', onClick);
  return () => app.removeEventListener('click', onClick);
}
