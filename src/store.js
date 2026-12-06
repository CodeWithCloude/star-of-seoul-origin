// Browser storage: prefs (language, music on/off), the current run, endings seen.
const K = { prefs: 'sos-origin.prefs', save: 'sos-origin.save', book: 'sos-origin.book' };
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } };

export const loadPrefs = () => read(K.prefs, { lang: 'en', music: true });
export const savePrefs = p => write(K.prefs, p);
export const loadGame = () => { const g = read(K.save, null); return g && g.v === 1 ? g : null; };
export const saveGame = g => write(K.save, g);
export const clearGame = () => { try { localStorage.removeItem(K.save); } catch { /* ignore */ } };
export const loadBook = () => read(K.book, []);
// Returns true when the ending is new to the book.
export function addEnding(id) { const b = loadBook(); if (b.includes(id)) return false; b.push(id); write(K.book, b); return true; }
