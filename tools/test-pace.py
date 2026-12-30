# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "soundfile"]
# ///
"""The pace, tested on a voice whose every word is known.

tools/pace.py cuts sound out of a narration and moves every word's time with
it, and a film's cuts, charts and pops land on those times. So this builds a
narration of tone bursts, one a word, each at its own pitch, with the pauses
a script makes (inside a phrase, after a comma, after a sentence, between
blocks) and a faint room tone in some of them, as the channel's voice has.
Then it paces it and asks: is every word still whole (its burst's energy,
at its pitch, where the new time says it is); did each pause come down to
its allowance and no further; was nothing louder than the silence line cut;
is a second pacing made from the voice and not from the first; and does
`--gap 0 --tempo 1` put the voice back byte for byte.

  uv run -q tools/test-pace.py        (verify.yml)
The tempo is tested only where ffmpeg is on the PATH; the cuts need none.
"""
import filecmp
import json
import os
import shutil
import sys
import tempfile

import numpy as np
import soundfile as sf

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pace as P  # noqa: E402

SR = 24000
fails = []


def ok(cond, msg):
    if not cond:
        fails.append(msg)


def voice():
    """(samples, narration) for three blocks of tone bursts."""
    rng = np.random.default_rng(7)
    script = [  # each block: (word, seconds of sound, seconds of pause after it, room tone in the pause?)
        [('One', 0.22, 0.05, False), ('number,', 0.30, 0.50, True), ('then', 0.18, 0.40, True), ('another.', 0.34, 0.90, True),
         ('Short', 0.25, 0.06, False), ('words', 0.20, 0.04, False), ('run', 0.16, 0.03, False), ('on.', 0.3, 0.0, False)],
        [('A', 0.12, 0.05, False), ('second', 0.3, 0.7, False), ('block', 0.28, 0.02, False), ('ends', 0.22, 0.05, False), ('here.', 0.3, 0.0, False)],
        [('Last', 0.26, 0.6, True), ('one.', 0.4, 0.0, False)],
    ]
    x, blocks, t, k = [np.zeros(int(0.9 * SR), dtype=np.float32)], [], 0.9, 0
    for bi, block in enumerate(script):
        words, start = [], t
        for w, dur, gap, tone in block:
            n = int(dur * SR)
            f = 180 + 37 * k  # each word its own pitch, so a word found at the wrong place is seen
            burst = 0.3 * np.sin(2 * np.pi * f * np.arange(n) / SR) * np.hanning(n) ** 0.25
            x.append(burst.astype(np.float32))
            words.append({'w': w, 's': round(t, 3), 'e': round(t + dur, 3), 'f': f})
            t += dur
            g = int(gap * SR)
            x.append(((rng.standard_normal(g) * 0.0012) if tone else np.zeros(g)).astype(np.float32))  # room tone near -58 dBFS
            t += gap
            k += 1
        blocks.append({'i': bi, 'kind': 'p', 'start': round(start, 3), 'end': round(t, 3), 'words': words})
        x.append(np.zeros(int(0.8 * SR), dtype=np.float32))  # the gap the narrator leaves between blocks
        t += 0.8
    x = np.concatenate(x)
    return x, {'voice': 'test', 'speed': 1.0, 'model': 'tones', 'sr': SR, 'duration': round(len(x) / SR, 3), 'blocks': blocks}


def energy_at(y, s, e, f):
    """The share of the stretch's energy that is at pitch f: near 1 for the word's own burst, near 0 for another's."""
    seg = y[int(s * SR):int(e * SR)]
    if len(seg) < 64:
        return 0.0
    n = np.arange(len(seg)) / SR
    at = abs(np.dot(seg, np.exp(-2j * np.pi * f * n))) ** 2 / len(seg)
    return float(2 * at / (np.sum(seg ** 2) + 1e-12))


def words_of(N):
    return [w for b in N['blocks'] for w in b['words']]


