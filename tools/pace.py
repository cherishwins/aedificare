# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "soundfile"]
# ///
"""
The pace. The channel's voice reads at about 178 words a minute while it is
speaking and far fewer overall, because a quarter of a narration is silence
(The Countersign's, measured 30 Dec 2026: 124 of its 486 s lie in pauses of
80 ms and more, quieter than -45 dBFS). ElevenLabs' own
guide ("Control speaking speed", read the same day) says Eleven v4 does not
apply its speed setting; it does not name v4 Turbo, which the voice runs
on, and a trial costs credits. So the pace is made here, after the voice
has spoken and at no credit, where it works whatever the model does:

  1. Pauses are capped. A silence is found in the sound itself, never in
     the word times, and whatever runs past its allowance is cut from its
     middle, so a word's decay and the next word's onset are untouched. The
     allowance follows the script: the end of a sentence keeps `--gap`
     seconds, a block's end half as much again, a comma six tenths, and a
     silence inside a phrase half. What is cut is always the middle of a
     stretch at least 38 dB under the voice's own level, and each run says
     how loud the loudest 20 ms it cut was.
  2. The tempo is raised by `--tempo` with ffmpeg's atempo, which keeps the
     pitch (WSOLA, the method made for speech).

Every time in narration.json (blocks, words, duration) is moved with the
sound, so a cut, a chart or a pop still lands on its word.

  uv run tools/pace.py brand/youtube/ep-<slug> --gap 0.3 --tempo 1.1
  uv run tools/pace.py <dir> --report            what it would do, nothing written

Reads narration.wav (or .flac) and narration.json; keeps the voice as spoken
beside them as narration-raw.wav and narration-raw.json, and paces from
those when they exist, so a second run with other numbers starts from the
voice and never from an earlier pacing. `--gap 0 --tempo 1` puts the voice
back as spoken and removes the kept copy.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

import numpy as np
import soundfile as sf


HOP = 0.005  # the envelope's step, seconds
FLOOR_DB = -38.0  # a frame this far under the voice's own level is silence
MIN_RUN = 0.08  # a silence shorter than this is inside a word (a stop's closure), never a pause
FADE = 0.006  # each side of a cut is faded over this, so no join clicks


def allowance(word, block_end, GAP):
    """Seconds of silence kept after `word`, by what the script puts there."""
    if block_end:
        return GAP * 1.5
    w = re.sub(r'(\[[^\]]*\])+$', '', word).rstrip('"”’)\']')
    if re.search(r'[.?!]$', w):
        return GAP
    if re.search(r'[,;:]$', w) or w.endswith(('-', '–')):
        return GAP * 0.6
    return GAP * 0.5


def silences(x, sr):
    """Runs of silence as (start, end) in seconds, from the sound alone."""
    hop = int(sr * HOP)
    n = len(x) // hop
    rms = np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
    # The envelope over 20 ms, so one quiet hop inside a vowel is not a pause.
    env = np.convolve(rms, np.ones(4) / 4, mode='same')
    voiced = env[env > 10 ** (-50 / 20)]
    level = np.percentile(voiced, 90) if len(voiced) else 1.0
    quiet = env < level * 10 ** (FLOOR_DB / 20)
    runs, a = [], None
    for i, q in enumerate(quiet):
        if q and a is None:
            a = i
        if not q and a is not None:
            runs.append((a * HOP, i * HOP)); a = None
    if a is not None:
        runs.append((a * HOP, n * HOP))
    return [(s, e) for s, e in runs if e - s >= MIN_RUN], level


def pace(DIR, GAP, TEMPO, REPORT=False):
    """Pace the narration in DIR (see the file's header); returns the line it prints."""
    def find(stem):
        for ext in ('.wav', '.flac'):
            if os.path.exists(os.path.join(DIR, stem + ext)):
                return os.path.join(DIR, stem + ext)
        return None

    # The narration as it stands is the voice as spoken unless it says it was paced; then the kept voice is the source.
    # A fresh narration is never passed over for an older kept one (tools/narrate.py has just written it).
    cur_json = os.path.join(DIR, 'narration.json')
    if not os.path.exists(cur_json):
        sys.exit(f'pace: no narration in {DIR}')
    paced = bool(json.load(open(cur_json)).get('pace'))
    raw_json = os.path.join(DIR, 'narration-raw.json')
    src_wav, src_json = (find('narration-raw'), raw_json) if paced else (find('narration'), cur_json)
    if not src_wav or not os.path.exists(src_json):
        sys.exit('pace: this narration is already paced and the voice as spoken (narration-raw) is gone; narrate again')
    if GAP <= 0 and abs(TEMPO - 1.0) < 1e-6:
        # The voice as spoken, put back: nothing to pace, and no kept copy left to go stale.
        if paced and not REPORT:
            shutil.move(src_wav, os.path.join(DIR, 'narration.wav') if src_wav.endswith('.wav') else os.path.join(DIR, 'narration.flac'))
            if src_wav.endswith('.flac') and os.path.exists(os.path.join(DIR, 'narration.wav')):
                os.remove(os.path.join(DIR, 'narration.wav'))
            shutil.move(raw_json, cur_json)
        print('pace: the voice as spoken' + (', put back' if paced else ''), flush=True)
        return None
    N = json.load(open(src_json))
    x, sr = sf.read(src_wav, dtype='float32')
    if x.ndim > 1:
        x = x.mean(axis=1)
    words = [(w, b, k == len(b['words']) - 1) for b in N['blocks'] for k, w in enumerate(b.get('words') or [])]
    spoken = [(w, b, last) for w, b, last in words if w['e'] > w['s']]
    runs, level = silences(x, sr)

    # What each silence may keep: the allowance of the last word that ends at or before its middle. The lead-in
    # before the first word and the tail after the last are left alone: the film's open and close are timed on them.
    cuts = []
    first, last_e = (spoken[0][0]['s'], spoken[-1][0]['e']) if spoken else (0, 0)
    ends = np.array([w['e'] for w, _, _ in spoken])
    for s, e in runs:
        mid = (s + e) / 2
        if mid < first or mid > last_e or GAP <= 0:
            continue
        k = int(np.searchsorted(ends, mid + 0.05)) - 1
        if k < 0:
            continue
        w, b, last = spoken[k]
        keep = allowance(w['w'], last, GAP)
        if e - s > keep + 2 * FADE:
            cuts.append((int(round((s + keep / 2) * sr)), int(round((e - keep / 2) * sr))))

    # The sound without the cut middles, each join faded out and in. Cuts are whole samples, so the times below are exact.
    out, at, fade = [], 0, int(sr * FADE)
    ramp = np.linspace(0.0, 1.0, fade, dtype=np.float32)
    for a, z in cuts:
        piece = x[at:a].copy()
        if len(piece) >= fade:
            piece[-fade:] *= ramp[::-1]
        out.append(piece)
        head = x[z:z + fade].copy() * ramp[:len(x[z:z + fade])]
        out.append(head)
        at = z + len(head)
    out.append(x[at:])
    y = np.concatenate(out) if out else x
    removed = np.cumsum([0] + [z - a for a, z in cuts])
    # What was cut, measured: the loudest 20 ms of it. By construction it is under the silence line; said so a run proves it.
    win = int(sr * 0.02)
    loudest = max((float(np.sqrt(np.mean(x[i:i + win] ** 2) + 1e-14)) for a, z in cuts for i in range(a, max(a + 1, z - win), win)), default=1e-7)
    starts = np.array([a for a, _ in cuts])
    scale = [1.0 / TEMPO]  # seconds of paced voice a second of trimmed voice becomes; set from the file once it is written

    def move(t):
        """A time in the voice as spoken to its time in the paced voice; a time inside a cut middle is where the cut begins."""
        n = t * sr
        k = int(np.searchsorted(starts, n, side='right'))
        if k and n < cuts[k - 1][1]:
            return (cuts[k - 1][0] - removed[k - 1]) / sr * scale[0]
        return (n - removed[k]) / sr * scale[0]

    wpm = lambda dur: len(spoken) / (dur / 60) if dur else 0  # noqa: E731
    long_gaps = lambda ws: sum(1 for i in range(len(ws) - 1) if ws[i + 1][0] - ws[i][1] > 0.35)  # noqa: E731
    before = [(w['s'], w['e']) for w, _, _ in spoken]
    after = [(move(s), move(e)) for s, e in before]
    dur0, dur1 = len(x) / sr, len(y) / sr / TEMPO
    line = (f'pace: gap {GAP} s, tempo {TEMPO}: {dur0:.1f} s to {dur1:.1f} s, {wpm(dur0):.0f} to {wpm(dur1):.0f} words a minute, '
          f'{len(cuts)} of {len(runs)} silences shortened by {removed[-1] / sr:.1f} s in all, '
          f'pauses over 0.35 s a minute {long_gaps(before) / (dur0 / 60):.1f} to {long_gaps(after) / (dur1 / 60):.1f} '
          f'(voice level {20 * np.log10(level):.1f} dBFS, silence under {20 * np.log10(level) + FLOOR_DB:.1f}, '
          f'the loudest 20 ms cut {20 * np.log10(loudest):.1f})')
    print(line, flush=True)
    if REPORT:
        return line

    if not paced:
        for stale in ('narration-raw.wav', 'narration-raw.flac'):
            if os.path.exists(os.path.join(DIR, stale)):
                os.remove(os.path.join(DIR, stale))
        # Moved, not copied: no unpaced narration.flac is left beside the paced narration.wav.
        shutil.move(src_wav, os.path.join(DIR, 'narration-raw' + os.path.splitext(src_wav)[1]))
        shutil.copyfile(src_json, raw_json)
    dst = os.path.join(DIR, 'narration.wav')
    if abs(TEMPO - 1.0) < 1e-6:
        sf.write(dst, y, sr)
    else:
        with tempfile.TemporaryDirectory() as td:
            tmp = os.path.join(td, 'tight.wav')
            sf.write(tmp, y, sr)
            r = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af', f'atempo={TEMPO}', '-ar', str(sr), '-ac', '1',
                                os.path.join(td, 'paced.wav')], capture_output=True, text=True)
            if r.returncode != 0:
                sys.exit(f'pace: ffmpeg atempo failed: {r.stderr[-400:]}')
            shutil.move(os.path.join(td, 'paced.wav'), dst)
    dur = sf.info(dst).frames / sr
    scale[0] = dur / (len(y) / sr)  # the tempo as the file came out, so the last word's time is the file's
    for b in N['blocks']:
        for key in ('start', 'end'):
            if key in b:
                b[key] = round(min(dur, move(b[key])), 3)
        for w in b.get('words') or []:
            w['s'], w['e'] = round(min(dur, move(w['s'])), 3), round(min(dur, move(w['e'])), 3)
    N['duration'] = round(dur, 3)
    N['pace'] = {'gap': GAP, 'tempo': TEMPO, 'spoken': round(dur0, 3), 'cuts': len(cuts)}
    json.dump(N, open(os.path.join(DIR, 'narration.json'), 'w'), indent=1)
    return line


if __name__ == '__main__':
    def arg(name, dflt):
        return type(dflt)(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else dflt

    pace(sys.argv[1], arg('--gap', 0.3), arg('--tempo', 1.1), '--report' in sys.argv)
