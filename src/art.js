// Pictures: use the image file when data/art.js lists it, else a drawn placeholder.
import { ART } from './data/art.js';
import { CAST, BACKGROUNDS } from './data/cast.js';

export function bgHtml(id) {
  if (ART.bg.includes(id)) return `<img class="bgimg" src="assets/img/bg-${id}.webp" alt="">`;
  return `<div class="bgph bg-${id}"><span>${BACKGROUNDS[id] || ''}</span></div>`;
}

// Uncut portraits (jpg with their own background) sit in a frame; cut ones (png) stand free.
export function spriteHtml(id) {
  const c = CAST[id]?.color || '#fff';
  if (ART.cut.includes(id.split('-')[0])) return `<img class="spr cut" src="assets/img/ch-${id}.webp" alt="">`;
  if (ART.ch.includes(id.split('-')[0])) return `<img class="spr uncut" style="--c:${c}" src="assets/img/ch-${id}.webp" alt="">`;
  return `<svg class="spr ph" viewBox="0 0 300 420" style="--c:${c}" aria-hidden="true">
    <defs><linearGradient id="sg-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".15"/></linearGradient></defs>
    <circle cx="150" cy="105" r="62" fill="url(#sg-${id})"/>
    <path d="M30 420 C30 270 90 200 150 200 C210 200 270 270 270 420Z" fill="url(#sg-${id})"/>
  </svg>`;
}

// The city map drawing (placeholder for assets/img/map.jpg). 1000 x 600.
// `day` picks the daylight drawing (Chapter 1 afternoon); the night one is used otherwise.
export function mapHtml(day) {
  if (ART.map) return `<img class="mapimg" src="assets/img/${day && ART.mapDay ? 'map-day' : 'map'}.webp" alt="">`;
  let blocks = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) {
    const x = 18 + c * 98 + (r % 2) * 6, y = 24 + r * 86;
    blocks += `<rect x="${x}" y="${y}" width="${70 + ((c * 7 + r * 13) % 3) * 8}" height="${52 + ((c + r) % 2) * 12}" rx="8"/>`;
  }
  for (let c = 0; c < 10; c++) blocks += `<rect x="${18 + c * 98}" y="548" width="78" height="40" rx="8"/>`;
  return `<svg class="mapsvg" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="rv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a3f9c"/><stop offset=".5" stop-color="#5a3fb0"/><stop offset="1" stop-color="#2a6f9c"/></linearGradient></defs>
    <rect width="1000" height="600" fill="#100d22"/>
    <g fill="#1a1736" stroke="#2c2756" stroke-width="2">${blocks}</g>
    <g stroke="#241f48" stroke-width="16" fill="none"><path d="M0 100H1000M0 272H1000M300 0V380M690 0V380M500 360V600"/></g>
    <g stroke="#3a3470" stroke-width="2" stroke-dasharray="10 12" fill="none"><path d="M0 100H1000M0 272H1000M300 0V380M690 0V380"/></g>
    <path d="M0 400 C200 360 380 440 560 405 S860 360 1000 395 L1000 505 C860 470 720 530 560 515 S200 470 0 520Z" fill="url(#rv)" opacity=".8"/>
    <path d="M0 440 C220 410 380 480 560 448 S860 410 1000 440" stroke="#9fb4ff" stroke-opacity=".25" stroke-width="3" fill="none"/>
    <rect x="486" y="388" width="28" height="140" rx="4" fill="#3a3470"/>
    <g fill="#2c2756"><path d="M905 150 L915 60 L925 150Z"/><circle cx="915" cy="58" r="9"/></g>
  </svg>`;
}

export const ch1Art = id => (ART.ch1.includes(id) ? `<img class="hero" src="assets/img/ch1-${id}.webp" alt="">` : titleArt());
export const titleArt = () => (ART.title ? `<img class="hero" src="assets/img/title.webp" alt="">` : `<div class="hero ph"></div>`);
