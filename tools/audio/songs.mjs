// Songs to make with Gemini's music tool (tools/audio/gen-song.mjs). id = file name song-<id>.m4a and chart key.
// Genres and titles shown in the game are in src/career/songs.js and src/lang/music.js.
const COMMON = 'Create one complete instrumental song, as long as you can make it, with a full structure (intro, verse, chorus, verse, chorus, bridge, final chorus) and a proper ending. Warm natural studio recording with real-sounding instruments and a human feel, dynamic, not synthetic or robotic. The drums keep a very clear steady beat in 4/4 from the first bar to the last with no tempo changes, and the music starts within the first second. No vocals, no voices, no lyrics. It is for a fictional story game and must not imitate any existing song or artist.';
const s = (id, style) => ({ id, prompt: `${COMMON} Style: ${style}` });
export const SONGS = [
  s('spark', 'bright bubbly dance-pop at exactly 126 BPM: punchy drum kit, slap bass, sparkling clean guitar, piano stabs, hand claps, brass hits; joyful and fresh like a rookie group on its first stage.'),
  s('letter', 'emotional pop ballad at exactly 76 BPM: grand piano, soft brushed drums with a clear rim click, warm upright bass, a string quartet that swells in the chorus; tender and hopeful.'),
  s('snow', 'winter ballad with a gentle band at exactly 84 BPM: acoustic guitar, piano, soft drum kit, sleigh-bell shaker, cello and violins; cosy, nostalgic, slowly building to a big last chorus.'),
  s('crown', 'confident hip-hop instrumental at exactly 92 BPM: heavy boom-bap drum kit, deep bass, muted funk guitar, brass riff, vinyl-warm piano chops; proud and swaggering.'),
  s('velvet', 'smooth late-night R&B at exactly 88 BPM: electric piano, finger-snaps and tight drum kit, round bass guitar, soft wah guitar, lush backing strings; silky and relaxed.'),
  s('rooftop', 'energetic pop-rock band song at exactly 150 BPM: driving live drums, crunchy electric guitars, melodic bass, bright piano, a big sing-along style chorus played by lead guitar; youthful and free.'),
  s('drive', 'retro city-pop at exactly 112 BPM: funky bass guitar, clean chorus-effect guitar, electric piano, tight drums, saxophone lead, light brass; a night drive along a river with city lights.'),
  s('prism', 'festival EDM-pop at exactly 128 BPM: four-on-the-floor kick, side-chained bright synth chords, plucky lead melody, big build-ups and drops, claps and risers; euphoric, clean and wide.'),
];
