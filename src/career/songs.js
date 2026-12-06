// Rhythm-game songs by genre, and the in-game music trend of the career phase.
// One genre is "trending" for TREND_SPAN seasons, then another takes over; the schedule is drawn once per career (s.trends).
// On stage, a trending song multiplies the mini-game bonus by HOT, last period's genre by COLD. Practice is not affected.
import { CHARTS } from '../data/charts.js';

export const GENRES = ['dance', 'ballad', 'hiphop', 'rnb', 'band', 'citypop', 'edm'];
const ALL = [
  { id: 'origin', genre: 'dance' }, { id: 'spark', genre: 'dance' },
  { id: 'letter', genre: 'ballad' }, { id: 'snow', genre: 'ballad' },
  { id: 'crown', genre: 'hiphop' }, { id: 'velvet', genre: 'rnb' },
  { id: 'busk', genre: 'band' }, { id: 'rooftop', genre: 'band' },
  { id: 'drive', genre: 'citypop' }, { id: 'prism', genre: 'edm' },
];
export const SONG_IDS = ALL.map(x => x.id);
export const SONG_LIST = ALL.filter(x => CHARTS[x.id]); // only songs whose file and chart exist
export const TREND_SPAN = 4, HOT = 1.2, COLD = 0.9;
export const TREND_ACTS = ['stage']; // actions where the trend counts

export function makeTrends(turns, rng = Math.random) {
  const live = GENRES.filter(gn => SONG_LIST.some(x => x.genre === gn)), out = [];
  for (let i = 0; i < Math.ceil(turns / TREND_SPAN); i++) {
    const pool = live.filter(gn => gn !== out[i - 1] && (live.length < 3 || gn !== out[i - 2]));
    out.push(pool[Math.floor(rng() * pool.length)] || live[0]);
  }
  return out;
}
const period = s => Math.floor((s.turn - 1) / TREND_SPAN);
export const trendNow = s => s.trends[period(s)];
export const trendLast = s => s.trends[period(s) - 1];
export const trendLeft = s => TREND_SPAN - ((s.turn - 1) % TREND_SPAN);
export const trendMult = (s, genre) => (genre === trendNow(s) ? HOT : genre === trendLast(s) ? COLD : 1);
