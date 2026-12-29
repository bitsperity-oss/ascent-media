"""Mix short grade-six gestures from the private Sound effect recordings.

The masters and temporary listening reels belong in .look. A work ships a
single shared Ogg file with one independent Opus stream per gesture.
"""
from functools import lru_cache
import json
from pathlib import Path
import subprocess as sp

import numpy as np
from scipy import signal
from scipy.io import wavfile

RATE = 48000
STUDIO = Path(".look/math/tonstudio-6")
DEST = Path("shared/math/audio/six")
DEST.mkdir(exist_ok=True, parents=True)
rng = np.random.default_rng(625091)
bank = {}


def samples(t):
    return round(RATE*t)


def fade(x, attack, release):
    a = min(samples(attack), len(x))
    b = min(samples(release), len(x))
    if a:
        x[:a] *= np.sin(np.linspace(0, np.pi/2, a))**2
    if b:
        x[-b:] *= np.cos(np.linspace(0, np.pi/2, b))**2
    return x


def filter_band(x, lo, hi):
    return signal.sosfilt(signal.butter(2, (lo, hi), btype="bandpass", fs=RATE, output="sos"), x)


@lru_cache(None)
def original(key):
    sr, x = wavfile.read(STUDIO / "master" / key / "original.wav")
    if sr != RATE:
        raise ValueError("Samplerate")
    return x.mean(axis=1)/32768


