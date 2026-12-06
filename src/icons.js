// Icons: one Gemini-made set, cut from sheets by tools/art/icons.py into assets/img/ui/ic-<name>.webp (systems/icons.md).
// No emoji in the game: tools/check-emoji.mjs fails on any. `cls` adds classes (e.g. "big").
export const icon = (name, cls = '') => `<img class="ic ${cls}" src="assets/img/ui/ic-${name}.webp" alt="" draggable="false">`;
