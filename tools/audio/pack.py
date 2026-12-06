# Converts Gemini's MP3 tracks in assets/raw/music/<id>.mp3 to assets/audio/song-<id>.m4a (convert only, no edits)
# and prints length and any silence of 1 s or more, so a late start or a gap is seen.
# usage: python tools/audio/pack.py [id...]   (no id = every mp3 that has no m4a yet)
import os, re, subprocess, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
src = os.path.join(ROOT, 'assets/raw/music')
for name in sorted(os.listdir(src)):
    sid, ext = os.path.splitext(name)
    out = os.path.join(ROOT, 'assets/audio', f'song-{sid}.m4a')
    if ext != '.mp3' or (sys.argv[1:] and sid not in sys.argv[1:]) or (not sys.argv[1:] and os.path.exists(out)):
        continue
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(src, name), '-vn', '-map_metadata', '-1', '-c:a', 'aac', '-b:a', '128k', out], check=True)
    log = subprocess.run(['ffmpeg', '-i', out, '-af', 'silencedetect=n=-45dB:d=1', '-f', 'null', '-'], capture_output=True, text=True).stderr
    dur = re.search(r'Duration: (\S+),', log).group(1)
    gaps = [f'{float(a):.1f}-{float(b):.1f}' for a, b in zip(re.findall(r'silence_start: (\S+)', log), re.findall(r'silence_end: (\S+)', log))]
    print(sid, dur, os.path.getsize(out) // 1024, 'KB', 'silence:', ', '.join(gaps) or 'none')