def piece(file, start, end, lo=72, hi=13000, attack=.006, release=.039):
    x = filter_band(original(file)[samples(start):samples(end)], lo, hi)
    x = fade(x, attack, release)
    # Retain short peaks, while keeping the handle on each source comparable.
    power = np.sqrt(np.mean(x[:len(x)//480*480].reshape(-1, 480)**2, axis=1))
    return x/np.max(power)


# Edit handles. Each take starts and ends at rest. The first stretch
# of the stream recording contains a distant voice and is never used.
dry = {
    "seed": piece("table", .339, .535, 135, 9400, .003, .026),
    "spill": piece("table", .348, 1.21, 100, 9900),
    "oak": piece("table", 4.028, 4.46, 84, 8800, .003),
    "bolt": piece("table", 3.704, 3.88, 130, 7300),
    "paper": piece("table", 6.933, 7.63, 145, 7500, .045, .12),
    "feather": piece("table", 9.91, 11.417, 143, 6400, .12, .29),
    "drop": piece("table", 13.574, 14.19, 110, 10800),
    "pour": piece("table", 17.834, 20.955, 100, 12000, .17, .42),
    "bubble": piece("table", 19.57, 20.11, 130, 11500, .031),
    "dew": piece("table", 21.31, 21.86, 145, 13000),
    "felt": piece("glow", .36, 2.48, 80, 11500, .011, .31),
    "glass": piece("glow", 6.278, 9.06, 110, 10300, .012, .35),
    "bowl": piece("glow", 13.14, 16.02, 115, 12800, .012, .29),
    "spark": piece("glow", 20.93, 24.62, 730, 7800, .11, .33),
    "bells": piece("glow", 21.33, 22.26, 820, 7400, .064, .22),
    "leaves": piece("leaves", .45, 8.67, 96, 7200, .7, 1.2),
    "rain": piece("leaves", 19.18, 27.5, 105, 8520, .6, 1.24),
    "stream": piece("grove", 10.36, 17.95, 119, 11100, .55, 1),
    "pencil": piece("werkbank", 2.26, 3.13, 470, 8400, .058, .15),
    "shade": piece("werkbank", .23, 1.15, 310, 7100, .039, .1),
    "sweep": piece("table", 7.57, 8.53, 89, 7200, .022, .095),
    "pour2": piece("table", 18.39, 19.77, 95, 8900, .076, .28),
    "tap": piece("werkbank", 19.67, 20.12, 118, 8200, .009, .063),
    "snip2": piece("werkbank", 7.33, 7.82, 333, 8250, .012, .12),
    "snip": piece("werkbank", 5.716, 6.121, 260, 7300),
    "crust": piece("werkbank", 11.31, 13.75, 135, 8700, .075, .29),
    "ball": piece("werkbank", 17.34, 19.87, 100, 8000, .055, .061),
    "string": piece("saite", .348, 4.47, 111, 13000, .003, .71),
    "far": piece("donner", .574, 5.85, 37, 2300, .034, .38),
    "near": piece("donner", 8.44, 13.93, 46, 2700, .025, .48),
}
# A diffuse short tail, primarily in the midrange. Direct sound stays
# mono-compatible. No self-sustaining playback or added room under speech.
def room(channel):
    n = samples(.79)
    t = np.arange(n)/RATE
    air = filter_band(rng.normal(size=n), 220, 5200)
    air *= np.exp(-10*t) * np.minimum(1, np.maximum(0, t-.019)*40)
    air /= np.linalg.norm(air)
    for lag, amp in ((.014+channel*.004, .54), (.033-channel*.009, .36), (.051+channel*.007, -.19)):
        air[samples(lag)] += amp
    return air


rooms = [room(i) for i in [0, 1]]


def mix(name, duration, level, events, space=.14, release=.17):
    # Source, offset, gain, rate, stereo position, optional length and reverse.
    lanes = np.zeros((2, samples(duration)))
    for src, when, gain, rate, pan, *tail in events:
        original_sound = dry[src][::1 if rate > 0 else -1]
        rate = abs(rate)
        if rate > 1.15:
            original_sound = signal.sosfilt(signal.butter(3, min(16000, 20200/rate), fs=RATE, output="sos"), original_sound)
        size = min(samples(tail[0]) if tail else len(lanes[0]), round((len(original_sound)-1)/rate), len(lanes[0])-samples(when))
        x = np.interp(np.arange(size)*rate, np.arange(len(original_sound)), original_sound)
        x = fade(x, .006, min(.22, size/RATE*.35))
        for c in (0, 1):
            start = samples(when)
            lanes[c,start:start+size] += gain*x*np.sqrt(1+pan*(2*c-1))
    for c in (0, 1):
        lanes[c] += signal.fftconvolve(lanes[c], rooms[c])[:lanes.shape[1]]*space
        fade(lanes[c], .003, min(release, duration*.36))
    # A 50 ms window catches a short pluck. Matching whole-clip power would
    # boost the attack of a long resonance every time we lengthen its tail.
    length = lanes.shape[1]//2400
    peak = np.max(np.abs(lanes))
    body = np.max(np.sqrt(np.mean(lanes[:,:length*2400].reshape(2, length, 2400)**2, axis=(0, 2))))
    lanes *= min(.57/peak, 10**(level/20)/body)
    bank[name] = lanes.T.astype("<f4")


# A finger on wood, polished pieces, paper, air, water.
mix("tap", .34, -26, [("seed", 0, .47, 1.23, .03), ("felt", .012, .82, 1.78, -.03, .23)])
mix("tap2", .35, -26, [("bolt", 0, .39, 1.09, -.06), ("felt", .008, 1, 1.49, .04, .26)])
mix("stone", .62, -23.5, [("oak", 0, 1, 1.14, .09), ("seed", .074, .39, .87, -.14), ("glass", .011, .47, 1.5, .03, .35)])
mix("scatter", .83, -23.8, [("spill", 0, 1, 1.1, -.28), ("seed", .052, .7, 1.41, -.1), ("bolt", .139, .53, 1.12, .07),
                          ("seed", .229, .59, .87, .21), ("spill", .254, .71, 1.47, .31), ("felt", .442, .45, 1.49, .25, .31)])
mix("paper", .69, -26, [("paper", 0, 1, .87, -.17), ("paper", .12, .51, -1.3, .21), ("leaves", .014, .66, 2, 0, .51)])
mix("line", .87, -27, [("pencil", 0, .76, 1.11, -.07), ("leaves", .002, .1, 1.6, .16),
                      ("felt", .43, .14, 2.41, .15), ("glass", .006, .36, -3.44, .19)], .14, .21)
mix("wing", 1.49, -27.8, [("feather", 0, .87, -.84, -.32), ("leaves", 0, .78, .87, .23),
                         ("feather", .13, .52, .87, .2), ("spark", .211, .125, 1.31, .49)], release=.53)
mix("wind", 6.55, -29, [("leaves", 0, .88, .89, -.54), ("leaves", .26, .65, -1.14, .61)], release=1.48)
mix("flow", 5.85, -28, [("stream", 0, .72, 1, .42), ("stream", .124, .47, -.86, -.6),
                         ("pour", .31, .35, .91, -.31)], release=1.11)
mix("rain", 6.25, -29, [("rain", 0, .76, .9, -.52), ("rain", .34, .6, -1.22, .58),
                         ("stream", .17, .185, 1.1, -.2)], release=1.27)
mix("water", 1.18, -23.5, [("bubble", 0, 1, .84, -.16), ("pour", 0, .7, 1.4, .14),
                          ("drop", .056, .45, .55, .1), ("dew", .13, .63, 1.1, .26)], release=.33)
mix("drop", .67, -24, [("dew", 0, .38, 1, -.21), ("drop", .01, .66, .72, 0), ("bowl", .014, .33, 2.495, .08)])
mix("turn", 1.07, -24.5, [("leaves", 0, 1.06, 1.9, -.27), ("feather", .01, .29, -1.62, .21),
                         ("paper", .16, .69, .91, .21), ("oak", .647, .51, .87, 0)])
mix("lock", .63, -23.1, [("bolt", 0, .55, 1, -.2), ("oak", .032, 1, .96, .14), ("felt", .038, .74, 1.33, .01, .45)])
mix("glint", 1.49, -25, [("glass", .002, .8, 2.496, .03), ("bells", .012, .206, 1.17, .29),
                         ("drop", 0, .19, .86, -.19), ("bowl", .003, .27, 2.973, -.07)], .23, .51)
mix("reveal", 3.18, -23.5, [("leaves", 0, .32, .94, -.36, 1.7), ("spark", .09, .184, .94, .43),
                            ("bowl", .03, .65, -2.91, -.23), ("felt", .744, .94, 1.33, -.15),
                            ("glass", .825, .69, 1.496, .16), ("bells", .882, .17, .91, -.4)], .27, .73)
# Feedback. A hint opens quietly, a correction is a soft landing on felt.
mix("show", .82, -25.7, [("paper", 0, .64, .88, -.16), ("bells", .011, .103, .92, .16), ("felt", .068, .47, 1.98, 0, .37)])
mix("compare", .67, -25.8, [("paper", .01, .41, 1.3, -.22), ("seed", 0, .61, .97, .04), ("felt", .043, .71, 1.49, .06)])
mix("again", .38, -30, [("paper", 0, .45, 1.27, .11), ("felt", .003, .67, 1.13, -.09, .25)], .07)
mix("check", 1.42, -21.4, [("seed", 0, .38, .88, -.14), ("felt", 0, 1, 1.987, -.2),
                         ("glass", .109, .83, 2.235, .09), ("bells", .107, .164, 1.07, .28),
                         ("bowl", .132, .19, 2.974, .26)], .23, .4)
mix("check2", 1.39, -21.4, [("dew", 0, .19, 1.28, .12), ("glass", .007, .76, 1.498, .06), ("felt", .014, .64, .991, .03),
                            ("felt", .097, 1, 3.319, -.16), ("drop", .105, .31, .72, -.13),
                            ("bells", .071, .145, .86, -.29)], .24, .45)
mix("check3", 1.62, -21.4, [("oak", 0, .205, 1.52, -.11), ("felt", .005, 1, 1.33, -.15),
                            ("bowl", .116, .76, 1.984, .11), ("glass", .146, .32, 2.985, .19),
                            ("spark", .091, .146, 1.37, .36)], .24, .55)
mix("close", 2.67, -20.4, [("spill", 0, .25, 1.23, -.24), ("felt", .006, .82, 1.33, -.17),
                           ("glass", .079, .66, 1.495, -.06), ("bowl", .18, .66, 2.49, .18),
                           ("felt", .323, .7, 3.984, .21), ("bowl", .333, .42, 2.98, .13), ("glass", .327, .63, 1.49, -.09),
                           ("drop", .31, .21, .86, .16), ("spark", .24, .156, 1.08, -.37),
                           ("leaves", .107, .052, .96, .42)], .27, .71)

# Object sounds and two experiments. A single pluck is replayed at
# exactly inverse string-length ratios in 6D11. 6G13 has silent flashes.
mix("snip", .57, -26, [("snip", 0, .93, .93, -.03), ("paper", .08, .33, 1.64, .18)], .08)
mix("crust", 1.36, -26, [("crust", 0, 1, 1.5, -.11), ("oak", 1.07, .19, 1.59, .12)], .08)
mix("roll", 2.11, -25, [("ball", 0, .76, 1.25, .02), ("felt", 1.875, .14, 1.12, .02)], .18)
mix("string", 2.46, -21.4, [("string", 0, 1, 1.5, 0)], .15, .55)
mix("thunder", 5.18, -21.8, [("far", 0, .91, 1.09, -.12), ("near", .107, .63, 1.16, .15),
                             ("far", .008, .29, 2.22, .09)], .24, .93)

# Second strokes. Repeated actions keep their material and on-screen
# timing, but fingers don't shift exactly the same grains twice.
mix("stone2", .57, -23.5, [("tap", 0, .87, 1.17, .12), ("oak", .022, .55, 1.08, -.08),
                           ("felt", .012, .37, 1.49, .03, .4)], .12)
mix("scatter2", .84, -23.8, [("bolt", 0, .86, 1.03, -.25), ("seed", .088, .58, 1.32, .1),
                            ("spill", .106, .93, 1.21, .12), ("tap", .273, .52, .87, .29),
                            ("oak", .328, .55, 1.24, .19), ("felt", .343, .24, 1.24, .21, .31)])
mix("line2", .89, -27, [("shade", 0, .89, 1.08, -.04), ("pencil", .03, .35, -1.23, .12),
                        ("glass", .031, .22, -3.12, .04), ("felt", .536, .13, 2.18, -.03)], .1, .2)
mix("paper2", .66, -26, [("sweep", 0, 1, 1.52, -.11), ("feather", .022, .46, .75, .2, .54),
                         ("paper", .067, .28, -1.47, .12)])
mix("lock2", .6, -23.1, [("seed", 0, .5, 1.26, -.05), ("bolt", .031, .78, .88, .11),
                         ("oak", .016, .86, .94, -.01), ("felt", .045, .78, 1.33, .02, .44)])
mix("turn2", 1.05, -24.5, [("feather", 0, .74, 1.4, -.27), ("sweep", .082, .62, -.87, .26),
                           ("paper", .24, .47, 1.45, .16), ("tap", .632, .59, 1.2, 0)])
mix("water2", 1.17, -23.5, [("pour2", 0, .87, 1.16, .08), ("bubble", .116, .67, 1.09, -.12),
                            ("dew", .031, .47, .95, -.15), ("stream", .061, .31, 1.45, -.21)], release=.36)
mix("snip2", .57, -26, [("snip2", 0, .9, 1, .06), ("sweep", .05, .26, 1.57, -.17)], .08)
mix("drop2", .68, -24, [("dew", 0, .56, .92, .13), ("drop", .009, .79, .84, -.13),
                       ("glass", .013, .42, 2.12, .09, .59)], .21)

# Chained Ogg. Each hand movement is a complete, independently seekable
# stereo recording. One request for the bank, one small decode per new sound.
payload = bytearray()
offsets = {}
for serial, (name, wave) in enumerate(bank.items(), start=1):
    part = sp.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(RATE), "-ac", "2",
                   "-i", "pipe:0", "-map_metadata", "-1", "-c:a", "libopus", "-b:a", "64k",
                   "-frame_duration", "20", "-compression_level", "10", "-bitexact",
                   "-serial_offset", str(serial), "-f", "ogg", "pipe:1"],
                  input=wave.tobytes(), stdout=sp.PIPE, check=True).stdout
    if not part.startswith(b"OggS") or int.from_bytes(part[14:18], "little") != serial:
        raise ValueError(f"{name} · unerwartete Seriennummer im Ogg-Strom")
    start = len(payload)
    payload.extend(part)
    offsets[name] = [start, len(payload), len(wave)/RATE]

(DEST / "tal.ogg").write_bytes(payload)
(DEST / "gestures.js").write_text(
    "// Generated by tools/math/tonstudio/tal.py · [start byte, end byte (exclusive), seconds]\n"
    "export const gestures={\n" +
    ",\n".join(f"  {name}:{json.dumps(row)}" for name, row in offsets.items()) +
    "\n};\n", encoding="utf-8")
print(len(offsets), sum(len(x) for x in bank.values())/RATE, len(payload), "Bytes")
