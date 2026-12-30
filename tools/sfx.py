# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "soundfile"]
# ///
"""
The sounds on the cuts. The owner asked for episodes that move like
Fireship's and said yes to sound effects made once and reused (30 Dec 2026).
The brand's rule is that nothing is drawn, so nothing is sampled either: like
the bed (tools/bed.py) these are computed, six of them, the same in every
film, from a fixed seed, so they carry no third-party licence and a viewer
learns them as the channel's own.

  tick    a cut to a typed surface (a quote, a page, a chart, a map)
  thud    a figure or a statement card landing
  slam    the one card a script sets on Flash
  whoosh  a gag or a title drop, rising into its cut
  pop     a pop's word landing
  blip    a chart's point landing on the word that says it

Each is short, under half a second, nothing above about 5 kHz, and sits well
under the voice: the loudest peaks near -12 dBFS against a voice levelled to
-16 LUFS. tick, blip and pop are pitched on the bed's own scale (A minor
pentatonic), so a sound over the bed is in its key.

  uv run tools/sfx.py <dir>             reads <dir>/sfx.json {duration, events: [{t, kind, gain?}]},
                                        writes <dir>/sfx.wav (48 kHz mono), silent where nothing lands
  uv run tools/sfx.py --sheet out.wav   every sound twice, a second apart, for the ear
  uv run tools/sfx.py --test            what can be measured without one (verify.yml)

The builder cannot hear, so what is checked here is what can be measured
(length, peak, where the energy sits, no click at either end), and the
owner's ear decides whether a film carries them: a script turns them on with
`sfx: on` and nothing does by default.
"""
import json
import sys

import numpy as np
import soundfile as sf

SR = 48000
SEED = 0xAED501  # the set's own seed: the same six sounds in every film


def _t(dur):
    return np.arange(int(dur * SR)) / SR


def _noise(n, lo, hi, rng):
    """White noise kept between lo and hi hertz, with soft edges so the band does not ring."""
    spec = np.fft.rfft(rng.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    edge = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1)  # noqa: E731
    spec *= np.sin(0.5 * np.pi * edge(f, lo * 0.7, lo)) * np.cos(0.5 * np.pi * edge(f, hi, hi * 1.4))
    y = np.fft.irfft(spec, n)
    return y / (np.max(np.abs(y)) + 1e-12)


def _ends(y, attack=0.002, release=0.012):
    """Both ends brought to zero, so no sound starts or stops on a step."""
    a, r = int(attack * SR), int(release * SR)
    y = y.copy()
    y[:a] *= np.linspace(0, 1, a)
    y[-r:] *= np.linspace(1, 0, r)
    return y


def _sweep(t, f):
    """A sine whose pitch follows f(t), in hertz."""
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def tick(rng):
    t = _t(0.07)
    y = 0.7 * np.sin(2 * np.pi * 1760.0 * t) * np.exp(-t / 0.010) + 0.5 * _noise(len(t), 1800, 4500, rng) * np.exp(-t / 0.004)
    return _ends(y, 0.001), 0.0


def _body(t, f, decay):
    """A low hit that a phone can still play: the falling tone, its octave and twelfth under it, and the three pressed
    softly so they grow odd harmonics. A pure 50 to 120 Hz hit is silence on a speaker that starts at 200; a
    third of this one's energy is above 150 Hz (measured)."""
    y = (_sweep(t, f) + 0.7 * _sweep(t, 2 * f) + 0.3 * _sweep(t, 3 * f)) * np.exp(-t / decay)
    return np.tanh(1.8 * y) / np.tanh(1.8)


def thud(rng):
    t = _t(0.28)
    y = _body(t, 85 + 110 * np.exp(-t / 0.03), 0.075) + 0.22 * _noise(len(t), 700, 2400, rng) * np.exp(-t / 0.004)
    return _ends(y, 0.0015, 0.03), 0.0


def slam(rng):
    t = _t(0.46)
    y = _body(t, 68 + 130 * np.exp(-t / 0.045), 0.13) + 0.35 * _noise(len(t), 180, 1300, rng) * np.exp(-t / 0.045)
    return _ends(y, 0.0015, 0.05), 0.0


def whoosh(rng):
    """Noise carried up from 450 Hz to 3 kHz, swelling to its peak and gone 60 ms after: the peak is put on the cut."""
    dur, peak = 0.40, 0.31
    t = _t(dur)
    body = _noise(len(t), 30, 500, rng) * _sweep(t, 450 * (3000 / 450) ** np.clip(t / peak, 0, 1.15))
    env = np.where(t < peak, (t / peak) ** 2.2, np.exp(-(t - peak) / 0.022))
    return _ends(body * env, 0.01, 0.02), peak


def pop(rng):
    t = _t(0.11)
    y = _sweep(t, 523.25 * 2 ** np.clip(t / 0.045, 0, 1)) * np.exp(-t / 0.028)
    return _ends(y, 0.003), 0.0


def blip(rng):
    t = _t(0.34)
    y = 0.65 * np.sin(2 * np.pi * 1318.51 * t) * np.exp(-t / 0.065) + 0.35 * np.sin(2 * np.pi * 1760.0 * t) * np.exp(-t / 0.045)
    return _ends(y, 0.002, 0.04), 0.0


