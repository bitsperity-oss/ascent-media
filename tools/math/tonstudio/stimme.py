"""Cut private German studio takes at breaths and lay them against the picture.

Optional authoring tool only. Run at repository root with Python, NumPy,
SciPy and ffmpeg. Never load a model, upload a voice, or touch a .dat here.
A take sheet in .look has rows of {id, at, start, end, text}. Times are
seconds. 'at' refers to the picture, 'start' and 'end' to the dry take.
Later sheets may replace individual lines. Listen before committing.
"""

import argparse
import json
from pathlib import Path
import re
import subprocess as sp

import numpy as np
from scipy import signal
from scipy.io import wavfile

STUDIO = Path(".look/math/tonstudio-6")
RATE = 48000
HOP = RATE // 100
WINDOW = signal.butter(2, 73, "highpass", fs=RATE, output="sos")


def rms(blocks):
    return np.sqrt(np.mean(blocks * blocks, axis=-1) + 1e-14)


def breath(power, expected):
    # Seek the middle of a quiet interval, keeping both adjacent breaths.
    center = round(100 * expected)
    a = max(0, center - 43)
    b = min(len(power), center + 43)
    cost = np.convolve(power[a:b], np.ones(12) / 12, mode="valid")
    distance = np.arange(len(cost)) + a + 6 - center
    j = np.argmin(cost + (distance / 50) ** 2 * .00048)
    return int(a + 6 + j), float(cost[j])


