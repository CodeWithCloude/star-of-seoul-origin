# Finds the beat of a song file and writes the rhythm game's note charts to src/data/charts.js.
# Reads audio only (ffmpeg decode); never changes the audio file.
# usage: python tools/audio/beats.py            (every assets/audio/song-<id>.m4a)
import json, os, subprocess, sys
import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SONGS = {f[5:-4]: 'assets/audio/' + f for f in sorted(os.listdir(os.path.join(ROOT, 'assets/audio'))) if f.startswith('song-')}  # every song-<id>.m4a
SR, N, HOP = 22050, 1024, 256
LIMIT = 180.0  # seconds of chart to make (the whole song)
START = 2.5    # no notes before this


def analyse(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.float32)
    frames = 1 + (len(x) - N) // HOP
    idx = np.arange(N)[None, :] + HOP * np.arange(frames)[:, None]
    mag = np.log1p(50 * np.abs(np.fft.rfft(x[idx] * np.hanning(N), axis=1)))
    env = np.maximum(mag[1:] - mag[:-1], 0).sum(axis=1)          # onset strength per frame
    env = np.concatenate([[0], env])
    env = np.maximum(env - np.convolve(env, np.ones(43) / 43, mode='same'), 0)
    env /= env.max()
    freqs = np.fft.rfftfreq(N, 1 / SR)
    cent = (mag * freqs).sum(axis=1) / (mag.sum(axis=1) + 1e-9)   # brightness, used to pick a lane
    fps = SR / HOP

    # tempo: comb score over beat period and phase, 70-180 BPM
    t = np.arange(len(env))
    best = (-1, 0, 0)
    for bpm in np.arange(70, 180, 0.05):
        period = fps * 60 / bpm
        ph = (t % period) / period
        hist = np.bincount((ph * 24).astype(int), weights=env, minlength=24)[:24]
        score = hist.max() / (hist.mean() + 1e-9) * np.exp(-0.5 * (np.log2(bpm / 115) / 0.9) ** 2)
        if score > best[0]:
            best = (score, bpm, (np.argmax(hist) + 0.5) / 24 * period)
    _, bpm, phase = best
    if bpm > 130: bpm /= 2                      # count the slower pulse as the beat
    # fine tempo and phase: slide an eighth-note comb over the onset curve
    def comb(half, p):
        k = np.arange(int((len(env) - p) / half))
        return env[np.clip(np.round(p + k * half).astype(int), 0, len(env) - 1)].sum() / len(k)
    best = (-1, bpm, 0)
    for b in np.arange(bpm - 0.6, bpm + 0.6, 0.01):
        half = fps * 60 / b / 2
        for p in np.linspace(0, half, 48, endpoint=False):
            sc = comb(half, p)
            if sc > best[0]: best = (sc, b, p)
    _, bpm, phase = best
    period = fps * 60 / bpm

    def strength(fr):
        a, b = max(0, int(fr - 3)), min(len(env), int(fr + 4))
        return float(env[a:b].max()) if b > a else 0.0

    # eighth-note grid
    grid = []
    k = 0
    while True:
        fr = phase + k * period / 2
        sec = fr / fps
        if sec > min(LIMIT, len(x) / SR - 1):
            break
        if sec >= START:
            grid.append((sec, k % 2 == 0, strength(fr), float(cent[min(len(cent) - 1, int(fr))])))
        k += 1
    # the grid may sit on the off-beats: beats are the half with stronger onsets
    on = np.mean([g[2] for g in grid if g[1]]); off = np.mean([g[2] for g in grid if not g[1]])
    if off > on:
        grid = [(s, not b, st, c) for s, b, st, c in grid]
    cs = np.array([g[3] for g in grid]); q = np.quantile(cs, [0.25, 0.5, 0.75])
    lane = lambda c: int(np.searchsorted(q, c))

    def chart(hard):
        thr = np.quantile([g[2] for g in grid], 0.45 if hard else 0.25)
        notes, last, run = [], -9, 0
        for sec, beat, st, c in grid:
            if not hard and not beat: continue
            if hard and not beat and st < thr: continue
            if not hard and st < thr * 0.5 and sec - last < 60 / bpm * 1.5: continue
            ln = lane(c)
            if notes and notes[-1][1] == ln:
                run += 1
                if run >= 2: ln = (ln + 1 + len(notes) % 3) % 4; run = 0
            else: run = 0
            notes.append([round(sec, 3), ln]); last = sec
        return notes

    return {'bpm': round(float(bpm), 2), 'offset': round(float(phase / fps), 3), 'easy': chart(False), 'hard': chart(True)}


out = {}
for sid, rel in SONGS.items():
    out[sid] = analyse(os.path.join(ROOT, rel))
    out[sid]['file'] = rel
    c = out[sid]
    print(sid, 'bpm', c['bpm'], 'offset', c['offset'], 'easy', len(c['easy']), 'hard', len(c['hard']))
body = ',\n'.join(f'  {k}: {json.dumps(v, separators=(",", ":"))}' for k, v in out.items())
with open(os.path.join(ROOT, 'src/data/charts.js'), 'w', encoding='utf-8') as f:
    f.write('// Made by tools/audio/beats.py from the song files. notes: [seconds, lane 0-3].\nexport const CHARTS = {\n' + body + ',\n};\n')
