# Star of Seoul: ORIGIN

- Start at `systems/INDEX.md`, then open only the file needed.
- Two languages: every player-visible string is a row `[Thai, English]` (`src/lang/ui.js`, or a story row in `src/data/story/*.js`); logic uses keys only; numbers go through `num` / `won` / `signed` in `src/i18n.js`. Run `node tools/check-i18n.mjs` before finishing.
- After changing numbers or rules, update `systems/gameplay.md` (Chapter 1) or `systems/career.md` (career phase; also run `node tools/sim-career.mjs`).
- Update `systems/code-map.md`, `systems/todo.md` and `systems/roadmap.md` in the same turn as a change.
- Everything is fictional and original: no real agencies, groups, people or songs, and no copy of an existing game.
- Art and music are Gemini-made files only: copied from `star-of-seoul-the-next-generation/assets/game/` or newly generated (`tools/art/`). From that project take image and music files only, never its rules, docs, story or code. The career phase's rules, events, endings and rivals come from `center-idol` (read-only; never edit that repo); its pictures are Gemini-made here (`systems/art-career.md`). Code may only resize, crop or convert assets. Raw files stay in `assets/raw/` (not in git). List finished files in `src/data/art.js`.