def slices(key, wanted):
    if not re.fullmatch(r"[a-z0-9-]+", key):
        raise ValueError(key)
    sheet = json.loads((STUDIO / "source" / (key + ".json")).read_text(encoding="utf-8"))
    rows = sheet["rows"]
    if wanted and not any(r["id"] in wanted for r in rows):
        return
    rate, pcm = wavfile.read(STUDIO / "master" / key / "original.wav")
    if rate != RATE or pcm.dtype != np.int16 or abs(sheet["duration"] - len(pcm) / rate) > .05:
        raise ValueError("Format oder Länge der Aufnahme " + key)
    mono = signal.sosfilt(WINDOW, pcm.mean(axis=1) / 32768)
    power = rms(mono[:len(mono) // HOP * HOP].reshape(-1, HOP))
    cuts = [0]
    for left, right in zip(rows, rows[1:]):
        if left["end"] > right["start"]:
            raise ValueError("Überlappende Aufnahmen " + key)
        cut, level = breath(power, (left["end"] + right["start"]) / 2)
        if level > .004:
            print("Schnitt anhören", key, right["id"], right["at"], cut / 100, round(20*np.log10(level), 1))
        cuts.append(cut)
    cuts.append(len(power))
    for row, left, right in zip(rows, cuts, cuts[1:]):
        name, at = row["id"], row["at"]
        if row.get("omit") or wanted and name not in wanted:
            continue
        if not re.fullmatch(r"[a-l]\d\d", name) or not row["text"].strip():
            raise ValueError(row)
        active = power[left:right]
        threshold = max(.0016, min(.006, np.quantile(active, .95)*.052))
        voiced = np.where(active > threshold)[0]
        if len(voiced) < 14:
            raise ValueError(f"Stille statt Sprache {name} {at}")
        # A crop on the private take sheet is for an audible extraneous noise.
        lo = max(left, left + voiced[0] - 14, round(100*row.get("in", 0)))
        hi = min(right, left + voiced[-1] + 26, round(100*row.get("out", sheet["duration"])))
        y = mono[lo*HOP:hi*HOP].copy()
        if len(y) < .25*RATE:
            raise ValueError("Zu kurzer Schnitt")
        y[:960] *= np.sin(np.linspace(0, np.pi/2, 960))**2
        y[-2400:] *= np.cos(np.linspace(0, np.pi/2, 2400))**2
        yield name, at, row["text"], y, key, lo/100, hi/100


def tighten_pauses(y, seconds):
    """Shorten long internal rests only when a delivery slightly overruns."""
    excess = len(y) - round(seconds*RATE)
    if excess <= 0:
        return y
    quiet = rms(y.reshape(-1, HOP)) < .003
    gaps = np.where(np.diff(np.r_[False, quiet, False]))[0].reshape(-1, 2)
    for begin, end in reversed(gaps):
        if begin == 0 or end == len(quiet):
            continue
        take = min(excess, int(end-begin-24)*HOP)
        if take <= 0:
            continue
        mid = ((begin+end)*HOP-take)//2
        y[mid-HOP:mid] *= np.linspace(1, 0, HOP)
        y[mid+take:mid+take+HOP] *= np.linspace(0, 1, HOP)
        y = np.r_[y[:mid], y[mid+take:]]
        excess -= take
        if not excess:
            break
    return y


def level(y):
    # Match the spoken body, not the length of the thoughtful pause.
    frame = rms(y[:len(y)//HOP*HOP].reshape(-1, HOP))
    body = rms(frame[frame > max(.001, np.quantile(frame, .96)*.13)])
    gain = min(.108 / body, 6)
    x = y * gain
    # Soft knee only on rare plosives. No constant noise gate.
    return np.sign(x)*np.where(abs(x) < .55, abs(x), .55+.24*np.tanh((abs(x)-.55)/.24))


def encode(path, take):
    sp.run(["ffmpeg", "-nostdin", "-loglevel", "error", "-f", "f32le", "-ar", str(RATE),
            "-ac", "1", "-i", "pipe:0", "-map_metadata", "-1", "-c:a", "libopus",
            "-b:a", "44k", "-compression_level", "10", "-application", "audio",
            "-frame_duration", "40", "-bitexact", "-f", "ogg", "-y", str(path)],
           input=take.astype("<f4").tobytes(), check=True)


def print_work(name, takes, work, draft):
    film = work["format"] in ("E", "F")
    duration = work["seconds"] if film else len(takes[0][1])/RATE+.16
    if not film and list(takes) != [0]:
        raise ValueError("Eine Eingangsfrage erwartet " + name)
    track = np.zeros(round(RATE*duration))
    rows, report = [], []
    times = sorted(takes)
    for at, until in zip(times, times[1:]+[duration]):
        text, samples, key, lo, hi = takes[at]
        # Never stretch a syllable to fill a shot. An early ending leaves
        # room to look. A long line calls for a shorter performance.
        if film:
            samples = tighten_pauses(samples, until-at-.29)
        margin = until - at - len(samples)/RATE
        if margin < .10:
            raise ValueError(f"{name} bei {at} · Fehlender Platz {margin:.3f} · {key}")
        # A listener needs the attack of the real string in the clear.
        pluck = name == "d11" and at in (15, 75, 87)
        delay = min(.34 if film and not pluck else .07, margin*.44)
        start = round((at+delay)*RATE)
        stop = start + len(samples)
        track[start:stop] = level(samples)
        rows.append([at, round(start/RATE, 3), round(stop/RATE, 3), text])
        report.append([at, key, lo, hi, round(margin, 3)])
    directory = (STUDIO/"render" if draft else Path("src"))/("m06"+name)
    directory.mkdir(exist_ok=True, parents=True)
    file = directory/"stimme.ogg"
    encode(file, track)
    (directory/"stimme.json").write_text(json.dumps(rows, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
    (STUDIO/"analysis"/(name+".json")).write_text(json.dumps(report), encoding="utf-8")
    print(name, len(rows), f"{duration:.2f} s", file.stat().st_size, "Bytes")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sheets", nargs="+")
    parser.add_argument("--only", nargs="+")
    parser.add_argument("--draft", action="store_true")
    args = parser.parse_args()
    year = json.loads(Path("vision/mathematik/jahre/06.json").read_text(encoding="utf-8"))
    work = {w["id"]: w for topic in year["topics"] for w in topic["works"]}
    lines = {}
    for key in args.sheets:
        for name, at, *line in slices(key, args.only):
            lines.setdefault(name, {})[at] = line
    if not lines or args.only and set(lines) != set(args.only):
        raise ValueError("Auswahl ohne Aufnahme")
    for name in sorted(lines):
        print_work(name, lines[name], work["m06"+name], args.draft)


if __name__ == "__main__":
    main()
