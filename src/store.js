// Browser storage: prefs (language, music on/off) and the current run.
const K = { prefs: 'sos-origin.prefs', save: 'sos-origin.save' };
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } };

export const loadPrefs = () => read(K.prefs, { lang: 'en', music: true });
export const savePrefs = p => write(K.prefs, p);
export const loadGame = () => { const g = read(K.save, null); return g && g.v === 1 ? g : null; };
export const saveGame = g => write(K.save, g);
export const clearGame = () => { try { localStorage.removeItem(K.save); } catch { /* ignore */ } };
