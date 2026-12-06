// Browser storage: prefs (language, music on/off), the current run (autosave), save slots, endings seen, lines read, pictures seen.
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

// Reading settings (text speed) and the lines already read, shared by every save.
export const loadReader = () => read('sos-origin.reader', {});
export const saveReader = v => write('sos-origin.reader', v);
export const loadSeen = () => read('sos-origin.seen', []);
export const saveSeen = v => write('sos-origin.seen', v);

// Pictures the player has seen (event and ending pictures), for the gallery. Shared by every save.
export const loadPics = () => read('sos-origin.pics', []);
export function addPic(id) { const p = loadPics(); if (!p.includes(id)) { p.push(id); write('sos-origin.pics', p); } }

// Manual save slots: { g, when } per slot. The running game itself is the autosave (saveGame).
export const SLOTS = 3;
export const loadSlot = n => { const v = read('sos-origin.slot' + n, null); return v && v.g && v.g.v === 1 ? v : null; };
export const saveSlot = (n, g) => write('sos-origin.slot' + n, { g, when: Date.now() });
