// Career status sheet: all stats, the next rank's requirements, rivals, the player's song and the diary.
import { t, num } from '../i18n.js';
import { STATS, STAT_CAP, RANKS, RIVALS, DEBUT_RANK, DEBUT_DEADLINE, RENEWAL_TURN } from './data/core.js';
import { icon } from '../icons.js';

export const danger = (s, k) => { const v = s.stats[k]; return (k === 'health' && v < 30) || (k === 'heat' && v >= 70) || (k === 'trust' && v < 12); };

export function panelHtml(s) {
  const bars = STATS.map(k => `<div class="st ${danger(s, k) ? 'danger' : ''}"><span>${t('stat.' + k)}</span><b>${num(s.stats[k])}</b>
    <em class="bar"><em style="width:${Math.min(100, s.stats[k] / (STAT_CAP[k] || 100) * 100)}%"></em></em></div>`).join('');
  const nx = RANKS[s.rank + 1];
  const reqs = !nx ? `<p class="muted">${t('ui.maxRank')}</p>` : `<h4>${t('ui.nextRankTitle', { rank: '@rank.' + (s.rank + 1) })}</h4><p>` + Object.entries(nx).map(([k, v]) => {
    if (k === 'flag') return `<span class="req ${s.flags[v] ? 'ok' : ''}">${icon(s.flags[v] ? 'check' : 'ring')} ${t('ui.reqFlag.' + v)}</span>`;
    return `<span class="req ${s.stats[k] >= v ? 'ok' : ''}">${icon(s.stats[k] >= v ? 'check' : 'ring')} ${t('stat.' + k)} <b>${num(s.stats[k])}/${num(v)}</b></span>`;
  }).join('') + '</p>';
  const rivals = RIVALS.filter(R => !R.fromRank || s.rank >= R.fromRank || s.rivals[R.id].host > 0).map(R => {
    const r = s.rivals[R.id];
    const state = r.out ? t('ui.out') : `${t('ui.hostility', { n: num(r.host) })} · ${t(r.host >= 50 ? 'ui.hostile' : 'ui.calm')}`;
    return `<div class="rv ${r.out ? 'out' : r.host >= 50 ? 'hot' : ''}"><img src="assets/img/rv-${R.id}.webp" alt=""><div><b>${icon(R.icon)} ${t(`rival.${R.id}.name`)}</b>
      <span>${t(`rival.${R.id}.role`)}</span><small>${state}</small>${r.out ? '' : `<em class="bar"><em style="width:${r.host}%"></em></em>`}</div></div>`;
  }).join('');
  const rq = s.rivals.ace.out ? 35 : 40 + RENEWAL_TURN - 1;
  const song = !s.song ? `<p class="muted">${t('ui.songNone')}</p>`
    : `<p>${t('ui.songQ', { q: num(s.song.q) })} <em class="bar"><em style="width:${s.song.q}%"></em></em></p>
       <p class="muted">${s.flags.titleTrack ? t('ui.songWon') : s.turn < RENEWAL_TURN ? t('ui.songContest', { rq: num(rq) }) : ''}</p>`;
  const log = s.log.slice(0, 25).map(e => `<li><small>${num(Math.floor((e.t - 1) / 4) + 1)}.${num((e.t - 1) % 4 + 1)}</small> ${t(e.k, e.p)}</li>`).join('');
  return `<div class="cv panel"><div class="card sheet"><button class="x" data-cr="close" aria-label="${t('cr.close')}">${icon('close')}</button>
    <h3>${t('rank.' + s.rank)} · ${s.name}</h3>
    <p class="ladder">${RANKS.map((_, i) => `<span class="${i === s.rank ? 'on' : i < s.rank ? 'done' : ''}">${t('rank.' + i)}</span>`).join('')}</p>
    ${s.rank < DEBUT_RANK ? `<p class="tag warn">${icon('wait')} ${t('ui.debutWarn', { t: num(DEBUT_DEADLINE) })}</p>` : ''}
    ${s.shield ? `<p class="tag">${icon('shield')} ${t('ui.shield', { n: num(s.shield) })}</p>` : ''}${s.evidence ? `<p class="tag">${icon('search')} ${t('ui.evidence', { n: num(s.evidence) })}</p>` : ''}
    <div class="sts">${bars}</div>${reqs}
    <h4>${t('ui.rivals')}</h4><div class="rvs">${rivals}</div>
    <h4>${t('ui.song')}</h4>${song}
    <h4>${t('ui.log')}</h4><ul class="log">${log}</ul></div></div>`;
}
