// Makes songs with Gemini's music tool ("สร้างเพลง", mode "อัตโนมัติ") through the CDP bridge. One job at a time, new chat per song.
// usage: node tools/audio/gen-song.mjs all | <id>...   ("all" skips ids already in assets/raw/music). Raw MP3 goes to assets/raw/music/<id>.mp3.
// Then: python tools/audio/pack.py (convert to m4a) and python tools/audio/beats.py (note charts).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SONGS } from './songs.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const bridge = path.resolve(root, '../star-of-seoul-the-next-generation/tools/gemini-mcp');
const g = await import(pathToFileURL(path.join(bridge, 'gemini.mjs')));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const run = (f, ...a) => execFileSync('node', [path.join(bridge, f), ...a], { encoding: 'utf8' });
const dir = path.join(root, 'assets/raw/music'), tmp = path.join(dir, '_tmp');
const args = process.argv.slice(2);
const jobs = args.includes('all') ? SONGS.filter(j => !fs.existsSync(path.join(dir, j.id + '.mp3'))) : SONGS.filter(j => args.includes(j.id));

for (const j of jobs) {
  let done = false;
  for (let attempt = 1; attempt <= 2 && !done; attempt++) {
    try {
      await g.openChat('new');
      let st;
      for (let i = 0; i < 20; i++) { st = await g.status(); if (st.ready && st.mode) break; await sleep(1000); }
      if (!/อัตโนมัติ|Auto/i.test(st.mode || '')) throw new Error('mode is not Auto: ' + st.mode);
      await sleep(1500);
      if (!/picked/.test(run('pick-tool.mjs', 'สร้างเพลง'))) throw new Error('music tool not found');
      const res = await g.send({ prompt: j.prompt, timeoutSec: 420, maxChars: 300 });
      fs.rmSync(tmp, { recursive: true, force: true });
      run('download-track.mjs', tmp);
      const f = fs.readdirSync(tmp).find(x => /\.mp3$/i.test(x));
      if (!f) throw new Error('no mp3: ' + JSON.stringify(res.text).slice(0, 160));
      fs.copyFileSync(path.join(tmp, f), path.join(dir, j.id + '.mp3'));
      fs.rmSync(tmp, { recursive: true, force: true });
      console.log(j.id, 'ok', f, JSON.stringify(res.text).slice(-30));
      done = true;
    } catch (e) { console.log(j.id, 'attempt', attempt, 'error:', String(e.message).slice(0, 300)); await sleep(4000); }
  }
  if (!done) console.log(j.id, 'FAILED');
}
console.log('done');
process.exit(0);