# name -> (maker, peak level): the loudest, the slam, peaks near -11 dBFS; a tick near -19.
SOUNDS = {'tick': (tick, 0.11), 'thud': (thud, 0.22), 'slam': (slam, 0.28), 'whoosh': (whoosh, 0.14), 'pop': (pop, 0.16), 'blip': (blip, 0.12)}


def sound(kind):
    """(samples at its level, seconds from its start to the moment it lands on)."""
    make, level = SOUNDS[kind]
    y, anchor = make(np.random.default_rng([SEED, sorted(SOUNDS).index(kind)]))
    return (y / np.max(np.abs(y)) * level).astype(np.float32), anchor


def track(events, duration):
    """One track of `duration` seconds with each event's sound landing at its time."""
    out = np.zeros(int(duration * SR) + 1, dtype=np.float32)
    made = {}
    for e in events:
        if e['kind'] not in made:
            made[e['kind']] = sound(e['kind'])
        y, anchor = made[e['kind']]
        s = int(round((e['t'] - anchor) * SR))
        y = y * float(e.get('gain', 1.0))
        if s < 0:
            y, s = y[-s:], 0
        y = y[:max(0, len(out) - s)]
        out[s:s + len(y)] += y
    return np.tanh(out / 0.9) * 0.9  # two sounds on one frame add; this keeps the sum under full scale without a hard edge


def test():
    """What can be measured without an ear: each sound short, at its level, clean at both ends, nothing harsh, the same
    on every run, and landing on its time in a track."""
    fails = []
    for k, (_, level) in SOUNDS.items():
        y, anchor = sound(k)
        y2, _ = sound(k)
        spec = np.abs(np.fft.rfft(y)) ** 2
        f = np.fft.rfftfreq(len(y), 1 / SR)
        checks = [
            (len(y) / SR <= 0.5, f'runs {len(y) / SR:.2f} s; a sound on a cut is under half a second'),
            (abs(float(np.max(np.abs(y))) - level) < 1e-4, f'peaks at {float(np.max(np.abs(y))):.3f}, not its level {level}'),
            (abs(float(y[0])) < 1e-4 and abs(float(y[-1])) < 1e-4, 'starts or stops on a step, which clicks'),
            (float(spec[f > 5000].sum() / spec.sum()) < 0.01, 'has more than a hundredth of its energy above 5 kHz'),
            (np.array_equal(y, y2), 'is not the same sound twice'),
            (level <= 0.3, f'peaks at {20 * np.log10(level):.1f} dBFS; the set stays under -10'),
        ]
        if k in ('thud', 'slam'):
            checks.append((float(spec[f > 150].sum() / spec.sum()) > 0.25, 'has under a quarter of its energy above 150 Hz, so a phone plays almost none of it'))
        tr = track([{'t': 1.0, 'kind': k}], 2.0)
        lands = (int(np.argmax(np.abs(tr))) / SR)
        want = 1.0 - anchor + int(np.argmax(np.abs(y))) / SR
        checks.append((abs(lands - want) < 0.002, f'lands at {lands:.3f} s in a track that asked for {want:.3f}'))
        fails += [f'{k} {msg}' for good, msg in checks if not good]
    both = track([{'t': 0.5, 'kind': 'slam'}, {'t': 0.5, 'kind': 'slam'}, {'t': 0.5, 'kind': 'slam'}, {'t': 0.5, 'kind': 'slam'}], 1.5)
    if float(np.max(np.abs(both))) >= 0.9:
        fails.append('four slams on one frame reach full scale')
    early = track([{'t': 0.1, 'kind': 'whoosh'}, {'t': 1.45, 'kind': 'slam'}], 1.5)  # one starts before 0, one runs past the end
    if len(early) != int(1.5 * SR) + 1:
        fails.append('a sound at the edge changed the track\'s length')
    for line in fails:
        print('sfx: ' + line)
    print(f'sfx: {"FAILED, " + str(len(fails)) + " fault(s)" if fails else "six sounds, each short, at its level, clean at both ends and on its time"}')
    return 1 if fails else 0


if __name__ == '__main__':
    if '--test' in sys.argv:
        sys.exit(test())
    if '--sheet' in sys.argv:
        order, ev, t = ['tick', 'thud', 'slam', 'whoosh', 'pop', 'blip'], [], 0.6
        for k in order:
            ev += [{'t': t, 'kind': k}, {'t': t + 1.0, 'kind': k}]
            t += 2.6
        sf.write(sys.argv[sys.argv.index('--sheet') + 1], track(ev, t), SR, subtype='PCM_16')
        print('sfx: the sheet, each twice, a second apart: ' + ', '.join(order))
    else:
        d = sys.argv[1]
        J = json.load(open(f'{d}/sfx.json'))
        bad = sorted({e['kind'] for e in J['events']} - set(SOUNDS))
        if bad:
            sys.exit(f'sfx: no sound called {", ".join(bad)}; the set is {", ".join(sorted(SOUNDS))}')
        sf.write(f'{d}/sfx.wav', track(J['events'], J['duration']), SR, subtype='PCM_16')
        n = {}
        for e in J['events']:
            n[e['kind']] = n.get(e['kind'], 0) + 1
        print(f'sfx: {len(J["events"])} sounds over {J["duration"]:.1f} s (' + ', '.join(f'{v} {k}' for k, v in sorted(n.items())) + ')')