def check(d, raw, gap, tempo):
    N = json.load(open(os.path.join(d, 'narration.json')))
    y, sr = sf.read(os.path.join(d, 'narration.wav'), dtype='float32')
    ok(sr == SR, f'{gap}/{tempo}: the paced file is at {sr} Hz')
    ok(abs(N['duration'] - len(y) / SR) < 0.002, f'{gap}/{tempo}: duration {N["duration"]} but the file runs {len(y) / SR:.3f}')
    ok(N.get('pace', {}).get('gap') == gap and N['pace'].get('tempo') == tempo, f'{gap}/{tempo}: narration.json says pace {N.get("pace")}')
    rw, pw = words_of(raw), words_of(N)
    for a, b in zip(rw, pw):
        # the word, whole: its own pitch fills the stretch its new times name, for as long as it was spoken (over the tempo)
        ok(abs((b['e'] - b['s']) - (a['e'] - a['s']) / tempo) < 0.012, f'{gap}/{tempo}: "{a["w"]}" ran {a["e"] - a["s"]:.3f} s and now {b["e"] - b["s"]:.3f}')
        share = energy_at(y, b['s'] + 0.01, b['e'] - 0.01, a['f'] * (1 if tempo == 1 else 1))
        ok(share > 0.8, f'{gap}/{tempo}: "{a["w"]}" is not at its new time {b["s"]}-{b["e"]} (its pitch carries {share:.2f} of the sound there)')
    for i in range(len(pw) - 1):
        ok(pw[i]['e'] <= pw[i + 1]['s'] + 1e-6, f'{gap}/{tempo}: "{pw[i]["w"]}" ends after "{pw[i + 1]["w"]}" starts')
    # each pause: no longer than its allowance where it was longer, and never shorter than it was or than its allowance
    flat = [(w, b, k == len(b['words']) - 1) for b in raw['blocks'] for k, w in enumerate(b['words'])]
    for i in range(len(flat) - 1):
        w, _, last = flat[i]
        was = flat[i + 1][0]['s'] - w['e']
        now = (pw[i + 1]['s'] - pw[i]['e']) * tempo
        keep = P.allowance(w['w'], last, gap)
        if was > keep + 0.08 + 0.02:
            ok(now <= keep + 0.03, f'{gap}/{tempo}: the pause after "{w["w"]}" was {was:.2f} s and is still {now:.2f}, past its {keep:.2f}')
            ok(now >= keep - 0.03, f'{gap}/{tempo}: the pause after "{w["w"]}" is {now:.2f} s, under its allowance of {keep:.2f}')
        else:
            ok(abs(now - was) < 0.03, f'{gap}/{tempo}: the pause after "{w["w"]}" was {was:.2f} s, inside its allowance, and is now {now:.2f}')
    return N


with tempfile.TemporaryDirectory() as d:
    x, raw = voice()
    sf.write(os.path.join(d, 'narration.wav'), x, SR)
    json.dump(raw, open(os.path.join(d, 'narration.json'), 'w'), indent=1)
    shutil.copyfile(os.path.join(d, 'narration.wav'), os.path.join(d, 'first.wav'))
    shutil.copyfile(os.path.join(d, 'narration.json'), os.path.join(d, 'first.json'))

    line = P.pace(d, 0.3, 1.0)
    loud = float(line.split('the loudest 20 ms cut ')[1].rstrip(')'))
    line_at = float(line.split('silence under ')[1].split(',')[0])
    ok(loud <= line_at + 1.0, f'something at {loud} dBFS was cut; the silence line is {line_at}')
    a = check(d, raw, 0.3, 1.0)
    ok(a['duration'] < raw['duration'] - 2.0, f'0.3/1.0 took only {raw["duration"] - a["duration"]:.2f} s out of a voice with 3.5 s of long pauses')
    ok(os.path.exists(os.path.join(d, 'narration-raw.wav')) and filecmp.cmp(os.path.join(d, 'narration-raw.wav'), os.path.join(d, 'first.wav'), shallow=False),
       'the voice as spoken was not kept beside the paced one')

    # a second pacing starts from the voice, not from the first pacing
    P.pace(d, 0.15, 1.0)
    b = check(d, raw, 0.15, 1.0)
    ok(b['duration'] < a['duration'], 'a tighter gap did not shorten the narration')
    P.pace(d, 0.3, 1.0)
    c = json.load(open(os.path.join(d, 'narration.json')))
    ok(c == a, 'pacing 0.3, then 0.15, then 0.3 again does not give the first 0.3 back: a pacing was made from a pacing')

    if shutil.which('ffmpeg'):
        P.pace(d, 0.3, 1.1)
        t = check(d, raw, 0.3, 1.1)
        ok(abs(t['duration'] - a['duration'] / 1.1) < 0.05, f'tempo 1.1 gave {t["duration"]} s from {a["duration"]}')
    else:
        print('test-pace: no ffmpeg here, so the tempo is not tested')

    # the voice as spoken, put back byte for byte, and nothing left beside it
    P.pace(d, 0, 1.0)
    ok(filecmp.cmp(os.path.join(d, 'narration.wav'), os.path.join(d, 'first.wav'), shallow=False), 'gap 0, tempo 1 did not put the sound back byte for byte')
    ok(filecmp.cmp(os.path.join(d, 'narration.json'), os.path.join(d, 'first.json'), shallow=False), 'gap 0, tempo 1 did not put narration.json back byte for byte')
    ok(not any(f.startswith('narration-raw') for f in os.listdir(d)), 'a kept copy was left behind after the voice was put back')

    # a fresh narration is never passed over for an older kept one
    P.pace(d, 0.3, 1.0)
    x2 = x.copy(); x2[:] *= 0.5
    sf.write(os.path.join(d, 'narration.wav'), x2, SR)
    json.dump(raw, open(os.path.join(d, 'narration.json'), 'w'), indent=1)
    P.pace(d, 0.3, 1.0)
    kept, _ = sf.read(os.path.join(d, 'narration-raw.wav'), dtype='float32')
    ok(abs(float(np.max(np.abs(kept))) - float(np.max(np.abs(x2)))) < 1e-3, 'a narration spoken afresh was paced from the copy kept of the one before it')

for f in fails:
    print('test-pace: ' + f)
print(f'test-pace: {"FAILED, " + str(len(fails)) + " fault(s)" if fails else "the words are whole, on their times, and the pauses at their allowance"}')
sys.exit(1 if fails else 0)
